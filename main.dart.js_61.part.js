((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
A6(d){var w,v,u,t=B.b("^\\d+",!0,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.ar(s[0],null)
v=D.X5.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.X5.h(0,d)
else{w=t.b[0]
w.toString
u=B.ar(w,null)}return u!=null&&u>=1&&u<=31?u:null},
rl(d,e,f){var w=B.ac(B.al(d,e+1,0,0,0,0,0))
return B.al(d,e,f>w?w:f,0,0,0,0)},
d1O(d,e){var w=B.al(B.M(d),B.V(d),B.ac(d),0,0,0,0),v=A.rl(B.M(d),B.V(d),e)
return v.dO(w)?A.rl(B.M(d),B.V(d)+1,e):v},
ek1(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.ayv()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.al(B.ar(w,null),12,31,0,0,0,0)}v=D.hg.h(0,w[1])
v.toString
w=w[2]
u=B.aZ(w==null?"":w,null)
if(u==null)u=v<B.V(e)?B.M(e)+1:B.M(e)
return B.al(u,v+1,0,0,0,0,0)},
a2B(d,e,f){var w,v,u,t,s=B.al(B.M(e),B.V(e),B.ac(e),0,0,0,0)
A.egQ(d,s)
w=new A.cD0(s)
v=new A.cDr()
d.bV(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.cD1(v))
d.bV(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.cD2(v))
d.bV(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.cD3(v))
d.bV(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.cDe(v,w,s))
d.bV(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cDh(s,v))
d.bV(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.cDi(v,w,s))
d.bV(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.cDj(v,s))
d.bV(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.cDk(v))
d.bV(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.cDl(v))
d.bV(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.cDm(v))
d.bV(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cDn(v,s))
d.bV(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.cD4(s,v))
d.bV(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.cD5(v))
d.bV(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.cD6(v))
if(!C.b.B(d.a,new A.cD7())){u=new A.cDq(d)
d.bV(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.cD8(u,v,w,s))
d.bV(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.ayv()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cD9(s,w,u,v))}d.bV(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.cDa(v))
d.bV(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.cDb(s,v))
u=new A.cDo(w,s,v)
t=$.ayv()
d.bV(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cDc(u))
d.bV(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cDd(u))
d.bV(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.cDf(u))
d.bV(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cDg(s,v,w))},
egQ(d,e){var w,v=new A.cxr(e),u=new A.cxB(e),t=new A.cxH(e)
d.bV(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.cvN())
w=new A.cxi(v,e)
d.bV(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cvO(w))
d.bV(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cvP(w))
d.bV(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cw_(w))
d.bV(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.cwa(w))
d.bV(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cwl(w))
w=$.ayv()
d.bV(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.cww(v,t))
d.bV(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.cwH(v,t))
d.bV(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.cwS(v,u))
d.bV(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.cx2(v,u))
d.bV(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.cxc(v,new A.cxA()))
D.dLw.aJ(0,new A.cvQ(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bV(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cvR(e))
d.bV(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.cvS())
v=new A.cxd()
d.bV(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cvT(e,v))
d.bV(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.cvU(v))
d.bV(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.cvV(e,v))},
cD0:function cD0(d){this.a=d},
cDr:function cDr(){},
cDs:function cDs(){},
cD1:function cD1(d){this.a=d},
cD2:function cD2(d){this.a=d},
cD3:function cD3(d){this.a=d},
cDe:function cDe(d,e,f){this.a=d
this.b=e
this.c=f},
cDh:function cDh(d,e){this.a=d
this.b=e},
cDi:function cDi(d,e,f){this.a=d
this.b=e
this.c=f},
cDj:function cDj(d,e){this.a=d
this.b=e},
cDk:function cDk(d){this.a=d},
cDl:function cDl(d){this.a=d},
cDm:function cDm(d){this.a=d},
cDn:function cDn(d,e){this.a=d
this.b=e},
cD4:function cD4(d,e){this.a=d
this.b=e},
cD5:function cD5(d){this.a=d},
cD6:function cD6(d){this.a=d},
cD7:function cD7(){},
cDq:function cDq(d){this.a=d},
cD8:function cD8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cD9:function cD9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cDa:function cDa(d){this.a=d},
cDb:function cDb(d,e){this.a=d
this.b=e},
cDo:function cDo(d,e,f){this.a=d
this.b=e
this.c=f},
cDp:function cDp(d){this.a=d},
cDc:function cDc(d){this.a=d},
cDd:function cDd(d){this.a=d},
cDf:function cDf(d){this.a=d},
cDg:function cDg(d,e,f){this.a=d
this.b=e
this.c=f},
cxr:function cxr(d){this.a=d},
cxw:function cxw(){},
cxB:function cxB(d){this.a=d},
cxH:function cxH(d){this.a=d},
cvN:function cvN(){},
cvA:function cvA(){},
cxi:function cxi(d,e){this.a=d
this.b=e},
cvO:function cvO(d){this.a=d},
cvP:function cvP(d){this.a=d},
cw_:function cw_(d){this.a=d},
cwa:function cwa(d){this.a=d},
cwl:function cwl(d){this.a=d},
cww:function cww(d,e){this.a=d
this.b=e},
cwH:function cwH(d,e){this.a=d
this.b=e},
cwS:function cwS(d,e){this.a=d
this.b=e},
cx2:function cx2(d,e){this.a=d
this.b=e},
cxA:function cxA(){},
cxc:function cxc(d,e){this.a=d
this.b=e},
cvQ:function cvQ(d,e,f){this.a=d
this.b=e
this.c=f},
cvz:function cvz(d,e){this.a=d
this.b=e},
cvR:function cvR(d){this.a=d},
cvS:function cvS(){},
cvy:function cvy(){},
cxd:function cxd(){},
cvT:function cvT(d,e){this.a=d
this.b=e},
cvU:function cvU(d){this.a=d},
cvV:function cvV(d,e){this.a=d
this.b=e},
dgZ(d){return new B.it(A.eeC(d),x.D)},
eeC(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dgZ(e,f,g){if(f===1){t.push(g)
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
Mn(d){var w,v,u
for(w=new B.mz(A.dgZ(d).a());w.k();){v=w.b
u=$.Fn().h(0,v)
if(u!=null)return u}return null},
dc(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.al){++w
continue}u=Math.min($.dZB(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.b.b_(a0,w,w+u)
if(C.b.B(m,new A.cDu()))break A
l=B.z(m).i("au<1,i>")
k=new B.au(m,new A.cDv(),l).aa(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a0))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.b.gE(m)
i=i.a===D.al&&$.j7().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.b.gE(m)
i=$.Fn().h(0,"birthday card")
i.toString
n=new A.ql(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.b.gE(m)
i=$.Fn().h(0,"superdrug")
i.toString
n=new A.ql(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.Mn(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.Mn(k)
if(f==null)break A
e=new B.au(m,new A.cDw(),l).aa(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.ql(w,u,k,B.h2(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.efU(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
efU(d,e){var w,v
if(d.a===D.al&&$.j7().j(0,d.c))return null
w=d.c
v=$.eg1.cI(w,new A.cqG(w))
return v==null?null:new A.ql(e,1,w,d.b,v)},
dhI(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dhI(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.a8(d,v)===C.c.a8(e,v):C.c.a8(d,v)===C.c.a8(e,w)},
nt(d,e,f){return new A.Ec(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
cXZ(d){var w=B.C(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.c.W(B.C(w,v," "))},
e2A(d){var w=d.length
return w>3&&C.c.bJ(d,"s")&&!C.c.bJ(d,"ss")?C.c.R(d,0,w-1):d},
xI(d){var w=C.c.bW(A.cXZ(d),B.b("\\s+",!0,!1))
return new B.au(w,A.dj0(),B.z(w).i("au<1,i>")).aa(0," ")},
GC(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.z(d).i("n<1>")
v=w.i("w.E")
u=B.x(new B.n(d,new A.aHC(),w),v)
t=B.x(new B.n(d,new A.aHD(),w),v)
w=new A.aHF()
v=new A.aHG()
if(t.length!==0){s=C.b.gE(t)
if(u.length===0)return s
r=A.d9x(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.b.gE(w)===B.a3(r.e.a)&&D.eJP.j(0,C.b.gE(w))||D.eIX.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d9x(u)
if(v.$1(r))v=C.b.B(u,w)||C.b.B(e,new A.aHE())
else v=!1
if(v){w=B.a3(new B.n(u,w,B.z(u).i("n<1>")))
return w==null?r:w}return r},
d9x(d){var w=B.z(d).i("n<1>"),v=new B.n(d,new A.aHw(),w)
if(!v.ga3(0))return v.gE(0)
w=B.a3(new B.n(d,new A.aHx(),w))
return w==null?C.b.gE(d):w},
ql:function ql(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cDu:function cDu(){},
cDv:function cDv(){},
cDw:function cDw(){},
cqG:function cqG(d){this.a=d},
Ec:function Ec(d,e,f){this.a=d
this.b=e
this.c=f},
aHu:function aHu(d){this.a=d
this.b=$},
aHv:function aHv(){},
aHH:function aHH(d){this.a=d},
aHI:function aHI(d){this.a=d},
aHJ:function aHJ(d){this.a=d},
aHy:function aHy(d,e){this.a=d
this.b=e},
aHz:function aHz(d){this.a=d},
aHA:function aHA(d){this.a=d},
aHB:function aHB(d){this.a=d},
aHC:function aHC(){},
aHD:function aHD(){},
aHF:function aHF(){},
aHG:function aHG(){},
aHE:function aHE(){},
aHw:function aHw(){},
aHx:function aHx(){},
ehn(d){var w,v,u,t,s,r,q,p=d.h(0,2)
p.toString
w=B.ar(p,null)
p=d.h(0,3)
p.toString
v=B.ar(p,null)
u=d.h(0,1)
if(w===50&&v===50)return"in half"
if(u==null&&d.h(0,4)==null){if(w===7&&v===11)return"7-Eleven"
if(w===1&&v===2)return"half"
if(w<v&&v<=4){p=d.h(0,0)
p.toString
return p}}if(w<=12)t=$.diZ&&v<=12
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
return"on "+C.cj[s-1]+" "+r+p+q},
dj_(d){var w,v,u,t=null,s=B.ap(B.ap(d,$.dWj(),A.ek2(),t),$.dXY(),new A.cDy(),t),r=$.dNm(),q=B.ap(B.ap(B.ap(B.C(s,r,"a hundred"),$.dQm(),new A.cDz(),t),$.dSY(),new A.cDA(),t),$.dTt(),new A.cDB(),t)
for(s=$.dMA(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.C(q,v.a,v.b)}for(s=$.dUR(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ap(q,u.a,new A.cDC(v),t)}return q},
cDy:function cDy(){},
cDz:function cDz(){},
cDA:function cDA(){},
cDB:function cDB(){},
cDC:function cDC(d){this.a=d},
cY_(d){var w=J.MX(d)
C.b.cl(w,new A.aHL())
return new B.au(w,B.ax4(),B.z(w).i("au<1,i>")).aa(0,"|")},
xJ(d){return B.b(d,!1,!1)},
cY0(d){var w=B.b("\\s+",!0,!1),v=B.C(d.toLowerCase(),w," ")
w=D.zF.h(0,v)
return w==null?$.axN().h(0,v):w},
d9A(d){var w,v,u
if(d==null)return null
w=C.c.bW(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.qA.h(0,C.b.gE(w))
v.toString
if(w.length<2)return v
u=D.qA.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d9y(d){var w=B.dj(C.c.F(B.C(d,",","")," ","."))
return C.h.a5((w==null?0:w)*100)},
e2C(d){var w,v,u,t=$.dlD().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.F8(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cY0(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.Za(u.b.test(w),v)},
d9z(d,e){var w=C.e.S(d,100)===0&&!E.d1G(E.x1(e).a)?0:2
return C.h.ao(d/100,w)+" dollars"},
e2D(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.ap(d,$.dlJ(),new A.aHS(),t)
s.a=q
q=B.ap(q,$.dlE(),new A.aHT(),t)
s.a=q
w=new A.aHZ(r)
q=B.ap(B.ap(q,$.d32(),new A.aHU(w),t),$.dlC(),new A.aHV(w),t)
s.a=q
q=B.ap(q,$.d33(),new A.aHW(s,r),t)
s.a=q
q=B.ap(q,$.dlF(),new A.aHX(r),t)
s.a=q
v=$.dlG().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.F8(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cY0(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.b.aK(r,new A.aHY()))return t
return new A.aHK(s.a,r)},
e2B(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bl(w,0,v),t=J.a_(u.a),u=u.b,s=new B.bP(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a6(B.aW())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bl(d,0,v),t=J.a_(v.a),v=v.b,s=new B.bP(t,v),r=J.am(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a6(B.aW())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bK(e.b,new A.aHN())
m=B.x(w,w.$ti.i("w.E"))
if(C.b.cb(m,0,new A.aHO(),x.S)===C.b.gT(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.b.gT(u).a},
aHK:function aHK(d,e){this.a=d
this.b=e},
aHL:function aHL(){},
aHS:function aHS(){},
aHT:function aHT(){},
aHZ:function aHZ(d){this.a=d},
aHU:function aHU(d){this.a=d},
aHV:function aHV(d){this.a=d},
aHW:function aHW(d,e){this.a=d
this.b=e},
aHX:function aHX(d){this.a=d},
aHY:function aHY(){},
aHP:function aHP(d){this.a=d},
aHQ:function aHQ(d){this.a=d},
aHR:function aHR(){},
aHM:function aHM(d){this.a=d},
aHN:function aHN(){},
aHO:function aHO(){},
zS(d,e,f,g){return new A.aro(d,e,f,g,B.c([],x.R),B.H(x.a))},
zT(d){return B.b(d,!1,!1)},
ebp(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a0||u===D.c_||v.c==="and")return!1
if(u===D.al){v=$.j7().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
d0c(d){return C.c.W(new B.au(B.c(d.b.split(" "),x.s),new A.c5J(),x.C).aa(0," "))},
M5(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.j7().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
ea8(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bV(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bI6())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).q(c5.gc1())
if(w!=null){v=B.aD(J.bK(c4.b,new A.bI7(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bK(u,new A.bI8())
s=B.x(t,t.$ti.i("w.E"))
if(s.length===0)return!1
A.eaa(c4,c5,s)
t=c5.gc1()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.c.W(C.c.F(B.C(t,r,""),$.d5v(),""))
t=c5.a
r=B.z(t).i("n<1>")
p=B.x(new B.n(t,new A.bIj(),r),r.i("w.E"))
t=B.z(s).i("n<1>")
o=B.aD(new B.n(s,new A.bIr(),t))
if(o==null)o=C.b.gG(s)
r=c5.a
n=new A.zx(c4,u,r,"!!",!1)
m=new A.bIz(n)
l=new A.bIy(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.b.gG(r).a===D.al){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.al)r.push(g)}f=c4.a.pn(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dc(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.z(u))
e.pop()
C.b.cM(e,new A.bIs())
c4.a8X(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.fj(p[p.length-2],n.mn(o))
a0=c4.fj(C.b.gG(p),n.mn(o))
if(d+a0===Math.abs(o.a)){v=o.aT()
v.db=null
v.br(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bIt(d))}}if(A.ea7(c4,c5.gc1(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.ea9(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.b.gT(p)
a2=new A.bIA(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bIu(a2))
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
return l.$2(B.c([o],x.R),new A.bIv(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.fj(a1,D.cs)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bIw(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fj(a1,D.cs)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bIx(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.b.kP(c5.a,new A.bI9())
a7=n.Z8("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.c.a8(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.b.C(c4.f,u)
return!0}}a8=c4.fj(a1,D.cs)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bIa(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.fj(a1,D.cs)
return l.$2(B.c([o],x.R),new A.bIb(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bIc(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bId(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.fj(a1,D.cs)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bIe(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.ar(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bIf(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.ar(t,c3)
u=m.$1(C.c.R(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bIg(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.ar(u,c3)
return l.$2(B.c([o],x.R),new A.bIh(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bIi(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bIk(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bIB().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fj(a1,D.cs)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bIl(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rQ(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.M5(t)
r=B.c([a1,D.alH,D.alE],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.al){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zx(c4,u,r,"",!1).Z8(new A.qj(r).gc1(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.b.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aD(new B.n(s,new A.bIm(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bIn(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aD(new B.n(s,new A.bIo(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bIp(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.b.bt(c5.a,a1)
t=new A.qj(C.b.b_(c5.a,b9,c0)).gc1()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.C(t,j,"")
j=$.d5v()
c1=C.c.W(B.h2(t,j,"",0))
c2=new A.zx(c4,u,c5.a,"!!",!1).rQ(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.p(0,C.b.gT(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b6<1>")
u=B.x(new B.b6(b8,u),u.i("w.E"))
return l.$2(u,new A.bIq(c4,b8,n))}return!1},
eaa(d,e,f){var w,v,u,t,s,r,q,p=new A.bJ2(f)
e.bV(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bIV(d,p))
e.bV(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bIW(d,p))
w=B.z(f).i("n<1>")
v=B.x(new B.n(f,new A.bIX(),w),w.i("w.E"))
w=!1
if(v.length===1)if(C.b.gT(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gc1()
w=w.b.test(u)}if(w){t=C.b.dj(e.a,new A.bIY())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a0)++t
w=B.c([D.alG],x.U)
C.b.C(w,C.b.dH(e.a,t))
w.push(D.FZ)
for(u=C.b.gT(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oT(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bV(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bIZ(f))
e.bV(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bJ_())
e.bV(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bJ0(f))
e.bV(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bJ1())},
ea7(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bI5(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bHP())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bHQ())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bHR())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.q(B.C(a7,t,"wrong"))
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
return b1.$2(B.c([p,o],x.R),new A.bHY(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aD(J.bK(a5.b,new A.bHZ(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bI_(a5,a8,b0))}if(a4!==1)return!1
n=C.b.gT(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bI0(a5,n,b0))}a4=$.dFg()
if(a4.b.test(a7)&&a5.fj(n,D.cs)<Math.abs(a9.a))return!0
a4=J.bK(a5.b,new A.bI1())
l=B.x(a4,a4.$ti.i("w.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.b.cb(l,0,new A.bI2(),x.S)===a5.fj(n,D.cs)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.fj(n,b0.mn(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fj(n,b0.mn(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bI3(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bI4(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fj(n,D.cs)
if(i&&C.b.B(l,new A.bHS(k)))return!1
return b1.$2(l,new A.bHT(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bHU(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bHV(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fj(n,b0.mn(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bHW(k,f))}k=a5.fj(n,D.cs)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a3(new B.i4(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bHX(a7,k,e))},
ea9(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gj2()
u=a0.b[1]
u.toString
w=v.ny(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bIC(),B.z(a4).i("n<1>")),new A.bID(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).q(a2)!=null){t=C.b.hS(a3.a,new A.bIE())
v=B.c([],x.U)
for(u=a3.a,u=B.bb(u,t+1,null,B.z(u).c),s=u.$ti,u=new B.b1(u,u.gt(0),s.i("b1<aN.E>")),s=s.i("aN.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.al)v.push(r)}q=a1.a.pn(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aT()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fD(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rQ(a2)
o=v==null?null:B.aD(v.a)
v=B.x(a3.a,x.F)
n=new A.qj(v)
v=a1.d
A.a2B(n,v,!1)
u=n.a
m=B.a3(new B.n(u,new A.bII(),B.z(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aT()
u.db=null
u.oY(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bIJ())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bIK(),B.z(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bIL())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rQ(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bIM())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rQ(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bIN())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.b.gG(a4).z==null)return a7.$2(B.c([C.b.gG(a4)],x.R),new A.bIO(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).q(a2)
if(g!=null&&C.b.aK(a4,new A.bIP())){f=C.b.cb(a4,0,new A.bIF(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bIG(a4,f,C.c.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.b.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bIH(e,Math.abs(u),Math.abs(v)))}return!1},
eab(d,e){var w,v,u=new A.bJk(),t=new A.bJl(d,e)
e.bV(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bJ8())
e.bV(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bJ9())
e.bV(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bJa(u,t))
e.bV(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bJc(t,u))
e.bV(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bJd(t,d,u))
e.bV(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bJe(u,t))
e.bV(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bJf(u,d))
e.bV(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bJg(u,t))
w=e.a
if(new B.n(w,new A.bJh(),B.z(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gc1()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bV(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bJi(w))
w=w.a
if(w!=null){e.bV(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bJj(t,d,w,u))
e.bV(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bJb())}}},
e2M(d,e){var w=x.N,v=x.v
return new A.GI(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
lo(d){return d.length===0?d:d[0].toUpperCase()+C.c.a8(d,1)},
e2O(d){var w,v,u,t,s,r=A.cX(d)
A.a2B(r,new B.a0(Date.now(),0,!1),!1)
w=A.GC(A.dc(r.a),r.a)
if(w!=null)return B.c([C.c.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uY(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.bb(v,0,B.d5(3,"count",x.S),x.N).dA(0)},
e2P(d){var w=A.cX(d).a,v=A.GC(A.dc(w),w),u=v==null?null:B.a3(v.e.a)
return u==null?"":$.Au().h(0,u).a},
cY3(d,e){if(e!=null&&A.xI(e.b)===A.xI(d.c))return""
return A.lo(B.C(d.d,"_"," "))},
uY(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.al){t=u.c
s=$.j7().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e2N(d){var w=B.z(d).i("n<1>")
w=B.Jb(new B.n(d,new A.aIy(),w),3,w.i("w.E"))
w=B.ip(w,new A.aIz(),B.G(w).i("w.E"),x.N).aa(0," ")
return A.lo(B.C(w,"_"," "))},
aro:function aro(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c70:function c70(d){this.a=d},
c6Z:function c6Z(d){this.a=d},
c7_:function c7_(){},
c71:function c71(){},
c6V:function c6V(d){this.a=d},
c6W:function c6W(){},
c6U:function c6U(d,e){this.a=d
this.b=e},
c6S:function c6S(){},
c6X:function c6X(){},
c6Y:function c6Y(d){this.a=d},
c6T:function c6T(d){this.a=d},
c7N:function c7N(d){this.a=d},
c7O:function c7O(){},
c7C:function c7C(d){this.a=d},
c7D:function c7D(){},
c7H:function c7H(){},
c7J:function c7J(){},
c7K:function c7K(){},
c5H:function c5H(){},
c5I:function c5I(){},
c7Q:function c7Q(){},
c7R:function c7R(){},
c7S:function c7S(){},
c7T:function c7T(){},
c7U:function c7U(d){this.a=d},
c4y:function c4y(){},
c4z:function c4z(){},
c5R:function c5R(){},
c5S:function c5S(){},
c5P:function c5P(){},
c5T:function c5T(){},
c5V:function c5V(d){this.a=d},
c5W:function c5W(){},
c5X:function c5X(){},
c5Y:function c5Y(d){this.a=d},
c5K:function c5K(){},
c5L:function c5L(){},
c5M:function c5M(){},
c5N:function c5N(){},
c5O:function c5O(){},
c6o:function c6o(d,e,f){this.a=d
this.b=e
this.c=f},
c6m:function c6m(d){this.a=d},
c6N:function c6N(d){this.a=d},
c6L:function c6L(){},
c6M:function c6M(){},
c6O:function c6O(){},
c6P:function c6P(d){this.a=d},
c6K:function c6K(){},
c6Q:function c6Q(){},
c6R:function c6R(){},
c69:function c69(){},
c6a:function c6a(){},
c62:function c62(){},
c63:function c63(){},
c6b:function c6b(){},
c6i:function c6i(){},
c6k:function c6k(){},
c65:function c65(){},
c67:function c67(d,e,f){this.a=d
this.b=e
this.c=f},
c68:function c68(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c6c:function c6c(d){this.a=d},
c6d:function c6d(){},
c6e:function c6e(){},
c5z:function c5z(){},
c5A:function c5A(){},
c5y:function c5y(){},
c5B:function c5B(){},
c5x:function c5x(){},
c5C:function c5C(){},
c5w:function c5w(){},
c4Q:function c4Q(d){this.a=d},
c4R:function c4R(){},
c4S:function c4S(d){this.a=d},
c52:function c52(){},
c53:function c53(){},
c54:function c54(){},
c55:function c55(){},
c57:function c57(d){this.a=d},
c4P:function c4P(){},
c56:function c56(){},
c58:function c58(){},
c6z:function c6z(){},
c6A:function c6A(){},
c6B:function c6B(){},
c6C:function c6C(){},
c4C:function c4C(d){this.a=d},
c4D:function c4D(){},
c4E:function c4E(){},
c4G:function c4G(){},
c4H:function c4H(d){this.a=d},
c5J:function c5J(){},
c7e:function c7e(){},
c7f:function c7f(){},
c7g:function c7g(){},
c73:function c73(d){this.a=d},
c74:function c74(d){this.a=d},
c75:function c75(){},
c7c:function c7c(){},
c7d:function c7d(){},
c76:function c76(){},
c77:function c77(){},
c78:function c78(){},
c79:function c79(){},
c7a:function c7a(){},
c7b:function c7b(){},
c72:function c72(d){this.a=d},
c4O:function c4O(d){this.a=d},
c5h:function c5h(){},
c5i:function c5i(){},
c5j:function c5j(){},
c5o:function c5o(){},
c5p:function c5p(){},
c5q:function c5q(){},
c5r:function c5r(d){this.a=d},
c5s:function c5s(){},
c7k:function c7k(){},
c7l:function c7l(){},
c6x:function c6x(){},
c7x:function c7x(d){this.a=d},
c7y:function c7y(d,e,f){this.a=d
this.b=e
this.c=f},
c7A:function c7A(d){this.a=d},
c7m:function c7m(){},
c7n:function c7n(d){this.a=d},
c7o:function c7o(d){this.a=d},
c7p:function c7p(d){this.a=d},
c7q:function c7q(d){this.a=d},
ky:function ky(d,e){this.a=d
this.b=e},
zx:function zx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bGj:function bGj(){},
bFH:function bFH(){},
bFI:function bFI(d){this.a=d},
bFJ:function bFJ(){},
bFK:function bFK(){},
bFL:function bFL(d){this.a=d},
bFM:function bFM(){},
bFY:function bFY(){},
bFZ:function bFZ(){},
bG_:function bG_(){},
bGa:function bGa(){},
bGb:function bGb(){},
bGc:function bGc(){},
bGd:function bGd(){},
bGe:function bGe(d){this.a=d},
bGf:function bGf(d){this.a=d},
bGg:function bGg(d){this.a=d},
bGh:function bGh(){},
bG0:function bG0(){},
bFG:function bFG(){},
bFk:function bFk(){},
bFl:function bFl(){},
bFm:function bFm(){},
bFw:function bFw(){},
bFx:function bFx(){},
bFy:function bFy(){},
bFz:function bFz(){},
bFA:function bFA(){},
bFB:function bFB(){},
bFC:function bFC(){},
bFU:function bFU(){},
bFV:function bFV(){},
bI6:function bI6(){},
bI7:function bI7(d){this.a=d},
bI8:function bI8(){},
bIj:function bIj(){},
bIr:function bIr(){},
bIz:function bIz(d){this.a=d},
bIB:function bIB(){},
bIy:function bIy(d,e){this.a=d
this.b=e},
bIs:function bIs(){},
bIt:function bIt(d){this.a=d},
bIA:function bIA(d,e,f){this.a=d
this.b=e
this.c=f},
bIu:function bIu(d){this.a=d},
bIv:function bIv(d,e,f){this.a=d
this.b=e
this.c=f},
bIw:function bIw(d){this.a=d},
bIx:function bIx(d){this.a=d},
bI9:function bI9(){},
bIa:function bIa(d){this.a=d},
bIb:function bIb(d){this.a=d},
bIc:function bIc(d){this.a=d},
bId:function bId(d){this.a=d},
bIe:function bIe(d,e){this.a=d
this.b=e},
bIf:function bIf(d,e,f){this.a=d
this.b=e
this.c=f},
bIg:function bIg(d){this.a=d},
bIh:function bIh(d){this.a=d},
bIi:function bIi(d){this.a=d},
bIk:function bIk(d){this.a=d},
bIl:function bIl(d){this.a=d},
bIm:function bIm(d,e,f){this.a=d
this.b=e
this.c=f},
bIn:function bIn(d,e,f){this.a=d
this.b=e
this.c=f},
bIo:function bIo(d){this.a=d},
bIp:function bIp(d){this.a=d},
bIq:function bIq(d,e,f){this.a=d
this.b=e
this.c=f},
bJ2:function bJ2(d){this.a=d},
bIV:function bIV(d,e){this.a=d
this.b=e},
bIT:function bIT(){},
bIU:function bIU(d,e){this.a=d
this.b=e},
bIW:function bIW(d,e){this.a=d
this.b=e},
bIS:function bIS(d){this.a=d},
bIX:function bIX(){},
bIY:function bIY(){},
bIZ:function bIZ(d){this.a=d},
bJ_:function bJ_(){},
bJ0:function bJ0(d){this.a=d},
bIR:function bIR(d){this.a=d},
bJ1:function bJ1(){},
bIQ:function bIQ(){},
bI5:function bI5(d){this.a=d},
bHP:function bHP(){},
bHQ:function bHQ(){},
bHR:function bHR(){},
bHY:function bHY(d,e,f){this.a=d
this.b=e
this.c=f},
bHZ:function bHZ(d,e,f){this.a=d
this.b=e
this.c=f},
bI_:function bI_(d,e,f){this.a=d
this.b=e
this.c=f},
bI0:function bI0(d,e,f){this.a=d
this.b=e
this.c=f},
bI1:function bI1(){},
bI2:function bI2(){},
bI3:function bI3(d){this.a=d},
bI4:function bI4(d){this.a=d},
bHS:function bHS(d){this.a=d},
bHT:function bHT(d,e){this.a=d
this.b=e},
bHU:function bHU(d){this.a=d},
bHV:function bHV(d){this.a=d},
bHW:function bHW(d,e){this.a=d
this.b=e},
bHX:function bHX(d,e,f){this.a=d
this.b=e
this.c=f},
bIC:function bIC(){},
bID:function bID(d){this.a=d},
bIE:function bIE(){},
bII:function bII(){},
bIJ:function bIJ(){},
bIK:function bIK(){},
bIL:function bIL(){},
bIM:function bIM(){},
bIN:function bIN(){},
bIO:function bIO(d){this.a=d},
bIP:function bIP(){},
bIF:function bIF(){},
bIG:function bIG(d,e,f){this.a=d
this.b=e
this.c=f},
bIH:function bIH(d,e,f){this.a=d
this.b=e
this.c=f},
bJk:function bJk(){},
bJl:function bJl(d,e){this.a=d
this.b=e},
bJm:function bJm(){},
bJ8:function bJ8(){},
bJ9:function bJ9(){},
bJa:function bJa(d,e){this.a=d
this.b=e},
bJc:function bJc(d,e){this.a=d
this.b=e},
bJd:function bJd(d,e,f){this.a=d
this.b=e
this.c=f},
bJ7:function bJ7(){},
bJe:function bJe(d,e){this.a=d
this.b=e},
bJ6:function bJ6(){},
bJf:function bJf(d,e){this.a=d
this.b=e},
bJ5:function bJ5(){},
bJg:function bJg(d,e){this.a=d
this.b=e},
bJ4:function bJ4(){},
bJh:function bJh(){},
bJi:function bJi(d){this.a=d},
bJ3:function bJ3(){},
bJj:function bJj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bJb:function bJb(){},
GI:function GI(d,e,f,g,h,i,j){var _=this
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
aIJ:function aIJ(){},
aIK:function aIK(){},
aIQ:function aIQ(){},
aID:function aID(d){this.a=d},
aIE:function aIE(d,e){this.a=d
this.b=e},
aIB:function aIB(d){this.a=d},
aIA:function aIA(d){this.a=d},
aIC:function aIC(){},
aIL:function aIL(){},
aIM:function aIM(){},
aIF:function aIF(){},
aIR:function aIR(){},
aIS:function aIS(){},
aIO:function aIO(d){this.a=d},
aIP:function aIP(d,e){this.a=d
this.b=e},
aIN:function aIN(){},
aIG:function aIG(){},
aIH:function aIH(){},
aII:function aII(d){this.a=d},
aIy:function aIy(){},
aIz:function aIz(){},
bUc(d,e){var w,v,u=A.dc(A.cX(d).a),t=A.dc(A.cX(e).a),s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.H(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.p)(u),++v)s.C(0,u[v].e.a)
if(!C.b.B(t,new A.bUd(s)))s=s.j(0,"home")&&C.b.B(t,new A.bUe())
else s=!0
return s},
eax(d){var w=B.b("\\d",!1,!1)
return w.b.test(d)&&C.b.B(A.dc(A.cX(d).a),new A.bU9())},
deR(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
eaz(d,e){var w,v,u,t=B.C(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.b("\\d",!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.d5E()
if(w.b.test(t)){if(e!=null){w=B.b("\\b(?:the|my|a|of)\\W*$",!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dFx()
if(w.b.test(t))return e!=null
w=$.d5D()
if(w.b.test(t)){w=$.ayj()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.d_Y(t)
u=A.deR(e)
w=!1
if(v!=null)if(A.dc(A.cX(v).a).length!==0)w=u==null||u.length===0||!A.bUc(u,v)
return w},
eay(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.d5E()
if(u.b.test(w))return A.eax(v)?null:d+" "+e
u=B.b("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1)
if(!u.b.test(w)){u=B.b("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.b("\\d",!1,!1)
if(u.b.test(v)){u=B.b("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1)
u=A.dc(A.cX(B.C(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
deS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.C(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dFu().q(g).b[0]
v=w.length
if(v!==0){u=A.deS(C.c.a8(g,v))
return u==null?h:w+u}t=$.d_Z
if(t==="")t=h
v=!1
if($.deT){s=$.ayi()
if(s.b.test(g)){v=$.ayj()
v=!v.b.test(g)}}if(v){r=$.dFt().q(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.b("\\d",!1,!1)
if(!v.b.test(g))return h
v=$.dFC()
s=C.c.F(g,v," ")
q=B.b("\\byet\\b(?=.*\\d)",!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dFB(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dFy()
if(B.eq(p,n,0))break
p=B.An(p,q.a,new A.bV3(s),0)}if(p!==g){v=B.b("\\s+",!1,!1)
return C.c.W(B.C(p,v," "))}v=$.dFs()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dFw().q(p)
if(m!=null){s=m.b
q=s[2]
q.toString
q=A.bt(q)
s=s[3]
s.toString
s=q>A.bt(s)}else s=!1
if(s){v=m.b
s=v[2]
s.toString
s=A.bt(s)
q=v[3]
q.toString
q=A.bt(q)
return B.e(v[1])+C.h.ao(s-q,2)}for(s=$.dFA(),o=0;o<51;++o){q=s[o]
r=q.a.q(p)
if(r!=null){n=$.ayj()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.bW(p,B.b("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1))
s=l.length
if(s>1&&s<5&&C.b.aK(l,new A.bV4())){for(k=1;k<l.length;++k){v=B.b("^(?:the|my) ",!1,!1)
s=l[k]
if(v.b.test(s)&&A.anV(l[k])==null&&A.anV(l[k-1])!=null)l[k]="returned "+l[k]}v=B.c([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o)v.push(A.anV(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bUc(l[s],l[k])}else s=!1
if(s)return h}v=B.c([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o){j=l[o]
q=A.anV(j)
v.push(q==null?j:q)}return C.b.aa(v,", ")===C.b.aa(l,", ")?h:C.b.aa(v,", ")}i=A.anV(p)
if(i!=null&&v&&A.bUc(t,i))return h
return i},
anV(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.ayj(),h=B.b("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1)
h=B.C(d,h," ")
if(i.b.test(h))return j
i=$.d5D()
w=i.b.test(d)
i=$.dFD()
v=i.b.test(d)
i=$.dFo()
u=i.b.test(d)
i=!w
if(i)h=!(v&&u)
else h=!1
if(h)return j
h=!1
if(i){t=B.b("\\b(?:fee|bill|payment due|charged)\\b",!1,!1)
if(t.b.test(d)){h=B.b("\\bback\\b|refund|reimburs",!1,!1)
h=!h.b.test(d)}}if(h)return j
h=!1
if(i){i=B.b("\\bgot \\D?\\d",!1,!1)
if(i.b.test(d)){i=B.b("\\bback\\b|refund|reimburs|return",!1,!1)
i=!i.b.test(d)}else i=h}else i=h
if(i)return j
i=B.b("\\breturns? (?:shipping|postage|label|fee|ticket|flight|trip|train|bus|journey|fare|ferry)\\b|\\bway back\\b",!1,!1)
if(i.b.test(d)){i=B.b("\\d.*\\d",!1,!1)
i=!i.b.test(d)}else i=!1
if(i)return j
d=C.c.A(C.c.F(C.c.F(d,B.b("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1),""),B.b("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1),""),$.dFq(),new A.bUa())
i=new A.bUb()
s=$.dFz().q(d)
h=!1
if(s!=null){t=$.ayi()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.ar(t,j))/100
o=C.c.de(d,h.index,q.gbm()," ")}else{n=$.dFv().q(d)
h=!1
if(n!=null){h=$.ayi()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.de(d,h.index,q.gbm()," "+B.e(h[2])+" ")}else{h=$.cWo().b7(0,d)
l=B.x(h,B.G(h).i("w.E"))
if(l.length!==1)return j
q=C.b.gT(l)
h=q.b
t=h.index
if(A.dc(A.cX(C.c.R(d,0,t)).a).length!==0&&A.dc(A.cX(C.c.a8(d,q.gbm())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.de(d,t,q.gbm()," ")
if(p===C.h.hT(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.d_Y(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.d_Y(o)
return k==null?j:"refund "+k+" "+C.h.ao(p,2)},
d_Y(d){var w,v=$.dFp(),u=v.q(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.C(d,v," ")
u=$.dFE()
v=B.C(v,u," ")
u=B.b("[^a-z&' -]",!1,!1)
v=B.C(v,u," ")
u=B.b("\\s+",!1,!1)
w=C.c.W(B.C(v,u," "))
return w.split(" ").length>5?null:C.c.W(w+" "+t)},
eaA(d){var w,v=null,u=$.dFJ().b7(0,d),t=B.x(u,B.G(u).i("w.E"))
if(t.length===1){u=$.dFI()
u=u.b.test(d)}else u=!1
if(u)return C.b.gT(t).b[0]
if(t.length===1){u=$.dFH()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dFG().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.Fn().ac(w))return v
u=$.dFK()
if(!u.b.test(d)&&A.dc(A.cX(d).a).length!==0)return v
return A.deV(C.c.de(d,C.b.gT(t).b.index,C.b.gT(t).gbm()," "))?C.b.gT(t).b[0]:v},
deV(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b7(0,d),w=new B.dL(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.C(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eLc.j(0,r[1])?1:0
r=B.bb(r,s,null,x.N)
w=$.dFL()
return r.aK(0,w.gb5(w))},
eaO(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.bW(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b7(0,t)
t=new B.dL(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.b.aa(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.b.aK(w,A.ek3())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bl(w,0,x.N),u=J.a_(p.a),p=p.b,t=new B.bP(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a6(B.aW())
q.push(r.b+" "+v[r.a])}return C.b.aa(q,", ")},
df4(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.X2.h(0,C.c.R(u,0,2))
if(t==null){w=D.X2.h(0,u[0])
w.toString
t=w}v=D.dJ3.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
eaP(d,e){var w,v=$.dHf().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eId.j(0,w)&&J.a3t(d,new A.bZv(w))},
df2(d,e){return C.b.B(d.a,new A.bZd(e))},
df3(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bt(v)
break A}return w},
bt(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dj(B.C(d,w,""))
return w==null?0:w},
eaR(d,e){var w=new A.c_q(),v=new A.c_p(w),u=d+" "+e,t=$.d5L(),s=!1
if(t.b.test(u)){t=$.lg()
if(!t.b.test(u)){t=$.dHu()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lg()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.eaS(d,e,u,w,v)},
eaS(d,e,f,g,h){var w=$.dIW()
if(w.b.test(d)){w=$.dJg()
w=!w.b.test(e)}else w=!1
$.uc=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.uc=!1}},
eaQ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c_o(),j=$.dGF().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dGD().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.c.a8(d,C.c.bt(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iN(v)}v=u[4]
v.toString
v=A.bt(v)
return k.$2(w,v*(r?q:1))}p=$.dH2().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bt(v)/2)}o=$.dHC().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b7(0,B.C(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bt(v)*(q+1))}n=$.dIG().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bt(v))}m=$.dGi().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bt(v))}l=$.dGJ().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bt(v)
k=k[2]
k.toString
k=v<A.bt(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
df6(d,e){var w,v,u,t,s=B.aD(d),r=s==null||!s.e?null:$.dIv().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.ar(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.de(e,0,r.gbm(),B.e(v[1])+B.e(v[2])+".00"):e},
Em(d){var w,v,u,t,s,r,q
d=C.c.A(C.c.A(C.c.A(C.c.A(d,$.dJn(),new A.bZw()),$.dG5(),new A.bZx()),$.dFV(),new A.bZy()),$.dGP(),new A.bZz())
w=$.uc?null:A.deS(d)
if(w!=null)return w
v=$.uc?null:A.ED(d)
u=A.df5(v==null?d:v)
if(u!==d)return u
t=$.d34().q(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.a8(d,s.length)
q=A.df5(r)
return q===r?u:s+q},
df5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.at8(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(A.dj_(d),$.dGo(),new A.bZA()),$.dGl(),""),$.dG6(),""),$.dG2(),new A.bZB()),$.dHt(),""),$.dJc(),new A.bZC()),$.dJf(),new A.bZN()),$.dH0(),new A.bZY()),$.dHE(),new A.c_8()),$.dIt(),new A.c_j()),$.dJ7(),new A.c_k()),$.dIw(),new A.c_l()),$.dGb(),new A.c_m()),$.dGU(),new A.c_n()),$.dJa(),new A.bZD()),$.dGH(),new A.bZE()),$.dHm(),""),$.dG7(),new A.bZF()),$.dJ0(),new A.bZG()),$.dJe(),new A.bZH()),$.dH9(),""),$.dJb(),""),$.dGS(),new A.bZI()),$.dHc(),""),$.dIp(),new A.bZJ()),$.dJm(),new A.bZK()),$.dHw(),"create it"),$.dGt(),new A.bZL()),$.dIO(),new A.bZM()),$.dHW(),new A.bZO()),$.dJd(),new A.bZP())),j=$.dGk().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.C("make those "+w+" into one","  "," ")}k=C.c.A(k,$.dGW(),new A.bZQ())
v=$.dJB().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dc(A.cX(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.df3(u)
t=w[3]
t.toString
s=u-A.bt(t)
if(s>0)k=B.e(w[1])+" "+C.h.ao(s,2)}r=$.dIY().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dIx().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dc(A.cX(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dGw().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.F(A.eaQ(C.c.A(k,$.dGT(),new A.bZR())),$.dHN(),""),$.dGO(),"on the 1st"),$.dII(),new A.bZS()),$.dIh(),new A.bZT()),$.dHe(),new A.bZU()),$.dIa(),new A.bZV()),$.dGu(),new A.bZW()),$.dHo(),new A.bZX()),$.dJC(),new A.bZZ()),$.dIl(),new A.c__()),$.dHR(),new A.c_0()),$.dJq(),new A.c_1()),$.dHy(),new A.c_2())
u=$.dHr()
w=C.c.A(C.c.A(C.c.A(B.ap(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(B.ap(C.c.F(C.c.F(C.c.A(B.C(w,u,""),$.dJv(),new A.c_3()),$.dG0(),""),$.dIn(),"gas "),$.dHO(),new A.c_4(),null),$.dHn(),new A.c_5()),$.dIQ(),"split it "),$.dGc(),"between "),$.dIK(),new A.c_6()),$.dGI(),"split it in half"),$.dHb(),new A.c_7()),$.dHD(),A.ek4()),$.dGE(),new A.c_9()),$.dFX(),new A.c_a()),$.dGm(),new A.c_b()),$.dH3(),new A.c_c(),null),$.dIP(),new A.c_d()),$.dJ8(),new A.c_e()),$.dJ4(),new A.c_f())
u=$.dJu()
w=B.C(w,u,"last Saturday")
u=$.dJt()
k=C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(B.C(w,u,"weekly shop"),$.dGa(),"refund for bottles"),$.dHk(),"every month on the 31st"),$.dI3(),new A.c_g()),$.dGf(),"cashback"),$.dGZ(),new A.c_h()),$.dIR(),new A.c_i())
if(!$.uc)k=A.aoR(k)
o=$.dHJ().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dG9().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dIA().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dc(A.cX(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ao(A.bt(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
aoR(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bZu(),b3=$.dI8().q(b4)
if(b3==null)b3=$.dHZ().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dc(A.cX(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jr(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jr(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dGC().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dc(A.cX(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jr(v,w)/2)}r=$.dIJ().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jr(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iN(w))}p=$.dIe().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jr(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.aoQ(w))/100)}o=$.dIg().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jr(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.aoQ(w))/100)}n=$.dGe().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bt(v)
u=w[1]
u.toString
t=v-A.bt(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dH6().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bt(v)
u=w[3]
u.toString
t=v-A.bt(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dI6().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bt(v)
v=t>0?t:A.aoQ(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jr(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jr(v,w))}k=$.dIH().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dH_().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bt(v)
u=w[2]
u.toString
t=v-A.bt(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dGg().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bt(v)
u=w[3]
u.toString
t=v-A.bt(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dIC().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dH4().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dIS().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jr(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iN(w))}e=$.dGQ().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jr(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jr(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dH5().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jr(v,w)/2)}a0=$.dI4().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jr(v,q)
w=D.kG.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dHS().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jr(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.aoQ(w))/100)}a3=$.dHT().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jr(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.aoQ(w))/100)}a4=$.dHP().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jr(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jr(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dI9(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.bZt(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jr(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jr(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aZ(a8,null)
a8=b0==null?D.WX.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kG.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eKt.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dHQ().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dc(A.cX(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jr(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jr(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.ED(b4)
return w==null?b4:w},
YT(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b7(0,d),w=new B.dL(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cF(t))}return s},
c_r(d,e){var w,v,u,t,s,r,q=$.dFr()
if(q.b.test(d)){q=$.cWo()
q=q.b.test(e)&&A.dc(A.cX(e).a).length!==0}else q=!1
if(q)return!1
w=$.uc
$.d0g=$.uc=!0
q=d+" "+e
v=A.Em(q)
u=A.aoR(v)
t=A.aoR(A.Em(d))
s=A.aoR(A.Em(e))
$.uc=w
$.d0g=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.ebw(d,e))return!0
r=A.YT(q)
return r.Oo(A.YT(t))&&r.Oo(A.YT(s))&&!r.Oo(A.YT(u))},
aoQ(d){var w=B.aZ(d,null)
if(w==null)w=D.dKz.h(0,d.toLowerCase())
return w==null?0:w},
jr(d,e){var w=A.bt(e),v=A.dc(A.cX(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.b.gG(v).e.b*12?w/100:w},
eaM(d){return A.dc(A.cX(d).a).length!==0},
eaN(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d5L().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.c.bW(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.z(k8).i("n<1>")
v=B.x(new B.n(k8,new A.bZe(),w),w.i("w.E"))
if(v.length>1){u=B.c([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.p)(v),++s,t=q){r=l1.aU(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.b.C(q,p)
C.b.C(u,p)}l0.bU=l0.b8=l0.bw=""
return new B.I(t,u,F.aP)}}k8=B.c([],x.R)
for(w=J.aX(l2),q=w.gI(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.bZs(l0,l2)
m=$.dIm().q(l3)
l=m==null?k4:l1.qY("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aW(l2,new A.bZf())
k=B.aD(new B.n(q,new A.bZg(l),q.$ti.i("n<w.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a5(A.bt(k8)*100))}}q=$.dHg()
if(q.b.test(l3)){j=B.aD(w.aW(l2,new A.bZi()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.aK([j],x.a))}i=B.aD(l2)
h=B.aD(l0.os)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.os.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=l0.ie
if(!p.b.test(o)){q=$.dG1()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aT()
i.c=h.c
i.b=h.b
l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.aK([i],x.a))}g=B.aD(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dHl().q(l3)
if(f==null)f=$.d5H().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bt(p)*100
q=p}else q=!1
if(q)l0.bR="minus "+B.e(f.b[1])
q=$.dJ3().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dJh()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bR="and water bill "+e}q=$.dFU().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaG(l2))l0.bR="make it "+d
q=$.dIU()
if(q.b.test(l3)){q=B.aD(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bR="monthly"
a0=B.aD(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dGL().q(l3)
q=$.dIb().q(l3)
a2=q==null?k4:q.b[1]
q=$.dFO().q(l3)
a3=q==null?k4:q.b[1]
a4=A.cX(l3).a
if(a4.length===1&&C.b.gT(a4).a===D.a0){q=C.b.gT(a4).e
if((q==null?0:q)>=100){q=C.b.gT(a4).e
q.toString
a5=q}else{q=C.b.gT(a4).d
a5=q}}else a5=0
a6=$.dFW().q(l3)
q=$.dGn().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dHY()
if(q.b.test(l3))l0.bR="twice"
q=$.dHV()
if(q.b.test(l3))l0.bR=k5
q=$.dIu().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bR="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a5(A.bt(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d5P().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bt(b0)*100>Math.abs(k.a))l0.bR="make it "+b0
q=$.dIs().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bt(b1)*100<Math.abs(k.a))l0.bR="minus "+b1
q=$.dIN().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iN(b2))
b3=$.dIi().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iN(w)
k8=k8[2]
k8.toString
a9=w*C.h.a5(A.bt(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dIo().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.df2(l1,o)){q=p[2]
q.toString
q=!C.c.ad(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bR="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dJ2().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bR="delete "+b6
q=$.dHF().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.df2(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bR="put it under "+B.e(b8)
if(a2!=null&&A.bt(a2)*100<Math.abs(k.a))l0.bR="make it "+a2
if(a3!=null&&A.bt(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a5(A.bt(a3)*100))
l0.bR="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dHi()
p=l0.ie
q=q.b.test(p)&&!l0.nl}if(q){q=a6.b
l0.bR=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a7(a5,100)===C.e.a7(q,100)}else q=!1
if(q)l0.bR="make it "+C.h.ao(a5/100,2)
q=$.dG_()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.os.length===0)l0.bR="put it together"
q=$.dI1().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.c.bJ(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aT()
k.c=A.lo(b9)
return new B.I(l2,C.j,B.aK([k],x.a))}if(!(a7!=null&&C.b.B(B.c(k.c.toLowerCase().split(" "),x.s),new A.bZj(a7)))){q=$.dGY()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dIE().q(l3)
if(c0!=null)l0.bR="scrap that, "+B.e(c0.b[1])
c1=$.d5J().q(l3)
if(c1!=null){q=c1.b
l0.bR=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.os.length===0){q=$.d5Q().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bR="all "+B.e($.d5Q().q(l3).b[1])
if(w.gaG(l2)){q=$.dG4()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dH8().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaG(l2))l0.bR="no "+c2
q=$.dGA()
if(q.b.test(l3)){q=$.d5G()
p=l0.ie
q=!q.b.test(p)}else q=!1
if(q)l0.bR=k6
q=$.dIf().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d5O()
p=l0.ie
q=q.b.test(p)}else q=!1
if(q)l0.bR=c3+" percent off"
q=$.d5O()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aD(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dI_().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a5(A.bt(c5)*100))
q=$.dIk().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a5(A.bt(c6)*100))}if(k8.length===0)return k4
c7=C.b.gG(k8)
q=$.dGp()
if(q.b.test(l3)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b7(0,l3),p=new B.dL(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.ar(c8,k4))}if(B.bl(q,0,x.S).aK(0,new A.bZk(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dJ1()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dI0()
p=l0.ie
if(q.b.test(p)){q=$.d39()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dJy().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a5(A.bt(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dIq().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bR="no it was "+d1
q=$.dG3().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bR="put that in a new category "+d2
d3=$.dH1().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bR=k6
d4=$.dJj().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bt(d5)*100<Math.abs(c7.a))l0.bR=d5+" of that was "+d6}q=$.dGy().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bR="minus "+d7
q=$.dGj().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
l0.bR=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dHq(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.h2(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bR=B.h2(p,"{2}",q,0)
break}q=$.dHd().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.b.B($.dGh(),new A.bZl(l3))&&l1.qY(l3)==null))q=e0!=null&&C.h.a5(A.bt(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHh()
if(!q.b.test(l3)){q=$.dJs()
if(q.b.test(l3)){q=$.dIc()
p=l0.ie
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dHv().q(l3)
e2=$.dJ5().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.df4(e1)
else{e2.toString
e3=1-A.df4(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a5(Math.abs(c7.a)*e3))}q=$.dHM().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bR="add a note "+e4
q=$.dIB()
if(q.b.test(l3))l0.bR=k5
e5=new A.bZq(k8)
e6=$.dIV().q(l3)
e7=$.dH7().q(l0.ie)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a5(A.bt(q)*100)
p=e7.b[1]
p.toString
p=q*A.iN(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dIM().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a5(A.bt(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d5I().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bR="delete "+B.e(e9.b[1])
f0=$.dGR().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dGs().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aT()
k8=f2.d
f2.d=B.al(B.M(k8),B.V(k8),B.ac(k8)-1,0,0,0,0)
l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.aK([f2],x.a))}}f3=$.dHB().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a5(A.bt(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a5(A.bt(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dIX().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k8,new A.bZm(C.h.a5(A.bt(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gT(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a5(A.bt(q)*100))}}f6=$.dJl().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a5(A.bt(k8)*100))}}f7=$.dJ6().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a5(A.bt(q)*100))}}if(k8.length===2){q=$.dJp()
q=q.b.test(l3)}else q=!1
if(q)l0.bR=k7
f8=$.dGz().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bR="delete "+B.e(b5.b[1])
f9=$.dGx().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dc(A.cX(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bR="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dJr().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a5(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a5(g1/A.iN(g0)))
g2=B.a3(new B.n(k8,new A.bZn(),x.i))
if(g2!=null){q=$.dFQ()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.bx(k8,x.a))}g3=$.dHz().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a5(A.bt(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a5(A.bt(k8)*100))}}g4=$.dHA().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a5(A.bt(q)*100))}}g6=$.dIZ().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a5(A.bt(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a5(A.bt(q)*100))
return new B.I(l2,C.j,B.aK([g7,g8],x.a))}}g9=$.dHx().q(l3)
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
return new B.I(l2,C.j,B.aK([g7,g8],x.a))}}h0=$.dHI().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bR=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dG8()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dJi().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bR=k6
if(k8.length>1){h2=$.dHK().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bR="delete "+h3
f=$.dGK().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bR="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dGN().q(l3)
if(h4!=null&&C.b.gE(k8).c.length!==0)l0.bR=(C.b.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dJo().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.dc(A.cX(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aT()
k8=q[2]
k8.toString
k.c=A.lo(k8)
l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.aK([k],x.a))}}b0=$.dHs().q(l3)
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
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dJ9().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dIr().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aT()
k8=h9.b[2]
k8.toString
i0.c=A.lo(k8)
l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.aK([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dJE()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a7(i1,10))
q=$.dJD()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dJw()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dJA().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dIL().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a5(A.bt(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dJk().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a5(A.bt(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHG()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aT()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.aK([c7],x.a))}i3=$.dFT().q(l3)
if(i3!=null){q=x.X
l=B.a3(new B.n(new B.i4(w.jk(l2,new A.bZo(),x.T),q),new A.bZp(i3),q.i("n<w.E>")))
if(l!=null)l0.bR=B.e(i3.b[1])+" in a new category "+l}q=$.dGX().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a5(A.bt(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dFY().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d5G()
p=l0.ie
q=q.b.test(p)}else q=!1
if(q)l0.bR="delete "+i5
q=$.dI2()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1)
p=l0.ie
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dHa()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dHp().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a5(A.bt(i6)*100)===C.b.cb(k8,0,new A.bZh(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dFS().q(l0.ie)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dFZ()
q=q.b.test(l3)}else q=!1
if(q)l0.bR=l3+" "+i7
q=$.dJ_()
if(q.b.test(l3)&&k8.length>1)l0.bR=k7
k8=$.dGd().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.c.ad(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aT()
c7.c=A.lo(d6)
l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.aK([c7],x.a))}k8=$.dGq().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bR="that was "+(C.c.ad(i8,"the ")?"on ":"")+i8
k8=$.dGr()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aT()
c7.d=B.al(B.M(i9),B.V(i9),B.ac(i9)-1,0,0,0,0)
l0.bU=l0.b8=l0.bw=""
return new B.I(l2,C.j,B.aK([c7],x.a))}k8=$.dIj().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a5(A.bt(j0)*100))
k8=$.dI7().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iN(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dJx()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dGB()
if(k8.b.test(l3))l0.bR=k6
j2=$.dHj().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bR="minus "+B.e(q==null?k8[2]:q)}k8=$.dIF()
if(k8.b.test(l3))l0.bR="start over"
k8=$.dI5().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a5(A.bt(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dID().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bR="no it was "+j5
k8=$.dFP()
q=l0.ie
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dIT().q(l3):k4
k8=$.dId().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iN(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dJz().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a5(A.bt(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dHU().q(l3)
if(j9!=null){k8=j9.b
l0.bR="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dGM()
if(k8.b.test(l3)){a9=l0.je
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dHX()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bR="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dGV().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a5(A.bt(k0)*100))
k8=$.dHH()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dGG().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a5(Math.abs(c7.a)/k8))}k8=$.dIy().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.dc(A.cX(k2).a).length!==0)l0.bR=k2+" "+C.h.ao(Math.abs(c7.a)/100,2)
k3=$.dIz().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.dc(A.cX(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.ao(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.ao(A.bt(a9)/2,2)
l0.bR=B.e(w)+" "+k8}return k4},
v(d){return B.b(d,!1,!1)},
iN(d){var w=B.aZ(d,null)
if(w==null)w=D.WX.h(0,d.toLowerCase())
return w==null?0:w},
d05(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dK8()
if(q.b.test(e)){q=$.dKf()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dL8()
if(q.b.test(e)){w=$.uc
$.uc=!0
v=A.aoR(A.Em(d))
$.uc=w
q=!A.YT(d).Oo(A.YT(v))}else q=!1
if(q)return!1
q=C.c.W(d)
u=C.c.W(e)
t=q+" # "+u
if(f){s=$.dKa()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.b.B($.dL2(),new A.c05(t))&&!A.eb3(d,e))return!0
if(A.eaR(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.c_r(d,e))return!0
q=$.q0()
if(!q.b.test(e))return!1
q=$.dKK().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.dc(A.cX(r).a).length!==0}else q=!1
return q},
eb3(d,e){var w,v,u=$.dL3()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dc(A.cX(d).a)
v=A.dc(A.cX(e).a)
return w.length!==0&&v.length!==0&&C.b.gE(C.b.gG(w).e.a)!==C.b.gE(C.b.gG(v).e.a)},
eb1(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.am(o)
if(n.gt(o)===1){w=$.d5X()
w=w.b.test(p)}else w=!1
if(w)d.nq=p
w=g.a
v=J.am(w)
if(v.gt(w)===f.length){u=$.dLb()
u=u.b.test(h)}else u=!1
if(u){u=B.bl(w,0,x.a)
t=B.G(u)
d.lV=new B.em(new B.n(u,new A.c0e(f),t.i("n<w.E>")),new A.c0f(),t.i("em<w.E,l>")).cb(0,-1,new A.c0g(),x.S)}u=!1
if(n.ga3(o)){t=g.c
if(t.gt(t)===1){t=$.a3j()
if(t.b.test(h)){u=$.q0()
u=!u.b.test(h)}}}if(u)d.ei=v.bt(w,g.c.gT(0))
if(n.gt(o)===1){o=$.dK1()
o=o.b.test(h)}else o=!1
if(o)d.lr=!0
s=d.e8
d.e8=""
if(s.length!==0){d.nn=s
return}o=!0
if(f.length!==0)if(!d.dX)if(v.gt(w)===f.length){n=$.dLe()
if(!n.b.test(h)){o=$.axP()
o=o.b.test(h)||!e.eY(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bl(w,0,x.a),u=J.a_(n.a),n=n.b,t=new B.bP(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a6(B.aW())
q=r.a
if(!A.Bh(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.b.gT(o)].c.length!==0&&v.h(w,C.b.gT(o)).c!==f[C.b.gT(o)].c&&v.h(w,C.b.gT(o)).a===f[C.b.gT(o)].a
d.ls=n
if(o.length!==0&&!n)return
d.nn=h
d.lT=f},
eaZ(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.eL.length===0?m:$.dLd().q(f)
if(l!=null){w=l.b
d.bR=B.e(w[1])+"."+B.e(w[2])}w=$.a3j()
if(w.b.test(f))return!1
v=$.dJX().q(f)
u=$.dJW().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cY4(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.eL=w
d.bU=d.b8=d.bw=""
return!0}w=$.d5R().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eY(o))return!1
n=C.c.F(d.bw,". ","")
if(d.eL.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.eL
if(r.length===0)w.push(n)
else C.b.C(w,r)
w.push(o)
s=A.cY4(e,C.b.aa(w," and "))
if(s.length<2)return!1
d.eL=s
d.bU=d.b8=d.bw=""
return!0},
En(d,e){var w,v=A.cX(e).a,u=B.a3(new B.n(v,new A.c_v(),B.z(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
eaU(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dK9().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.c_R()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bR=B.e(v[5])+" "+C.h.ao(s,2)
return d3}}r=d5.pu
q=d5.lt
p=d5.iD
d5.pu=null
d5.lt=!1
d5.iD=""
w=J.aX(d7)
o=B.aD(w.aW(d7,new A.c_y()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dKz()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.br(r.b)
d5.bU=d5.b8=d5.bw=""
return new B.I(d7,C.j,B.aK([n],x.a))}v=$.dLo()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dLp().q(d8)
if(m==null)m=$.dL5().q(d8)
l=$.dKp().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.En(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.pu=new B.d(w.bt(d7,o),j)
o.db=null
o.db=o.aT()
o.br(s)
d5.bU=d5.b8=d5.bw=""
return new B.I(d7,C.j,B.aK([o],x.a))}}if(q){v=$.dKc()
v=v.b.test(d8)}else v=!1
if(v){d5.lt=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dKh().q(d8)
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
s=A.En(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.lt=!0
d5.je=s
d5.bU=d5.b8=d5.bw=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.kk
v=!1
if(f!=null)if(d5.hC.length!==0)if(f<w.gt(d7))if(C.b.aK(d5.hC,new A.c_z(d7))){v=$.d5Y()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.hC,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.br(C.b.cb(v,Math.abs(n.a),new A.c_A(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.hC=B.c([],x.t)
d5.kk=null
d5.nl=!1
d5.bU=d5.b8=d5.bw=""
w=B.aK([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.ei
a1=d5.bN
a2=d5.e9
d5.ei=-1
d5.bN=!1
d5.e9=""
a3=$.dKv().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.En(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aT()
o.br(s)
d5.bU=d5.b8=d5.bw=""
return new B.I(d7,C.j,B.aK([o],x.a))}}a4=d5.jf
d5.jf=""
if(a4.length!==0){s=$.cWq().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.En(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bU=d5.b8=d5.bw=""
d5.bR=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dLh().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eY(a5)){d5.jf=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.nq
d5.nq=""
a7=a6.length===0?d3:$.dKy().q(d8)
if(a7!=null){v=$.d5X().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.c.de(a6,u,u+v,t)
s=E.oZ(d6.aU(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aT()
o.br(Math.abs(s.a))
d5.nq=a8
d5.bU=d5.b8=d5.bw=""
return new B.I(d7,C.j,B.aK([o],x.a))}}a9=$.dJR().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vq(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.c_J(b1))){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aT()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bU=d5.b8=d5.bw=""
return new B.I(d7,C.j,B.bx(v,x.a))}}v=$.dJU()
if(v.b.test(d8)){d5.bN=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dKH()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dJF().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.En(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f6(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dLf().q(d8)
if(b4!=null)d5.bR="rounded up to "+B.e(b4.b[1])
b5=new A.c_w(d7)
b6=new A.c_x(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dJL().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a3(d6.aU(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.c_K(b8))}b9=$.dKr().q(d8)
if(b9!=null){c0=w.aW(d7,new A.c_L()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bU=d5.b8=d5.bw=""
return d6.aU(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dKR().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vq(C.c.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.c_M(b0))
u=$.d5S()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.c_N())}u=$.dKY()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.nm
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.df8(v)
u=B.z(v).i("jd<1,aO>")
v=B.x(new B.jd(v,b5,u),u.i("w.E"))
c2=v}}if(J.aE(c2)!==0){d5.nm=""
return b6.$2(c2,new A.c_O())}}v=$.a3j()
u=!1
if(!v.b.test(d8)){v=$.dK7()
if(v.b.test(d8)){v=$.dKI()
if(!v.b.test(d8))if(d6.eY(d8)){v=$.dL9()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.ig
d5.ig=!1
if(c3){v=$.q0()
v=v.b.test(d8)}else v=!1
if(v){s=$.cWq().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.En(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.c_P(c0))}}v=$.dLi()
if(v.b.test(d8)){d5.ig=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.c_S()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dK0().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.ig=!0
c0=Math.abs(o.a)
f=C.e.a7(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.c_Q(f,c0))}v=$.dJP()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.c_B())
c5=$.dKA().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vq(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vq(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.c_C(b0))
if(v)return b6.$2(B.c([o],x.R),new A.c_D(c5))}v=$.dKM()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.c_E())}c6=$.dKZ().q(d8)
v=B.c([],x.R)
for(u=w.gI(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.b.aK(v,new A.c_F())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.c.de(d8,c7.index,c6.gbm(),"the "+n.c)
d5.bR=d8}c8=$.dLk().q(d8)
if(c8!=null){n=B.aD(w.aW(d7,new A.c_G(c8)))
if(n!=null){d8=C.c.de(d8,c8.b.index,c8.gbm(),"the "+n.c)
d5.bR=d8}}v=$.dK6().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dj(d7,new A.c_H(c9))
v=B.c([],x.s)
u=w.dR(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b1(u,u.gt(0),t.i("b1<aN.E>"))
t=t.i("aN.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.iD=C.b.gT(v).toLowerCase()
if(v.length>1)d5.nm=C.b.aa(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dKG().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.e9=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dKF().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.c_I(d2))){if(a2.length!==0){d5.bR="the "+d2+" "+a2
return d3}d5.iD=d2}return d3},
eb2(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dKx()
if(c5.b.test(c9))c6.bR="new category"
w=A.eaN(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aX(c8),t=u.gI(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c0j(v)
if(v.length!==0){p=$.dKe().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dKd().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iN(C.b.gG(o.split(" ")))
m=n===0?v:B.bb(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aE(m)>1){for(c5=J.a_(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aT()
u=v.a
t=Math.abs(C.h.a5(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bU=c6.b8=c6.bw=""
return new B.I(c8,C.j,B.bx(m,x.a))}}l=$.dJV().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bR=k+" was "+B.e(l.b[3])
t=$.dKk().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bR="that was "+C.b.gG(j.split(" "))+"'s treat"
i=$.dKD().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bR="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bR="that was "+B.e(t[2])+"'s treat"}}h=$.dKq().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bR="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dKo().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bR="no it was "+g
f=$.dKN().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bR="delete "+e
t=$.dJM().q(c9)
d=t==null?c4:t.b[1]
t=$.dKV().q(c6.ie)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bR=a0+" "+d
a1=C.b.gG(v)
a2=$.dL0().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.En(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aT()
a1.br(a3)
c6.bU=c6.b8=c6.bw=""
return new B.I(c8,C.j,B.aK([a1],x.a))}}}a5=B.aD(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dKu()
v=v.b.test(c9)}if(v){a1=E.oZ(c7.aU(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bU=c6.b8=c6.bw=""
v=B.x(u.fB(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aP)}}if(u.ga3(c8)){v=$.d6_()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d6_().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.c0h(a6)))c6.bR="delete "+a6
a7=c6.np
c6.np=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.q0()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aU(C.j,"lunch "+c9,d0).b
v=J.am(a3)
if(v.gt(a3)===1){a1.br(Math.abs(v.gT(a3).a))
c6.bU=c6.b8=c6.bw=""
return new B.I(c8,C.j,B.aK([a1],x.a))}}a8=$.dLa().q(c9)
if(a8!=null)c6.bR="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dJS().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dj(t)
b0=C.h.ao((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bR=v}b1=c6.ov
c6.ov=C.pR
v=$.dLj()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gI(c8);t.k();)v.push(t.gu().e)
c6.ov=v}v=$.dJQ().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bl(c8,0,v),s=J.a_(v.a),v=v.b,r=new B.bP(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a6(B.aW())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c2(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bU=c6.b8=c6.bw=""
return new B.I(c8,C.j,t)}}b4=B.aD(u.aW(c8,new A.c0i()))
v=$.dKW().q(c9)
if(v==null)v=$.dK_().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dKg().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.vq(s,"")
s=t[2]
s.toString
b8=c7.vq(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eY(b3)){r=t[2]
r.toString
r=c7.eY(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a7(o,2)
c0=b4.aT()
c0.db=null
c0.br(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.lo(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fD(b8)
b4.db=null
b4.db=b4.aT()
b4.br(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.lo(v)}else b4.fD(b7)
c6.bU=c6.b8=c6.bw=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aK([b4],v))}}t=b5==null
if(t){s=$.dJJ().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a3(c7.aU(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aT()
a1.db=null
a1.d=c2
c6.bU=c6.b8=c6.bw=""
c6.np=u.gt(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gI(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.M(t)===B.M(c2)&&B.V(t)===B.V(c2)&&B.ac(t)===B.ac(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aT()
a1.e=!1}c6.bU=c6.b8=c6.bw=""
return new B.I(c8,C.j,B.bx(c5,x.a))},
eb0(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bR=C.c.A(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.c0a())
w=$.dJO()
if(w.b.test(a2)){w=$.d5Y()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dp(a1)){w=$.dJN()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.axQ()
if(w.b.test(a2))return d.eL.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aX(a1)
v=!1
if(w.B(a1,new A.c0b())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dJT()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.b.B(A.dc(A.cX(a2).a),new A.c0c())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.eaU(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bR
s=d.ow
d.ow=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bR="of that "+s+" "+a2
return e}r=$.dK2().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.ow=v
w=w[1]
w.toString
d.bR=w
return e}if(A.eaZ(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.eb2(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.no
v=$.dK3()
d.no=v.b.test(a2)
if(p){v=$.dKE()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aW(a1,new A.c0d())
o=B.x(v,v.$ti.i("w.E"))
n=B.aD(o)
m=d.mE
v=$.dJZ()
d.mE=v.b.test(a2)
l=d.jD
v=$.dJI().q(a2)
v=v==null?e:v.b[1]
d.jD=v==null?"":v
k=d.lV
d.lV=-1
j=$.dKJ().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.br(h-C.h.a5(h/w))
d.bU=d.b8=d.bw=""
return new B.I(a1,C.j,B.aK([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dJH().q(a2)
if(g!=null)d.bR="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dLn()
if(!v.b.test(a2)){v=$.dKX()
v=v.b.test(a2)}else v=!0
if(v){d.bU=d.b8=d.bw=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dLm()
if(v.b.test(a2))d.bR="add a note"
f=m?$.dJY().q(a2):e
if(f!=null)d.bR="no, on the "+B.e(f.b[1])}v=A.eaY(d,a0,a1,a2,a3)
if(v==null)v=A.eaV(d,a0,a1,a2,a3)
if(v==null)v=A.eaT(d,a0,a1,o,a2,a3)
if(v==null)v=A.eaW(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.eaX(d,a0,a1,n,a2,a3)}else w=v
return w},
eaV(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.kL
d.kL=null
w=d.nn
d.nn=""
v=$.dKU()
if(v.b.test(a1)){d.kL=D.e4V
d.bU=d.b8=d.bw=""
return new B.I(a0,C.j,B.H(x.a))}v=J.am(a0)
if(v.ga3(a0)&&f==null)return g
u=f!=null
if(u){t=$.dLl()
t=t.b.test(a1)}else t=!1
if(t){d.kL=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d5T()
if(v.b.test(a1)){v=e.aU(C.j,w+" "+a1+" "+s,a2).b
if(J.dg(v)){d.bU=d.b8=d.bw=""
u=x.a
t=B.x(a0,u)
C.b.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cWp().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d37()
u=!0
if(!v.b.test("and "+r)){v=$.d5U()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.kL=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d5Z().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eY(q)){d.kL=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a2W()
t=d.bw
if(u.b.test(t)){u=$.d5T()
u=!u.b.test(a1)&&e.eY(a1)}else u=!1
if(u){d.kL=new B.d(C.c.F(d.bw,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bU=d.b8=d.bw=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dKl().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.kL=new B.d(v,"")
d.bU=d.b8=d.bw=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.lT.length===v.gt(a0)){u=new A.c_T(a0,d)
o=$.d5U().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.kL=new B.d(v,w)
d.bU=d.b8=d.bw=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cWp().q(a1)
n=t==null?g:t.b[1]
if(d.ls&&n!=null&&e.eY(n))d.e8=n
t=$.q0()
if(t.b.test(a1))t=d.ls||A.eb_(w,a0,a1)
else t=!1
if(t){t=e.aU(C.j,w+" "+a1,a2).b
if(J.dg(t)){d.bU=d.b8=d.bw=""
v=x.a
u=B.x(u.$0(),v)
C.b.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d5R().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.eY(m)){u=$.axP()
u=!u.b.test(m)&&!v.B(a0,new A.c_U(m))}if(u){d.kL=new B.d("",m)
d.bU=d.b8=d.bw=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aD(v.aW(a0,new A.c_V()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dKw().q(a1)
k=u==null?g:u.b[1]
u=$.dK5().q(a1)
j=u==null?g:u.b[1]
i=e.cZ("present")
u=!1
if(k!=null)if(e.eY(k))if(!v.B(a0,new A.c_W(k))){v=$.axP()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dKb()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.kL=f
d.bU=d.b8=d.bw=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d5Z().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eY(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.kL=new B.d("",v)
d.bU=d.b8=d.bw=""
return new B.I(a0,C.j,B.H(x.a))}return g},
eb_(d,e,f){var w,v,u,t=C.c.bW(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.z(t).i("n<1>"),r=B.bx(new B.n(t,new A.c06(),s),s.i("w.E"))
t=r.px(D.eIl)
if(!t.gaG(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.c.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.dh(e,new A.c07(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.cX(f).a
w=B.a3(new B.n(t,new A.c08(),B.z(t).i("n<1>")))
t=B.aD(J.bK(e,new A.c09()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
df8(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.c.bW(B.C(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.au(w,new A.c03(),B.z(w).i("au<1,i>")).mY(0,new A.c04())
w=B.x(w,w.$ti.i("w.E"))
return w},
df7(d,e){var w=A.df8(e)
return w.length>1&&C.b.aK(w,new A.c02(d))},
eaT(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.nm
d.nm=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.d5S()
if(v.b.test(h)){d.bU=d.b8=d.bw=""
return e.aU(f,"delete "+w,i)}u=C.c.F(h,$.dKj(),"were ")
v=$.dJG()
if(v.b.test(u)){v=$.d5V()
v=!v.b.test(p)}else v=!1
if(v){d.bU=d.b8=d.bw=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aU(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a3j()
if(v.b.test(h)&&A.df7(g,p))d.bR=p+" "+h}if(g.length>1&&A.df7(g,h)){d.nm=C.c.W(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dL1()
s=$.cWp().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d5V().q(h)
if(r!=null){d.nm="the "+B.e(r.b[1])
return q}if(!v){v=$.dLg()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.nm=v
return new B.I(f,C.j,B.H(x.a))},
eaY(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dKs().q(g)
if(o!=null){w=o.b[2]
d.ot=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.a_(f);v.k();)w.push(v.gu().aT())
d.lq=w
return p}u=d.ot
if(u.length===0)return p
d.ot=C.p
t=$.dL_().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qY("move 1 to "+B.e(v[1]))!=null&&e.qY("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.ot=B.c([w,r,v,"fixed"],x.s)
return A.d04(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a3j()
v=!v.b.test(g)&&e.qY("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.c.W(g)
w[3]="fixed"
d.ot=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.d04(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qY("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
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
d.ot=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.d04(d,e,f,h)},
d04(d,e,f,g){var w,v,u,t=d.ot,s=B.c([],x.R)
for(w=d.lq,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aT())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aU(s,C.b.aa(w," "),g).b
if(J.dp(s))return null
d.bU=d.b8=d.bw=""
w=x.a
v=B.x(J.Fo(f,d.lq.length),w)
C.b.C(v,s)
return new B.I(v,s,B.H(w))},
eaW(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.ou
d.ou=null
w=Date.now()
w=new A.c_Y(new B.a0(w,0,!1))
if(k!=null&&k.a<J.aE(f)){v=J.ck(f,k.a)
u=$.d3a().q(C.c.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iN(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.ou=k
d.bU=d.b8=d.bw=""
return new B.I(f,C.j,B.aK([v],x.a))}s=$.cVC()
if(s.b.test(g)){v.br(k.b)
v.z=null
d.bU=d.b8=d.bw=""
return new B.I(f,C.j,B.aK([v],x.a))}}r=$.dKT().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iN(s)}if(t<2||t>60)return null
p=C.c.W(C.c.de(g,r.b.index,r.gbm(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.MK(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.am(s)
n=o.a
m=q.gaG(s)?J.a3u(n,q.gG(s)):J.e_F(n,new A.c_X())
if(m<0)return null
v=J.ck(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.ou=new B.d(m,l)}d.bU=d.b8=d.bw=""
w=B.bx(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
eaX(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c00(a7,a4,a6),a3=a4.lr
a4.lr=!1
if(a3){w=$.dKi().q(a8)
w=w==null?a1:w.b[1]
v=A.iN(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bw.length===0&&a7.c.length!==0){w=$.dKt().q(a8)
w=w==null?a1:w.b[1]
u=A.iN(w==null?"":w)
if(u>1&&a7===J.hU(a6))return a2.$1(u)
a2=$.dKO()
if(a2.b.test(a8)){a4.lr=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.lU===0){a2=$.dK4()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dL6().q(a8)
if(t!=null){a4.bR=B.e(t.b[1])+" percent off"
return a1}s=$.dL7().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eY(a2)}}if(a2)s=a1
p=a4.lU
a4.lU=0
a2=$.d5I().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dh(a6,new A.c_Z(o))){a4.bR="delete "+o
return a1}n=$.dKn().q(a8)
if(n==null)n=s
m=$.dKP().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cWq().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.lU=!a2?-1:1
a4.bU=a4.b8=a4.bw=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.cX(w).a
j=B.a3(new B.n(w,new A.c0_(),B.z(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a5(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aT()
a7.br(k?i+h:i-h)
w=a4.bU=a4.b8=a4.bw=""
r=J.a3u(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.lp=new B.aQ(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aK([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dKm().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iN(w)
a2=a2[2]
a2.toString
a2=C.c.ad(a2,"y")?12:1
e=u.c
a7.z=new B.f9(u.a,u.b,e,B.al(B.M(e),B.V(e)+w*a2,B.ac(e)-1,0,0,0,0),u.e)
a4.bU=a4.b8=a4.bw=""
return new B.I(a6,C.j,B.aK([a7],x.a))}a2=$.dKC().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.aZ(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aC&&d>0&&d<32){w=Date.now()
e=A.d1O(new B.a0(w,0,!1),d)
a7.z=new B.f9(u.a,u.b,e,a2,!0)
a4.bU=a4.b8=a4.bw=""
return new B.I(a6,C.j,B.aK([a7],x.a))}a0=$.dKS().q(a8)
if(a0!=null)a4.bR="until "+B.e(a0.b[1])
return a1},
ED(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.d0g){w=$.dLR()
if(!w.b.test(d)){w=$.ayk()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b7(0,d).gt(0)<2)){k=$.d62()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dLS().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.ED(C.c.a8(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.C(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.C(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.C(k,w,"5")
s=$.dLW().q(t)
r=$.dLV().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.dfr(q)){k=$.ayk()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.ED(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.dfr(q)){k=$.ayk()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.ED(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dLT()
t=C.c.A(t,k,new A.c9w())
p=$.dLP().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1).b7(0,d).gt(0)===1){l=o.b
return C.c.de(d,l.index,o.gbm(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ap(t,$.dLY(),new A.c9x(l),n)+" "
u=new A.c8x(k,k).aJp()
return u==null?n:u+l.a},
ebw(d,e){var w,v=$.d62()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.ED(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dLM()
if(v.b.test(e)){v=$.dLX()
return v.b.test(d)}v=$.dLQ()
w=!1
if(v.b.test(d))if(A.ED(d)==null)if(A.ED(e)==null){v=$.dLO()
v=!v.b.test(e)&&A.dc(A.cX(e).a).length===0}else v=w
else v=w
else v=w
return v},
dfr(d){var w=$.ayk()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.dc(A.cX(d).a).length!==0}else w=!1
return w},
a7V(){var w=x.s,v=x.R
return new A.P8(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.p,B.c([],v),B.c([],v),C.pR,B.c([],w),B.c([],v),B.c([],v),C.j,F.pV,C.j,C.p,C.p)},
e2Q(d){return C.b.aK(d,new A.aIU())},
cY4(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lg()
if(h.b.test(e))return C.p
w=A.cX(e).a
v=A.dc(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.b.b_(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.c_){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.b.b_(w,q,q+s.b)
h.push(new B.au(q,new A.aJ4(),B.z(q).i("au<1,i>")).aa(0," "))}r=B.H(x.T)
for(q=B.bl(h,0,x.N),p=J.a_(q.a),q=q.b,m=new B.bP(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a6(B.aW())
k=d.cZ(l.b)
r.D(0,k==null?B.a3(v[l.a].e.a):k)}j=new B.n(v,new A.aJ5(),B.z(v).i("n<1>")).gt(0)
i=w.length>C.b.cb(v,0,new A.aJ6(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
d9F(d){var w=A.cX(d).a,v=A.GC(A.dc(w),w)
return $.e2R.j(0,v==null?null:B.a3(v.e.a))},
e2S(d,e,f){var w,v,u,t=null,s=$.dms().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eY(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qY(v)!=null)return t
w=w[1]
w.toString
u=B.aD(d.aU(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
P9(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
Bh(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc1()
v=e.z
if(w==(v==null?u:v.gc1())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.M(w)===B.M(v))if(B.V(w)===B.V(v))if(B.ac(w)===B.ac(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e2T(d,e){var w,v=B.aD(e)
if(v==null||A.cDt(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d9E(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aX(w),u=v.gI(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d3b()
q=!q.b.test(p)&&A.dc(A.cX(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dlR().q(g)
u=u==null?null:u.b[1]
o=B.aZ(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bl(w,0,x.a),r=J.a_(u.a),u=u.b,q=new B.bP(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a6(B.aW())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.lg()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.c.b7(j,n).gt(0)===1}if(m)t+=3}if(J.dp(e.b)){w=e.c
w=w.ga3(w)&&C.b.B(A.cX(f).a,new A.aIT())}else w=!1
if(w)++t
return A.cDt(g)?t+1:t},
ek_(d){var w=A.cX(d)
A.a2B(w,new B.a0(Date.now(),0,!1),!1)
if(!C.b.B(w.a,new A.cDD()))return!0
return A.cDt(d)},
cDt(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.c.W(B.C(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
ejV(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
ejZ(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).q(d)
return w==null?null:w.b[1]},
ejW(d){var w=$.d35()
return w.b.test(d)},
ejY(d){var w=$.q0(),v=!0
if(!w.b.test(d)){w=$.d3c().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
ejX(d){var w=$.d32()
if(!w.b.test(d)){w=$.d33()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bUf:function bUf(){},
bUg:function bUg(){},
bUh:function bUh(){},
bUs:function bUs(){},
bUD:function bUD(){},
bUO:function bUO(){},
bUZ:function bUZ(){},
bV_:function bV_(){},
bV0:function bV0(){},
bV1:function bV1(){},
bV2:function bV2(){},
bUi:function bUi(){},
bUj:function bUj(){},
bUk:function bUk(){},
bUl:function bUl(){},
bUm:function bUm(){},
bUn:function bUn(){},
bUo:function bUo(){},
bUp:function bUp(){},
bUq:function bUq(){},
bUr:function bUr(){},
bUt:function bUt(){},
bUu:function bUu(){},
bUv:function bUv(){},
bUw:function bUw(){},
bUx:function bUx(){},
bUy:function bUy(){},
bUz:function bUz(){},
bUA:function bUA(){},
bUB:function bUB(){},
bUC:function bUC(){},
bUE:function bUE(){},
bUF:function bUF(){},
bUG:function bUG(){},
bUH:function bUH(){},
bUI:function bUI(){},
bUJ:function bUJ(){},
bUK:function bUK(){},
bUL:function bUL(){},
bUM:function bUM(){},
bUN:function bUN(){},
bUP:function bUP(){},
bUQ:function bUQ(){},
bUR:function bUR(){},
bUS:function bUS(){},
bUT:function bUT(){},
bUU:function bUU(){},
bUV:function bUV(){},
bUW:function bUW(){},
bUX:function bUX(){},
bUY:function bUY(){},
bUd:function bUd(d){this.a=d},
bUe:function bUe(){},
bU9:function bU9(){},
bV3:function bV3(d){this.a=d},
bV4:function bV4(){},
bUa:function bUa(){},
bUb:function bUb(){},
bWn:function bWn(){},
bZv:function bZv(d){this.a=d},
bZd:function bZd(d){this.a=d},
c_q:function c_q(){},
c_p:function c_p(d){this.a=d},
c_o:function c_o(){},
bZw:function bZw(){},
bZx:function bZx(){},
bZy:function bZy(){},
bZz:function bZz(){},
bZA:function bZA(){},
bZB:function bZB(){},
bZC:function bZC(){},
bZN:function bZN(){},
bZY:function bZY(){},
c_8:function c_8(){},
c_j:function c_j(){},
c_k:function c_k(){},
c_l:function c_l(){},
c_m:function c_m(){},
c_n:function c_n(){},
bZD:function bZD(){},
bZE:function bZE(){},
bZF:function bZF(){},
bZG:function bZG(){},
bZH:function bZH(){},
bZI:function bZI(){},
bZJ:function bZJ(){},
bZK:function bZK(){},
bZL:function bZL(){},
bZM:function bZM(){},
bZO:function bZO(){},
bZP:function bZP(){},
bZQ:function bZQ(){},
bZR:function bZR(){},
bZS:function bZS(){},
bZT:function bZT(){},
bZU:function bZU(){},
bZV:function bZV(){},
bZW:function bZW(){},
bZX:function bZX(){},
bZZ:function bZZ(){},
c__:function c__(){},
c_0:function c_0(){},
c_1:function c_1(){},
c_2:function c_2(){},
c_3:function c_3(){},
c_4:function c_4(){},
c_5:function c_5(){},
c_6:function c_6(){},
c_7:function c_7(){},
c_9:function c_9(){},
c_a:function c_a(){},
c_b:function c_b(){},
c_c:function c_c(){},
c_d:function c_d(){},
c_e:function c_e(){},
c_f:function c_f(){},
c_g:function c_g(){},
c_h:function c_h(){},
c_i:function c_i(){},
bZu:function bZu(){},
bZt:function bZt(d){this.a=d},
bZe:function bZe(){},
bZs:function bZs(d,e){this.a=d
this.b=e},
bZf:function bZf(){},
bZg:function bZg(d){this.a=d},
bZi:function bZi(){},
bZj:function bZj(d){this.a=d},
bZk:function bZk(d){this.a=d},
bZl:function bZl(d){this.a=d},
bZq:function bZq(d){this.a=d},
bZr:function bZr(d){this.a=d},
bZm:function bZm(d){this.a=d},
bZn:function bZn(){},
bZo:function bZo(){},
bZp:function bZp(d){this.a=d},
bZh:function bZh(){},
c05:function c05(d){this.a=d},
c0e:function c0e(d){this.a=d},
c0f:function c0f(){},
c0g:function c0g(){},
c_v:function c_v(){},
c_R:function c_R(){},
c_y:function c_y(){},
c_z:function c_z(d){this.a=d},
c_A:function c_A(){},
c_J:function c_J(d){this.a=d},
c_w:function c_w(d){this.a=d},
c_x:function c_x(d,e){this.a=d
this.b=e},
c_K:function c_K(d){this.a=d},
c_L:function c_L(){},
c_M:function c_M(d){this.a=d},
c_N:function c_N(){},
c_O:function c_O(){},
c_P:function c_P(d){this.a=d},
c_S:function c_S(){},
c_Q:function c_Q(d,e){this.a=d
this.b=e},
c_B:function c_B(){},
c_C:function c_C(d){this.a=d},
c_D:function c_D(d){this.a=d},
c_E:function c_E(){},
c_F:function c_F(){},
c_G:function c_G(d){this.a=d},
c_H:function c_H(d){this.a=d},
c_I:function c_I(d){this.a=d},
c0j:function c0j(d){this.a=d},
c0k:function c0k(d){this.a=d},
c0h:function c0h(d){this.a=d},
c0i:function c0i(){},
c0a:function c0a(){},
c0b:function c0b(){},
c0c:function c0c(){},
c0d:function c0d(){},
c_T:function c_T(d,e){this.a=d
this.b=e},
c_U:function c_U(d){this.a=d},
c_V:function c_V(){},
c_W:function c_W(d){this.a=d},
c06:function c06(){},
c07:function c07(d){this.a=d},
c08:function c08(){},
c09:function c09(){},
c03:function c03(){},
c04:function c04(){},
c02:function c02(d){this.a=d},
c01:function c01(d){this.a=d},
c_Y:function c_Y(d){this.a=d},
c_X:function c_X(){},
c00:function c00(d,e,f){this.a=d
this.b=e
this.c=f},
c_Z:function c_Z(d){this.a=d},
c0_:function c0_(){},
c8x:function c8x(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c9w:function c9w(){},
c9x:function c9x(d){this.a=d},
c8z:function c8z(d){this.a=d},
c8A:function c8A(d){this.a=d},
c8B:function c8B(d){this.a=d},
c8M:function c8M(d){this.a=d},
c8X:function c8X(d){this.a=d},
c97:function c97(d){this.a=d},
c9i:function c9i(d){this.a=d},
c9r:function c9r(d){this.a=d},
c9s:function c9s(d){this.a=d},
c9t:function c9t(d){this.a=d},
c9u:function c9u(d){this.a=d},
c8C:function c8C(){},
c8D:function c8D(d){this.a=d},
c8E:function c8E(d){this.a=d},
c8F:function c8F(d){this.a=d},
c8G:function c8G(d){this.a=d},
c8H:function c8H(d){this.a=d},
c8I:function c8I(d){this.a=d},
c8J:function c8J(d){this.a=d},
c8K:function c8K(d){this.a=d},
c8L:function c8L(d){this.a=d},
c8N:function c8N(d){this.a=d},
c8O:function c8O(d){this.a=d},
c8P:function c8P(d){this.a=d},
c8Q:function c8Q(d){this.a=d},
c8R:function c8R(d){this.a=d},
c8S:function c8S(d,e){this.a=d
this.b=e},
c8T:function c8T(){},
c8U:function c8U(d){this.a=d},
c8V:function c8V(d){this.a=d},
c8W:function c8W(d){this.a=d},
c8Y:function c8Y(d){this.a=d},
c8Z:function c8Z(){},
c9_:function c9_(){},
c90:function c90(){},
c91:function c91(d){this.a=d},
c92:function c92(){},
c93:function c93(d){this.a=d},
c94:function c94(d){this.a=d},
c95:function c95(d){this.a=d},
c96:function c96(d){this.a=d},
c98:function c98(d){this.a=d},
c99:function c99(d){this.a=d},
c9a:function c9a(d){this.a=d},
c9b:function c9b(d){this.a=d},
c9c:function c9c(d){this.a=d},
c9d:function c9d(d){this.a=d},
c8y:function c8y(){},
c9e:function c9e(d){this.a=d},
c9f:function c9f(d){this.a=d},
c9g:function c9g(d){this.a=d},
c9h:function c9h(d){this.a=d},
c9j:function c9j(d){this.a=d},
c9k:function c9k(d){this.a=d},
c9l:function c9l(d){this.a=d},
c9m:function c9m(d){this.a=d},
c9n:function c9n(d){this.a=d},
c9o:function c9o(d){this.a=d},
c9p:function c9p(){},
c9q:function c9q(){},
c9v:function c9v(d){this.a=d},
P8:function P8(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.ej=_.bw=""
_.i2=null
_.dX=!1
_.eL=d
_.fn=""
_.fM=!1
_.eM=null
_.cW=0
_.d4=_.eh=!1
_.b8=""
_.d8=e
_.e2=f
_.bU=""
_.fY=g
_.ie=_.h8=_.dC=""
_.kK=h
_.jd=null
_.nk=""
_.os=i
_.kk=_.lp=_.mD=null
_.hC=j
_.nl=!1
_.kL=null
_.nm=""
_.ot=k
_.lq=l
_.ou=null
_.lr=!1
_.nn=""
_.lT=m
_.ls=!1
_.e8=""
_.no=!1
_.lU=0
_.mE=!1
_.jD=""
_.lV=-1
_.ov=n
_.ow=""
_.np=-1
_.pu=null
_.lt=!1
_.je=0
_.iD=""
_.ei=-1
_.bN=!1
_.nq=_.jf=_.e9=""
_.ig=!1
_.Pe=_.bR=""
_.BG=!1
_.BH=null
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
_.aL=""
_.bg=!1
_.a1=_.H=""
_.a9=0
_.al=""
_.ak=!1
_.aM=0
_.aO=_.ah=_.au=null
_.b0=!1
_.aP=null
_.cP=_.cJ=_.be=""
_.cE=!1
_.cG=_.b3=_.ba=_.cF=""
_.dl=!1
_.ex=_.dU=_.eD=_.du=_.aQ=_.cX=""
_.P=!1
_.M=_.eE=""
_.bb=_.X=_.ab=!1
_.d9=_.cm=_.bo=""
_.ho=null
_.fd=""
_.dN=!1
_.ed=_.eW=""
_.dV=null
_.h9=""
_.iR=!1
_.kM=""
_.ea=null
_.kl=""
_.en=u
_.f2=v
_.jE=""},
aIU:function aIU(){},
aJ4:function aJ4(){},
aJ5:function aJ5(){},
aJ6:function aJ6(){},
aJR:function aJR(){},
aJS:function aJS(){},
aJT:function aJT(d){this.a=d},
aJt:function aJt(){},
aJu:function aJu(d){this.a=d},
aJw:function aJw(d){this.a=d},
aJx:function aJx(d){this.a=d},
aJv:function aJv(d){this.a=d},
aJy:function aJy(d){this.a=d},
aJ7:function aJ7(d){this.a=d},
aJ8:function aJ8(d){this.a=d},
aJ9:function aJ9(){},
aJa:function aJa(){},
aJb:function aJb(){},
aJA:function aJA(d,e){this.a=d
this.b=e},
aJN:function aJN(d,e){this.a=d
this.b=e},
aJB:function aJB(){},
aJC:function aJC(){},
aJO:function aJO(){},
aJP:function aJP(){},
aJQ:function aJQ(){},
aJF:function aJF(d){this.a=d},
aJG:function aJG(d){this.a=d},
aJH:function aJH(){},
aJI:function aJI(d){this.a=d},
aJJ:function aJJ(){},
aJz:function aJz(d){this.a=d},
aJK:function aJK(){},
aJL:function aJL(){},
aJM:function aJM(d){this.a=d},
aJD:function aJD(d){this.a=d},
aJE:function aJE(d){this.a=d},
aIV:function aIV(d){this.a=d},
aIW:function aIW(d){this.a=d},
aIX:function aIX(d){this.a=d},
aIY:function aIY(){},
aIZ:function aIZ(){},
aJ_:function aJ_(){},
aJ0:function aJ0(){},
aJ1:function aJ1(){},
aJ2:function aJ2(d){this.a=d},
aJ3:function aJ3(d){this.a=d},
aIT:function aIT(){},
aJd:function aJd(){},
aJe:function aJe(){},
aJf:function aJf(){},
aJl:function aJl(){},
aJm:function aJm(){},
aJn:function aJn(){},
aJo:function aJo(){},
aJp:function aJp(){},
aJc:function aJc(d){this.a=d},
aJq:function aJq(){},
aJr:function aJr(){},
aJs:function aJs(d){this.a=d},
aJg:function aJg(){},
aJh:function aJh(){},
aJi:function aJi(){},
aJj:function aJj(){},
aJk:function aJk(){},
cDD:function cDD(){},
oT(d,e){return new A.bz(D.al,d,e,0,null,!1,!1,0,null,!1,null,!1)},
ehs(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.czy(j,d)
j.b=!1
v=new A.czx(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.aB([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fC.ac(u)||D.zB.ac(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.aB([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fC.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fC.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.aB([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fC.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fC.h(0,d[j.a+1])
u.toString
return new B.aB([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fC.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fC.h(0,d[p]))
p=n}if(o.length>=3)return new B.aB([p-e,0,B.ar(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.b("^(?:hundred|thousand|grand|percent)$",!0,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.aB([t,u,null,!0]):new B.aB([t,0,u,!1])}}j.a=m
return new B.aB([m-e,0,v,l])},
cX(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.dj_(B.C(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=B.C(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1)
a2=B.C(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1)
v=B.C(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1)
a2=B.C(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1)
v=a1.a=B.C(a2,w," ")
u=C.c.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.dZC().aJ(0,new A.cDH(a1))
t=B.c([],x.U)
for(a2=$.dUI().b7(0,a1.a),a2=new B.dL(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oT("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oT(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.C(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.C(p,q,".")}i=B.cF(j)
if(m==="k")t.push(new A.bz(D.a0,o,"",C.h.a5(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bz(D.a0,o,"",C.h.a5(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.eq(j,".",0)||k)t.push(new A.bz(D.a0,o,"",C.h.a5(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oT(o,"long_number"))
else{h=B.ar(j,a0)
t.push(new A.bz(D.a0,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bz(D.c_,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.b.aK(f,new A.cDI()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.oT(d,d))}else t.push(A.oT(o,g))}return new A.qj(A.eik(A.eiq(t)))},
eiq(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.al){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aD(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cAL(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aD(e)
s=s==null?f:s.a===D.a0
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bz(D.a0,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.al))break
q.push(d[p].c);++p}o=A.ehs(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a3n()
if(!t.b.test(j)){t=$.cWv()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.b.aa(t," ")
e.push(l==null?new A.bz(D.a0,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bz(D.a0,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
eik(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.cAw(a2),a1=new A.cAF(a2)
for(w=B.z(a2),v=w.c,w=w.i("cj<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.al
q=!1
if(r){p=$.a3n()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aD(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bz(D.a0,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a3n()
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
d.push(new A.bz(D.a0,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a0){d.push(t)
continue}else{s=$.a3n()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cX5(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.eq(t.b,"\xa3",0)){s=u+3
r=new B.cj(a2,s,e,w)
r.eb(a2,s,e,v)
r=r.B(0,new A.cAv())
s=r}if(s){u=n
continue}t=new A.bz(D.a0,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cWv()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bz(D.a0,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cWv()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.efZ(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a0){o=B.b("^[a-z]",!0,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a3n()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.ehG(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.al){p=$.j7().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bz(D.a0,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
ehG(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.c_))break
if(d[v].a===D.a0)return!0;++v}return!1},
efZ(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a0||u===D.c_)return!1
if(u===D.al){v=$.j7().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
ti:function ti(d,e){this.a=d
this.b=e},
bz:function bz(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
qj:function qj(d){this.a=d},
aGq:function aGq(){},
aGo:function aGo(d){this.a=d},
aGp:function aGp(){},
czy:function czy(d,e){this.a=d
this.b=e},
czx:function czx(d,e,f){this.a=d
this.b=e
this.c=f},
cDH:function cDH(d){this.a=d},
cDI:function cDI(){},
cAL:function cAL(d){this.a=d},
cAw:function cAw(d){this.a=d},
cAF:function cAF(d){this.a=d},
cAv:function cAv(){},
oU:function oU(d,e,f){this.a=d
this.b=e
this.c=f},
cDF:function cDF(){},
cDG:function cDG(d){this.a=d},
cDE:function cDE(d){this.a=d},
cDx:function cDx(){},
eno(d){return $.diZ=d},
ek0(d){return d instanceof A.P8&&d.bw.length!==0}},D,E,F,G,I,H,K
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
A.ql.prototype={}
A.Ec.prototype={}
A.aHu.prototype={
gDV(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.C(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.c.bW(C.c.W(B.C(r,q," ")),B.b("\\s+",!0,!1))
w.p(0,s.a,new B.au(r,A.dj0(),B.z(r).i("au<1,i>")).aa(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
guE(){var w=this.a
return new B.n(w,new A.aHv(),B.z(w).i("n<1>"))},
ny(d){var w,v,u,t,s,r,q,p=this,o=A.xI(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gDV().h(0,t.a)===o)return t}if(n>=4)for(n=p.guE(),w=J.a_(n.a),n=new B.cm(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gDV().h(0,s.a).split(" "),v)
if(r.length>1&&C.b.j(r,o)&&!$.j7().j(0,o))return s}for(n=$.Au(),n=new B.cP(n,B.G(n).i("cP<1,2>")).gI(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aHH(o))){t=p.vS(q.a)
if(t!=null)return t}}return null},
vS(d){var w,v,u,t,s,r=this,q=$.Au().h(0,d)
q.toString
for(w=r.guE(),v=J.a_(w.a),w=new B.cm(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gDV().h(0,t.a)
s.toString
if(u.B(0,new A.aHI(s)))return t}for(w=r.guE(),v=J.a_(w.a),w=new B.cm(v,w.b);w.k();){t=v.gu()
if(u.B(0,new A.aHJ(" "+B.e(r.gDV().h(0,t.a))+" ")))return t}for(w=r.guE(),v=J.a_(w.a),w=new B.cm(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
Hd(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cXZ(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.r,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.C(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.c.W(B.C(l,k," "))
l=B.eq(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a1k(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guE(),a5=B.a3(new B.n(a4,new A.aHy(a1,a6),a4.$ti.i("n<w.E>")))
if(a5!=null)return new B.d(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.vS(s)
t=r!=null
if(t&&s==="pets"){q=$.cWy().h(0,s)
q.toString
p=new A.aHz(a6)
o=new B.n(q,p,B.z(q).i("n<1>"))
for(q=C.b.gI(q),p=new B.cm(q,p);p.k();){n=q.gu()
for(m=a1.guE(),l=J.a_(m.a),m=new B.cm(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.C(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1)
j=C.c.W(B.C(j,i," "))
if(n.b.test(j))return new B.d(k,a2)}}q=$.cWy().h(0,s)
q.toString
if(C.b.B(q,new A.aHA(r))&&!o.ga3(0)){h=o.gI(0)
if(!h.k())B.a6(B.aW())
return new B.d(r,h.gu().a)}}if(t)return new B.d(r,s==="fuel"&&C.b.gE(a4)!=="fuel"?"Car":a2)
g=$.cWy().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.guE(),p=J.a_(q.a),q=new B.cm(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.C(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1)
k=C.c.W(B.C(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.d(l,a2)
if(f==null)f=new B.d(l,d)}}if(f!=null){a0=B.a3(new B.n(g,new A.aHB(a6),B.z(g).i("n<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.d(a4,w==null?$.Au().h(0,s).a:w)}}if(t===0||!F.a1Y.j(0,C.b.gE(a4)))for(a4=a1.guE(),w=J.a_(a4.a),a4=new B.cm(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
q=v.b
q=B.C(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1)
q=C.c.W(B.C(q,p," "))
if(t.b.test(q))return new B.d(v,a2)}return F.r2}}
A.aHK.prototype={
Qi(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.a_(e),t=B.z(w),s=t.i("n<1>"),t=t.i("em<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.b.B(d,new A.aHP(r)))continue
if(this.aDF(Math.abs(r.a)))continue
q=o.a===1?o.gT(0):B.a3(new B.em(new B.n(w,new A.aHQ(r),s),new A.aHR(),t))
if(q!=null){p=E.x1(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aDF(d){var w=!1
if(C.e.S(d,100)===0)if(!C.b.B(this.b,new A.aHM(d))){w=B.b("(?<!\\d)"+C.e.a7(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.aro.prototype={
gr7(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.al(B.M(w),B.V(w),B.ac(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gjz(){var w=B.x(this.b,x.a)
C.b.C(w,this.f)
return w},
b_p(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c70(j),h=new A.c6Z(j),g=new A.c71(),f=new A.c6U(j,new A.c6V(j)),e=j.c,d=$.dLH().q(e)
if(d==null)d=$.dLE().q(e)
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
s=B.x(v.a,e)
C.b.C(s,t)
e=B.x(w,e)
C.b.C(e,t)
return new B.I(s,e,v.c)}d=$.dLs().q(e)
r=B.aD(J.bK(j.b,new A.c6S()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjz(),w,B.H(x.a))}q=new A.c6X()
d=$.dLA().q(e)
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
return i.$1(C.c.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dLC().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dLv().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dLx().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zS(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iX()
e=B.x(v.b,x.a)
C.b.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dLB().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dLu().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gj2().vS("gifts")
e=v.b
w=J.am(e)
if(w.gt(e)>1&&l!=null)for(e=w.gI(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).q(e)
if(d!=null){e=new A.c6Y(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.am(k)
if(e.gt(k)>1&&J.aE(m)>=e.gt(k)&&B.bl(k,0,x.N).aK(0,new A.c6T(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b8c(){var w,v,u,t,s,r,q,p,o,n=this,m=n.b_p()
if(m!=null)return m
w=n.c
v=$.dLF().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zS(w,n.b,t,s).iX()
q=A.zS(w,r.a,"make it "+B.e(u[2]),s).iX()
s=r.b
u=x.a
w=B.x(s,u)
C.b.C(w,q.b)
u=B.bx(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.dn(J.e_Q(s)))}p=$.dLy().q(w)
if(p==null)return null
w=new A.c7N(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zS(n.a,n.b,B.e(u[1])+C.h.ao(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iX()},
b7e(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.x(s.gjz(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.z(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aD(new B.n(m,new A.c7C(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.b.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b84(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dLG().q(n)
if(m==null)return null
w=m.b
v=C.c.R(n,0,w.index)
w=w[1]
w.toString
w=A.cX(w).a
u=B.a3(new B.n(w,new A.c7D(),B.z(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fj(u,D.cs)
s=new A.c7H()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.a_(r);q.k();)w.push(q.gu().aT())
q=o.d
p=A.zS(n,w,v,q).iX()
w=p.b
if(J.aE(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zS(n,r,v,q).iX()},
aQp(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dLD().q(j)
if(i==null||!C.c.j(C.c.R(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.c.A(C.c.A(C.c.F(C.c.a8(j,i.gbm()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c5H()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c5I())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).q(w)
j=B.c([C.c.R(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbm()
j.push(C.c.a8(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.aro(o,s,j[m],n,B.c([],u),B.H(t)).iX()
s=l.a
C.b.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.dn(B.eg(r,t)))},
iX(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b8c(),j=k==null?l.b84():k
if(j==null)j=l.aQp()
if(j!=null)return j
k=l.c
w=C.c.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).q(w)
if(v!=null)if(!J.dh(l.b,new A.c7Q())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.lo(B.C(t,s,""))
w=C.c.R(w,0,u.index)}r=A.cX(C.c.A(C.c.F(B.ap(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c7R(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c7S()))
if(A.ea8(l,r))return new B.I(l.gjz(),l.f,l.r)
A.eab(l,r)
l.aSK(r)
if(!l.aE2(r))l.a8X(r.a)
if(l.w!=null){u=l.f
q=B.aD(u)
if(q==null)q=B.aD(J.bK(l.b,new A.c7T()))
if(q!=null){if(!C.b.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aX(u),s=t.gI(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.b.B(p,new A.c7U(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.k1=k
q.Pr()}if(n!==0){l.b7e()
for(k=t.gI(u);k.k();)k.gu().dy=!1}return new B.I(l.gjz(),p,o)},
aE2(d){var w,v,u,t,s,r,q,p,o,n,m=J.bK(this.b,new A.c4y()),l=B.x(m,m.$ti.i("w.E"))
m=d.a
w=B.z(m).i("n<1>")
v=B.x(new B.n(m,new A.c4z(),w),w.i("w.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gc1()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aT()
s.db=null
t.db=s
s=v[u]
r=B.c([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.oT(n,n))}s=Math.abs(this.fj(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aSK(d){var w,v,u,t,s,r,q,p=this
d.bV(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c5R())
d.bV(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c5S())
d.bV(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c5T())
d.bV(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c5V(d))
A.a2B(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a0){s=u[w+1]
if(s.a===D.al){t=$.j7().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.z(u)
r=s.c
s=s.i("cj<1>")
q=new B.cj(u,0,t,s)
q.eb(u,0,t,r)
q=B.x(q,v)
q.push(D.FW)
s=new B.cj(u,t,null,s)
s.eb(u,t,null,r)
C.b.C(q,s)
d.a=q}}d.bV(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c5W())
if(A.dc(d.a).length===0)d.bV(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c5X())
d.bV(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c5Y(d))
p.aZh(d)
p.aTR(d)
p.a.Hn(d)
p.aUc(d)
p.aKI(d)},
aUc(d){var w,v,u,t=B.H(x.N)
for(w=J.a_(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.M5(v))}for(w=A.uY(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bV(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c6o(this,t,d))},
aZh(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bV(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c6N(this))
d.bV(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c6O())
d.bV(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c6P(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a0)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a0){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a0}}else s=!0}if(s){o=q.a===D.a0?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.al||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.al)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a0){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.j7().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a0||v.j(0,m))&&w[m].a!==D.c_
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a0||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.b.B(C.b.b_(w,r,Math.min(m,u+4)),new A.c6Q())||C.b.B(A.dc(C.b.b_(w,r,m)),new A.c6R())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.al){s=$.j7()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.ebp(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aTR(d){var w,v,u=B.aD(J.bK(this.b,new A.c69()))
if(u!=null&&u.at&&u.y!=null)d.bV(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c6a())
if(!C.c.j(d.gc1(),"categor"))return
d.bV(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c6b())
w=new A.c6i()
v=new A.c67(d,new A.c65(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bV(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c6c(w))
d.bV(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c6d())
d.bV(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c6e())},
aKI(d){d.bV(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c5z())
d.bV(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c5A())
d.bV(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c5B())
d.bV(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c5C())},
a8X(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aK([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aX(w),u=v.gI(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.M5(t))}for(u=a9.$ti,t=u.i("ie<1>"),u=u.c,s=B.z(b0),r=s.c,s=s.i("cj<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fv)a8.D(0,q)
if(o===D.c_&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.b.b_(b0,a8.ek(0,I.jQ),q)
k=A.uY(l)
if(!(C.b.B(k,new A.c4Q(a9))&&C.b.aK(l,new A.c4R())&&C.b.aK(k,new A.c4S(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.al)if(o===D.a0){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.cj(b0,q,a7,s)
n.eb(b0,q,a7,r)
n=n.fB(0,9)
j=new B.au(n,new A.c52(),n.$ti.i("au<aN.E,i>")).aa(0," ")+" "
n=$.dLz()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fv){h=!1
if(i===D.a0)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.ie(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f4(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.al){o=$.j7().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.b.h1(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.b.b_(b0,n,d<o?f[d]:b0.length)
o=B.a3(a0)
a1=(o==null?a7:o.a)===D.fv?C.b.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.fv)o.push(p)}a3=a6.aXN(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.b.aK(a3,new A.c53())&&!C.b.B(o,new A.c54())){a4=a6.aaW(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
a5=new A.zx(a6,n,o,a1,!0).iX()}if(a5!=null){o=B.x(a4,s)
C.b.C(o,a5.b)
C.b.C(t,o)
e=B.c([],a9)
continue}}if(A.dc(a3).length===0){n=B.x(w,s)
C.b.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
a5=new A.zx(a6,n,o,a1,a6.y).iX()}if(a5!=null){C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb5(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uY(o).length!==0||C.b.B(o,new A.c55())){n=B.z(a3).i("n<1>")
m=B.x(C.b.b_(e,0,e.length-a3.length),u)
C.b.C(m,B.Jb(new B.n(a3,new A.c56(),n),1,n.i("w.E")))
C.b.C(m,new B.n(a3,new A.c57(o),n))
C.b.C(m,o)
e=m}else{n=B.x(e,u)
C.b.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.aaW(e)
n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
if(n.length!==0){a5=new A.zx(a6,n,o,a1,a6.y).iX()
if(a5!=null){C.b.C(t,a4)
C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb5(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.FW)
C.b.C(n,o)
e=n}C.b.C(t,a6.aaX(e,!0))
C.b.cM(t,new A.c58())},
aXN(d){var w,v,u,t=C.b.hS(d,new A.c6z())
if(t<0){w=A.uY(d)
return!new B.n(w,new A.c6A(),B.z(w).i("n<1>")).gI(0).k()&&!C.b.B(d,new A.c6B())?D.cs:d}v=C.b.jQ(d,new A.c6C(),t)
if(v<0)return D.cs
u=C.b.dH(d,v)
return A.uY(u).length===0?D.cs:u},
aaX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.dZ&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.z(d).i("n<1>")
r=B.x(new B.n(d,new A.c4C(w),v),v.i("w.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a0)v.push(q)
if(v.length===0)for(v=C.b.gI(r),p=new B.cm(v,new A.c4D()),o=g.b,n=J.am(o);p.k();){m=v.gu()
if(n.ga3(o)||e)w.push(m)}else{l=g.b1k(r,v)
g.x=null
p=B.z(r).i("mk<1>")
k=B.a3(new B.n(new B.mk(r,new A.c4E(),p),new A.c4G(),p.i("n<w.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aJH(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.qj(C.b.dH(r,C.b.gG(v))).gc1()
v=p.b.test(v)}else v=!1
if(v)s.push(C.b.gG(s).aT())
g.b2g(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.b.B(o.gj2().a,new A.c4H(h)))continue
s.push(E.bbX(A.d0c(h),p))}return s},
aaW(d){return this.aaX(d,!1)},
b2g(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qj(d).gc1()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.z(d).i("n<1>")
u=B.aD(new B.n(d,new A.c7e(),v))
t=B.aD(new B.n(d,new A.c7f(),v))
s=t==null?null:t.z
v=B.aD(new B.n(d,new A.c7g(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.a_i(r,0)}if(q){l=u.w
m.d=l===0?o:B.al(B.M(o),B.V(o),B.ac(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b1k(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c75()
v=new A.c72(new A.c73(A.dc(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.b.b_(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.b.b_(a1,0,a2[0]),C.b.b_(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.b.dH(i,f),C.b.b_(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.b.dH(C.b.gG(s),f),C.b.dH(a1,C.b.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.b.b_(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
Up(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.GC(A.dc(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c4O(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fj(d,e){return this.Up(d,e,null)},
aJH(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qj(a9).gc1(),a7=B.b(" ?[.,]",!0,!1),a8=B.C(a6,a7,"")
a7=B.z(a9)
w=a7.i("n<1>")
v=B.x(new B.n(a9,new A.c5h(),w),w.i("w.E"))
u=B.a3(new B.n(a9,new A.c5i(),w))
a7=a7.i("em<1,f9>")
t=new B.em(new B.n(a9,new A.c5j(),w),new A.c5o(),a7)
s=B.a3(new B.n(t,new A.c5p(),a7.i("n<w.E>")))
if(s==null)s=B.a3(t)
r=B.a3(new B.n(a9,new A.c5q(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.a_i(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.c.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.aJo(a9,b0,a8)
if(m!=null){a7=new E.aO(a4.Up(b0,D.cs,300),a5,"",q,a4.Vn(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pn(v)
k=l.a
j=l.b
i=l.c
h=A.dc(v)
g=A.GC(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aR7(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a3(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.br){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.Up(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gj2().vS("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).q(a8)
if(d!=null){o=o.a
a0=B.a3(new B.n(o,new A.c5r(d),B.z(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aO(o,a1,j,q,a4.Vn(a9),a5,a5,a5,!1,!1,a4.aXL(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.b.B(a9,new A.c5s()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1)
a3=C.c.W(a8)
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
a2.c=b1.c}if(r!=null)a4.Zx(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
a_i(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.al(B.M(w),B.V(w),B.ac(w)-e,12,0,0,0)}return w},
Vn(d){var w=B.z(d)
w=new B.em(new B.n(d,new A.c7k(),w.i("n<1>")),new A.c7l(),w.i("em<1,i>")).aa(0," ")
return B.C(w,"_"," ")},
Zx(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gj2().ny(w)
if(v!=null)d.fD(v.a)
else{d.b=null
d.y=A.d0c(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aR7(d,e){var w,v,u,t=$.dZD()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a3(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dZA()
v=B.b("\\$?(\\d+)",!0,!1)
v=B.C(d,v,"1")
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
w=A.Mn(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dp(this.b)&&this.f.length===0},
aXL(d,e,f){var w=B.aD(new B.n(d,new A.c6x(),B.z(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
aJo(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga2p().a
v=a3.gba3()
r=v==null?d:v.a
v=new A.c7y(a6,w,new A.c7x(a6))
t=new A.c7A(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.z(a4).i("n<1>")
v=B.x(new B.n(a4,new A.c7m(),v),v.i("w.E"))
o=A.GC(A.dc(v),a4)
n=!1
if(o!=null)if(!D.eIJ.j(0,B.a3(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dLw()
l=!0
if(!v.b.test(a6)){v=$.d61()
if(!v.b.test(a6)){v=$.d60()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.b.iS(w,new A.c7n(q)).a)
if(a2.a!=null)return new B.d(C.b.iS(w,new A.c7o(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dLI()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a3(new B.n(w,new A.c7p(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.d60().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a3(new B.n(w,new A.c7q(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.d61()
if(h.b.test(a6)&&w.length!==0){i=C.b.gE(w).a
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
if(C.b.gE(w).d)if(l){a3=B.b("\\b(?:move|transfer|took|take|pull)",!0,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.d(q,s)
return d}w=$.dLt()
if(w.b.test(a6)&&A.uY(a4).length<3){i=a3.gSK()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.ky.prototype={}
A.zx.prototype={
gvV(){var w,v,u=this,t=u.f
if(t===$){w=J.bK(u.b,new A.bGj())
v=B.x(w,w.$ti.i("w.E"))
u.f!==$&&B.aC()
u.f=v
t=v}return t},
rQ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvV()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.b.cl(t,new A.bFH())
A:{if("first"===u){t=C.b.gE(e)
break A}if("second"===u){t=B.qs(e,1)
break A}if("third"===u){t=B.qs(e,2)
break A}if("fourth"===u){t=B.qs(e,3)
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
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.z(e).c
q=u==="first"?B.bb(e,0,B.d5(2,"count",x.S),t).dA(0):B.bb(e,e.length-2,f,t).dA(0)}return new B.d(q,C.c.W(C.c.de(d,v.index,w.gbm()," ref")))}}v=$.ayh()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aD(new B.n(e,new A.bFI(B.ar(t,f)),B.z(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.W(C.c.de(d,v.index,p.gbm()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aD(new B.n(e,new A.bFJ(),B.z(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.z(e).i("d0<1>"),e=new B.d0(e,v),e=new B.b1(e,e.gt(0),v.i("b1<aN.E>")),t=this.a.a.a,s=B.z(t).i("n<1>"),v=v.i("aN.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.M5(r)
k=B.x(l,B.G(l).c)
C.b.cl(k,new A.bFK())
j=B.a3(new B.n(t,new A.bFL(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f4(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aQ(C.c.bt(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.biW(" ref ",3)
o=B.fE(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.b.cl(n,new A.bFM())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.c.W(B.C(m,v," ")))},
pd(d){var w,v,u,t
for(w=J.aX(d),v=w.gI(d);v.k();){u=v.gu()
t=u.aT()
t.db=null
u.db=t}for(v=J.a_(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.qj(u).gc1():null}},
iX(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.b.B(b8,new A.bFY()))return b6
w=new A.qj(b8).gc1()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.C(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.c.F(C.c.F(C.c.W(B.C(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvV()
v=B.z(w).i("n<1>")
t=B.aD(new B.n(w,new A.bFZ(),v))
if(t==null)t=B.aD(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bK(b5.b,new A.bG_())
r=B.x(b8,b8.$ti.i("w.E"))
b8=r.length
if(b8===0)return C.c.ad(u,"undo")&&t!=null?b5.uF(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.aaY(p,w)}return new A.ky(B.eg(r,B.z(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.j7().j(0,n)){s=$.ayh()
s=!s.b.test(u)&&b5.DW(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.pd(B.c([t],x.R))
w=B.z(b8).i("n<1>")
k=B.x(new B.n(b8,new A.bGa(),w),w.i("w.E"))
b8=B.bb(k,k.length-l,b6,B.z(k).c)
j=new A.bz(D.dZ,new B.au(b8,new A.bGb(),b8.$ti.i("au<aN.E,i>")).aa(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.d0c(j)
t.Q=!1}else b5.a.Zx(t,j)
return new A.ky(B.aK([t],x.a),C.j)}}i=b5.Z8(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.pd(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.ky(B.aK([t],x.a),C.j)}s=$.dF9()
g=s.q(u)
f=b5.rQ(u)
e=B.aD(new B.n(w,new A.bGc(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.b.B(b8,new A.bGd())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.z(m).i("n<1>")
a0=B.x(new B.n(m,new A.bGe(e),d),d.i("w.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.pd(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.ky(B.eg(a0,B.z(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rQ(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.n(w,new A.bGf(a7),v),v.i("w.E"))
w=$.ayh()
if(w.b.test(u))return b5.uF(a0)
return b5.a8y(a0,C.c.W(C.c.F(C.c.R(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.n(w,new A.bGg(f),v),v.i("w.E"))
return b5.uF(b8)}v=$.ayh()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uF(w)
if(d)return b5.uF(f.a)
return b5.DW(C.c.F(u,v,b7)).length===0?b5.uF(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.uF(w)
if(g!=null&&m)return b5.a8y(w,C.c.W(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aX(w)
b0=B.aD(v.aW(w,new A.bGh()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.aaY(b0,b8)
b8=B.aK([b0],x.a)
b8.C(0,b5.uF(a0).a)
return new A.ky(b8,C.j)}b1=C.c.ad(a9,"ref")||C.c.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bG0(),B.z(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.C(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.c.W(B.C(b8,s,b7))
b4=b5.aFd(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.DW(B.C(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gI(w);b8.k();)b8.gu().dy=!1
C.b.gG(a0).dy=!0
return new A.ky(B.H(x.a),C.j)}return b6}return b5.aFc(B.c([t],x.R),u,!1)},
aaY(d,e){d.a=e.a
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
uF(d){var w,v,u
this.pd(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.ky(B.eg(d,B.z(d).c),C.j)},
DW(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oT(t,t))}r=A.uY(r)
w=B.z(r).i("n<1>")
r=B.x(new B.n(r,new A.bFG(),w),w.i("w.E"))
return r},
Ur(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.z(t).i("n<1>")
r=s.i("w.E")
q=B.x(new B.n(t,new A.bFk(),s),r)
p=B.aD(new B.n(t,new A.bFl(),s))
o=B.x(new B.n(t,new A.bFm(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a3(o)
n=r==null?e1:r.z}m=C.b.gG(e3).z!=null&&!C.b.B(t,new A.bFw())?A.ek1(e4,e0.a.gr7()):e1
l=B.aD(new B.n(t,new A.bFx(),s))
k=B.a3(new B.n(t,new A.bFy(),s))
s=m==null
r=s?e4:C.c.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1),e2)
r=B.C(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1)
i=B.C(r,j,e2)
h=C.b.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1).q(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.b.B(e3,new A.bFz())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dLH.h(0,f)
if(r==null)r=B.aZ(f==null?"":f,e1)
if(r==null){r=B.a3(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.pd(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a5(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.ky(B.eg(e3,B.z(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.DW(i).length===0){a1=C.b.gG(e3).aT()
a1.db=null
if(p!=null)a1.oY(p.w,e0.a.d)
return new A.ky(B.H(x.a),B.c([a1],x.R))}a2=e0.DW(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.b.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.b.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.pd(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fj(q[a6],e0.mn(t)))
t.a=t.a<0?-s:s}return new A.ky(B.eg(e3,B.z(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fj(e,e0.mn(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.ky(B.H(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.b.gT(a2).c.length>3)if(e4===C.b.gT(a2).c)if(q.length===0)if(A.dc(a2).length===0)if(e0.a.a.gj2().ny(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.pd(B.c([h],x.R))
h.c=A.lo(C.b.gT(a2).b)
h.as=h.y=h.b=null
return new A.ky(B.aK([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.al)b1.push(b5)}b6=A.dc(b1)
b1=e0.a.a
b4=b1.gj2()
b7=B.z(a2).i("au<1,i>")
b8=b4.ny(new B.au(a2,new A.bFA(),b7).aa(0,e2))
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
if(b5.a===D.al){b0=$.cWm()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pn(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.b.B(b6,new A.bFB()))b2=b8
else if(b6.length!==0||b4.Hd(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.pd(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.au(a2,new A.bFC(),b7).aa(0,e2)
return new A.ky(B.eg(e3,B.z(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.A6(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.pd(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f9(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.QH(B.al(2024,1,c7,0,0,0,0),d2.gr7())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.f1(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.al(B.M(d3),B.V(d3),B.ac(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.QH(d7,d2.gr7())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.a_i(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.Zx(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dc(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.ky(B.eg(e3,B.z(e3).c),C.j)},
a8y(d,e,f,g){return this.Ur(d,e,f,g,!1)},
aFd(d,e,f,g){return this.Ur(d,e,f,!1,g)},
aFc(d,e,f){return this.Ur(d,e,f,!1,!1)},
mn(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.br)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oT(u,u))}return t},
Z8(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.z(w).i("n<1>")
u=B.a3(new B.n(w,new A.bFU(),v))
if(u==null||new B.n(w,new A.bFV(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.al)v.push(r)}w=this.a
q=w.fj(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.go=q
return new A.ky(B.aK([e],x.a),C.j)}p=w.a.pn(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.pd(B.c([e],m))
e.br(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aO(l,t,n,e.d,w.Vn(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.ky(B.aK([e],x.a),B.c([k],m))}}
A.GI.prototype={
gj2(){var w=this.ch
return w===$?this.ch=new A.aHu(this.a):w},
aU(d,e,f){return A.zS(this,d,e,f==null?new B.a0(Date.now(),0,!1):f).iX()},
FM(d,e){return this.aU(d,e,null)},
BZ(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aT())
w=this.FM(w,e).c
return w.gaG(w)},
eY(d){var w=A.cX(d).a
if(C.b.B(w,new A.aIJ())||new B.n(w,new A.aIK(),B.z(w).i("n<1>")).gt(0)>=9)return!1
return A.dc(w).length!==0||this.jS(d).a!=null},
cZ(d){return this.jS(d).a},
jS(d){var w=this.pn(A.cX(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
vq(d,e){var w=this.gj2().ny(d)
w=w==null?null:w.a
return w==null?this.jS(d+" "+e).a:w},
qY(d){var w,v=A.cX(d)
this.Hn(v)
w=v.a
w=B.a3(new B.n(w,new A.aIQ(),B.z(w).i("n<1>")))
return w==null?null:w.z.a},
gY2(){var w,v=this,u=v.CW
if(u===$){w=new A.aID(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga2p(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.z(u).i("n<1>")
v=B.a3(new B.n(u,new A.aIL(),w))
w=v==null?B.a3(new B.n(u,new A.aIM(),w)):v
u=w==null?C.b.gE(u):w}return u},
gba3(){var w=B.a3(J.bK(this.gY2(),new A.aIF()))
return w==null?null:w.b},
gSK(){var w=B.a3(J.bK(this.gY2(),new A.aIR()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a3(new B.n(w,new A.aIS(),B.z(w).i("n<1>")))}return w},
Hn(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a_(this.gY2());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f4(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.b.B(q,new A.aIO(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bV(r,new A.aIP(v,d))}},
pn(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.z(d),h=new B.em(new B.n(d,new A.aIG(),i.i("n<1>")),new A.aIH(),i.i("em<1,i>")).aa(0," "),g=A.GC(A.dc(d),d),f=A.uY(d),e=A.e2N(f)
i=this.gj2()
w=i.Hd(h)
if(w!=null)return new B.aQ(w,g==null?e:A.cY3(g,w),j)
for(v=f.length,u=this.a,t=B.z(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a3(new B.n(u,new A.aII(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aQ(o,!r||f.length===1?"":A.cY3(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.f)if(B.eq(m," ",0))n=B.eq(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.eq(m,i,0)}else i=!0
l=i?"":g.d
i=B.C(l,"_"," ")
return new B.aQ(o,i.length===0?i:i[0].toUpperCase()+C.c.a8(i,1),j)}}if(s)return new B.aQ(j,e,j)
k=i.a1k(g)
o=k.a
return new B.aQ(o,A.cY3(g,o),k.b)}}
A.c8x.prototype={
dt(d,e){var w,v,u=this,t=$.dfq.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.dfq.p(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.de(u.b,w.b.index,w.gbm()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.C(t,v," ");++u.ch
return!0},
aJp(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dt("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8z(e))
if(e.c==null)e.dt("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c8A(e))
e.dt("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c8B(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8M(e))
e.dt("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c8X(e))
e.dt("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c97(e))
e.dt("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c9i(e))
e.dt("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c9r(e))
e.dt("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c9s(e))
e.dt("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c9t(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c9u(e))
e.dt("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c8C())
if(!e.dt("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c8D(e)))if(!e.dt("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c8E(e)))e.dt("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c8F(e))
e.dt("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8G(e))
e.dt("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c8H(e))
if(e.f==null)e.dt("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8I(e))
if(e.f!=null)if(!(e.dt("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c8J(e))||e.dt("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c8K(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8L(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c8N(e))
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c8O(e))
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c8P(e))
e.dt("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c8Q(e))
e.dt("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c8R(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).q(e.b)
if(u!=null){e.dt("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c8S(e,u))
if(e.ax)e.dt("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c8T())}e.dt("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8U(e))
e.dt("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c8V(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dt("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c8W(e))
for(t=0;t<3;++t)if(!e.dt("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c8Y(e)))break
e.dt("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c8Z())
e.dt("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c9_())
e.dt("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c90())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dt("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c91(e)))e.dt(a0,new A.c92())
e.dt("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c93(e))
if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c94(e)))if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c95(e)))if(!e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c96(e)))e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c98(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dt("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c99(e))
if(e.d==null)e.dt("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c9a(e))
e.dt(a1,new A.c9b(e))
e.dt("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c9c(e))
e.dt("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c9d(e))
e.dt("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c9e(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dt(w[s],new A.c9f(e)))break
e.dt("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c9g(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dt("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c9h(e))
if(e.Q){e.dt("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c9j(e))
if(!e.dt("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c9k(e)))if(!e.dt("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c9l(e)))if(!e.dt(a1,new A.c9m(e)))if(!e.dt("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c9n(e)))e.dt("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c9o(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dLU()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dt("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c9p())
w=B.b(a2,!1,!1).b7(0,e.b)
r=B.x(w,B.G(w).i("w.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.C(w,v," ")
v=$.dLN()
w=B.C(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.C(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.c.W(B.C(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dc(A.cX(q).a)
if(p.length===0||new B.n(p,new A.c9q(),B.z(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.c([],x.s)
for(v=[C.c.R(e.b,0,C.b.gT(r).b.index),C.c.a8(e.b,C.b.gT(r).gbm())],n=v.length,s=0;s<n;++s){m=B.a3(A.dc(A.cX(v[s]).a))
m=m==null?d:B.a3(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c9v(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.b.gT(r).b[0]
n.toString
if(v.b.test(n)){v=C.b.gT(r).b[0]
v.toString
v=C.h.S(A.bt(C.c.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.b.gT(r).b[0]
v.toString
v=A.bt(C.c.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.b.gT(r).b[0]
v.toString
v=w.$1(A.bt(C.c.F(v,B.b(a3,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).b7(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.ao(h,2)}}
A.P8.prototype={
b05(d,e,f,g){var w,v,u,t,s,r=null,q=B.aD(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dmd().q(f)
p=!0
if(w!=null)if(A.d9F(q.c)){p=w.b[2]
p.toString
p=A.d9F(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aU(e,v,g)
v=u.a
t=B.aD(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.LJ(d,v,p,g)
p=B.bx(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b5Z(d,e,f){var w,v,u,t,s,r,q=this
if(q.d8.length===0){w=$.lg()
v=q.b8
w=w.b.test(v)||J.aE(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.cX(q.b8).a
t=A.cX(f).a
w=!0
if(C.b.B(A.dc(u),new A.aJR()))if(C.b.B(A.dc(t),new A.aJS())){w=B.x(u,x.F)
C.b.C(w,t)
w=C.b.B(A.dc(w),new A.aJT(u))}if(w)return!1
s=d.eY(q.b8)?d.cZ(q.b8):null
r=J.uw(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eR(){var w=this,v=A.a7V()
v.Kg(w)
v.dC=w.dC
v.kK=w.kK
v.jd=w.jd
v.nk=w.nk
v.os=w.os
v.mD=w.mD
return v},
Kg(d){var w,v,u,t,s=this
s.bw=d.bw
s.ej=d.ej
s.Pe=d.Pe
s.i2=d.i2
s.dX=d.dX
s.eh=d.eh
s.lp=d.lp
s.kk=d.kk
w=B.x(d.hC,x.S)
s.hC=w
s.nl=d.nl
s.kL=d.kL
s.nm=d.nm
s.ot=d.ot
s.lq=d.lq
s.ou=d.ou
s.lr=d.lr
s.nn=d.nn
s.lT=d.lT
s.ls=d.ls
s.no=d.no
s.lU=d.lU
s.ig=d.ig
s.jf=d.jf
s.nq=d.nq
s.ei=d.ei
s.bN=d.bN
s.e9=d.e9
s.pu=d.pu
s.lt=d.lt
s.iD=d.iD
s.np=d.np
s.ow=d.ow
s.ov=d.ov
s.jD=d.jD
s.lV=d.lV
s.mE=d.mE
s.bU=d.bU
w=B.c([],x.R)
for(v=d.fY,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aT())
s.fY=w
w=B.x(d.eL,x.N)
s.eL=w
s.fn=d.fn
s.fM=d.fM
s.eM=d.eM
s.cW=d.cW
s.d4=d.d4
s.BG=d.BG
s.BH=d.BH
s.b8=d.b8
s.d8=d.d8
s.e2=d.e2
s.ie=d.ie
s.h8=d.h8
s.je=d.je},
ak8(d){var w,v,u,t=this
if(t.mD==null||t.nk.length===0||t.dC.length===0)return!1
w=t.nk+" "+t.dC
if(w.length+d.length>160)return!1
if(A.c_r(w,d))return!0
v=$.lg()
u=t.nk
v=v.b
if(v.test(u)){u=t.dC
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.d05(w,d,t.os.length===0)},
dF(d,e,f,g){var w,v,u,t,s=this.aU1(d,e,f,g),r=C.c.W(this.Pe+" "+f),q=B.c([],x.R)
for(w=J.a_(s.a);w.k();){v=w.gu()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga3(q)}else q=!1
this.Pe=q?r:""
return s},
HA(d,e,f){return this.dF(d,e,f,null)},
aU1(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.dmt().q(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.H(x.a)
for(v=J.a_(a2);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c2(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(a2,C.j,a0)}}s=A.e2C(a3)
a0=x.R
v=B.c([],a0)
for(u=J.aX(a2),t=u.gI(a2);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.c([C.b.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.p)(q),++p){o=q[p]
n=E.x1(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.ej.ac(u)){u=C.bq.h(0,u)
u=C.bW.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(a2,C.j,B.bx(q,x.a))}if(e.ej.length!==0){v=$.axQ()
if(v.b.test(a3))return new B.I(a2,C.j,B.H(x.a))
l=A.eay(e.ej,a3)
e.ej=""
if(l!=null){v=$.lg()
if(!v.b.test(l)){e.ej=l
return new B.I(a2,C.j,B.H(x.a))}a3=l}}if(A.eaz(a3,B.aD(a2))){e.ej=a3
return new B.I(a2,C.j,B.H(x.a))}k=A.e2D(a3)
a0=B.c([],a0)
for(v=u.gI(a2);v.k();)a0.push(v.gu().aT())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dFN().q(j)
t=!1
if(u.gaG(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.c.j(r," ")&&$.Fn().ac(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaG(a2)){u=$.dFM()
u=u.b.test(j)}else u=!1
if(u)return new B.I(a2,C.j,B.H(x.a))
h=B.aD(a2)
$.d_Z=A.deR(h)
$.deT=h!=null&&h.e&&h.a>0
g=A.eaA(j)
if(g!=null&&e.aVD(a1,a2,j,g,a4))j="make it "+g
f=e.aia(a1,a2,j,a4)
if(f==null)f=e.DX(a1,a2,j,a4)
if(!v)k.Qi(a0,f.a)
A.e2B(a0,f)
return f},
aVD(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aD(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.nl){l=$.lg()
w=n.dC
if(!l.b.test(w)){l=n.dC
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.deV(l))}else l=!1}if(l)return!1
v=A.bt(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aX(e)
t=l.cb(e,0,new A.aJt(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eR()
w=B.c([],x.R)
for(r=l.gI(e);r.k();)w.push(r.gu().aT())
q=s.aia(d,w,f,h)
if(q==null)q=s.DX(d,w,f,h)
r=q.b
p=J.am(r)
if(p.ga3(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gT(0)===C.b.gG(w)&&Math.abs(r.gT(0).a)===C.h.a5(v)&&r.gT(0).c!==m.c&&J.aE(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aK(0,new A.aJu(w))&&J.aE(q.a)===l.gt(e)+1},
aia(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.GI){w=J.am(e)
if(!w.ga3(e))if(w.gG(e).e)if(!i.nl)if(i.hC.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.b.B($.d5M(),new A.aJw(f))){w=$.d5H()
if(!w.b.test(f)){w=$.d5J()
if(!w.b.test(f)){w=$.d5P()
if(!w.b.test(f)){w=$.d5N()
if(!w.b.test(f)){w=$.dmi()
if(!w.b.test(f)){w=$.d36()
w=!w.b.test(f)}else w=!1
if(!w){w=$.lg()
v=i.dC
w=w.b
u=!1
if(!w.test(v)){v=$.dma()
t=i.dC
if(!v.b.test(t)){v=$.dmb()
u=i.dC
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.d05(i.dC,f,i.kK.length===0))if(!i.ak8(f)){if(!w.test(f)){w=$.cVA()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dmk()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.Em(f),$.dlV(),""),$.dlY(),""),$.dmv(),""),$.cVz(),"bill "),$.dm1(),""),$.dmu()," "),$.dm2(),""),$.dm_(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eR()
w=x.R
v=B.c([],w)
for(u=J.aX(e),t=u.gI(e);t.k();)v.push(t.gu().aT())
s=g.DX(d,v,f,a0)
r=u.aK(e,new A.aJx(s))
q=C.c.W(A.Em(f))!==C.c.W(f)
p=J.aE(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a7V()
n=o.DX(d,C.j,C.c.F(f,$.d34(),""),a0).a
g=J.am(n)
if(g.gt(n)!==1)return h
m=g.gT(n)
l=B.eg(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.d36()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.lg()
g=!g.b.test(f)||A.dc(A.cX(f).a).length===0}if(g)return h
if(m.a>0){g=$.dmw()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.d3b()
if(v.b.test(g)){g=$.cVz()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dc(A.cX(f).a).length===0){g=$.cVz()
if(!g.b.test(f)){g=$.dlM()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aJy(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.Kg(o)
i.dC=f
i.jd=null
g=B.x(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aP)},
DX(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.dC
v=d.jd
u=v!=null
t=!1
if(u)if(A.d05(w,a4,d.kK.length===0)){if(d.mD!=null){s=d.nk
s=s.length!==0&&A.c_r(s+" "+w,a4)&&!A.c_r(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.ak8(a4)
else u=!1
if(u){r=d.kK
if(!t){w=d.nk+" "+w
u=d.mD
u.toString
r=d.os
v=u}d.mD=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aT())
d.Kg(v)
d.jd=null
o=d.DX(a2,s,w+" "+A.df6(a3,a1.a),a5)
s=B.c([],u)
for(q=J.a_(o.a),n=J.am(a3);q.k();){m=q.gu()
l=B.a3(n.aW(a3,new A.aJ7(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aP)}d.mD=d.jd
d.nk=w
d.os=d.kK
u=A.a7V()
u.Kg(d)
d.jd=u
d.ie=w
d.dC=a4
u=x.R
s=B.c([],u)
for(q=J.aX(a3),n=q.gI(a3);n.k();)s.push(n.gu().aT())
d.kK=s
if(q.gaG(a3)){s=$.dKL()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.b.B($.d5M(),new A.aJ8(a1)))s=q.gaG(a3)&&A.eaP(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dmn()
if(s.b.test(w)){s=$.dlZ()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.c.A(a1.a,$.d3c(),new A.aJ9())
s=!1
if(q.gaG(a3)){n=$.d5K()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dm7()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.c.A(C.c.A(C.c.F(C.c.F(C.c.F(a1.a,$.dKQ(),""),$.dKB(),""),$.dLc(),"two times "),$.dL4(),new A.aJa()),$.dJK(),new A.aJb())
a1.a=a4
s=$.d5N().q(a4)
j=s==null?a0:s.b[1]
s=B.aD(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bt(j)*200>i&&A.bt(j)*100<i)a1.a="make it "+j
a4=A.df6(a3,A.Em(a1.a))
a1.a=a4
h=C.c.F(a4,$.d5W(),"")
if(h.length===0&&q.gaG(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.lg()
if(s.b.test(h))a1.a=h
if(q.ga3(a3)){s=$.dFR().q(a1.a)
s=s==null?a0:s.b[1]
d.h8=s==null?d.h8:s}else{s=$.dGv()
n=a1.a
if(s.b.test(n))d.h8=""}s=a1.a
g=$.dHL().q(s)
k=B.aD(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.df3(n)
s=s[2]
s.toString
s=C.h.a5((n-A.bt(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.je
o=A.eb0(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gI(a3);s.k();)u.push(s.gu().aT())
o=d.MK(a2,a3,d.bR,a5)
A.eb1(d,a2,u,o,d.bR)}if(d.je===f)d.je=0
if(d.h8.length!==0&&J.dg(o.b)){u=B.a3(a2.aU(C.j,"lunch 1 on "+d.h8,a5).b)
e=u==null?a0:u.d
for(u=J.a_(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
MK(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.am(b9),b6=b5.gt(b9),b7=b4.lp
b4.lp=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.kk
if(w!=null)w=w>=b6||C.b.B(b4.hC,new A.aJA(b6,b9))
else w=!1
if(w){b4.kk=null
b4.hC=B.c([],x.t)
b4.nl=!1}v=new A.aJN(b4,b9)
if(b6>1){w=$.dme()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aU(b9,"put them together",c1)
b4.b8=""
return u}t=$.dlW().q(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.br(b5-C.h.a5(b5/w))
b4.lp=b7
return v.$1(B.aK([s],x.a))}r=$.dlN().q(c0)
q=!1
if(r!=null){p=$.cVB()
o=b4.bU
if(!p.b.test(o)){p=r.b[2]
if(!C.c.ad(p.toLowerCase(),"and")){q=p
q.toString
q=!C.b.B(A.dc(A.cX(q).a),new A.aJB())&&b5.B(b9,new A.aJC())}}}if(q){b5=r.b
n=b4.MK(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.kk!=null){m=b4.MK(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bx(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cVC()
if(w.b.test(c0)){s.br(k)
s.go=0
return v.$1(B.aK([s],x.a))}i=$.d3a().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aJO()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.br(k)
s.go=0
p=h.gbm()
q=q[1]
q.toString
e=C.c.de(j,w.index,p,q)
for(w=b5.gI(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aU(b9,e,c1)
for(w=b5.gI(b9);w.k();)w.gu().dy=!1
if(J.dp(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.lp=new B.aQ(l,k,e)
return v.$1(B.aK([s],x.a))}}}}f=b4.kk
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.hC.length!==0){q=$.cVC()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.b.nF(b4.hC))
s.br(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aT()
t.e=!1
return v.$1(B.aK([s,t],x.a))}d=$.dml().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jS(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aT()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.lo(b5)
if(w)s.fD(a1)
else s.b=null
return v.$1(B.aK([s],x.a))}a3=$.dm8().q(c0)
if(a3!=null){q=b4.hC
a4=B.a3(new B.au(q,new A.aJF(b9),B.z(q).i("au<1,aO>")).mY(0,new A.aJG(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aT()
a4.e=!1
return v.$1(B.aK([a4],x.a))}}q=$.d38()
if(q.b.test(c0)&&b4.hC.length!==0){q=A.cX(c0).a
p=B.z(q).i("n<1>")
a5=B.x(new B.n(q,new A.aJH(),p),p.i("w.E"))
if(a5.length!==1)a6=0
else{q=b4.hC
if(C.b.gT(a5).f)p=C.b.gT(a5).d
else{p=C.b.gT(a5).e
p=(p==null?0:p)*100}a6=C.b.cb(q,p,new A.aJI(b9),x.S)}if(a6>0){s.db=null
s.db=s.aT()
s.br(a6)
return v.$1(B.aK([s],x.a))}}q=$.cVB()
if(q.b.test(c0)){q=$.lg()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gI(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hS(b9,new A.aJJ())
if(a7>=0){q=$.dmo()
q=q.b.test(c0)}else q=!1
if(q){b4.kk=a7
b4.hC=B.c([],x.t)
b4.nl=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gI(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aPH(b8,b9,c0,c1)
a8=new A.aJz(u)
b5=B.c([],q)
o=u.a
a9=J.am(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.am(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.b.B(A.cX(c0).a,new A.aJK())
if(b4.nl&&w){b2=!1
if(b0.length===1)if(C.b.gT(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.b.gT(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.b.gT(b0))<a8.$1(f)&&!C.b.B(A.dc(A.cX(c0).a),new A.aJL())}if(b2){a9.h(o,f).br(a8.$1(f)-a8.$1(C.b.gT(b0)))
C.b.D(b4.hC,C.b.gT(b0))
b5=B.bx(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.nl=!1}if(w&&b0.length===0&&b5.length===1){l=C.b.gT(b5)
if(C.b.j(b4.hC,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).br(a6)
b5=B.bx(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.d38()
w=w.b.test(c0)}else w=!1
if(w){a6=C.b.cb(b4.hC,a8.$1(l),new A.aJM(a8),x.S)
if(a6>0)a9.h(o,l).br(a6)
return u}}w=$.cVB()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.b.gT(b5)]-a8.$1(C.b.gT(b5))===C.b.cb(b0,0,new A.aJD(a8),x.S)){if(b4.kk!==C.b.gT(b5))b4.hC=B.c([],q)
b4.kk=C.b.gT(b5)
w=B.x(b4.hC,x.S)
C.b.C(w,b0)
b4.hC=w}else if(b5.length===0&&b0.length>1){b4.kk=C.b.gE(b0)
w=x.S
q=b4.hC=B.bb(b0,1,null,w).dA(0)
a6=B.bb(q,1,null,B.z(q).c).cb(0,a8.$1(C.b.gE(b0)),new A.aJE(a8),w)
w=$.dmc()
if(w.b.test(c0)&&a6>0)a9.h(o,C.b.gE(b0)).br(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.b.gT(b5)).e){q=$.dlO()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.lp=new B.aQ(C.b.gT(b5),p[C.b.gT(b5)],c0)
return u},
aPH(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d35()
if(!a0.b.test(a3)){a0=!1
if(J.dg(a2)){w=$.lg()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.dlQ()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aX(a2),u=v.gI(a2);u.k();)w.push(u.gu().aT())
if(d.bU.length!==0&&v.gaG(a2)&&d.e2.length!==v.gt(a2)&&d.fY.length===v.gt(a2)&&B.bl(a2,0,x.a).aK(0,new A.aIV(d))){d.b8=d.bU
d.e2=d.d8=w}t=$.dmg().q(a3)
if(t!=null&&C.c.W(d.bU).toLowerCase()===t.b[2].toLowerCase()&&d.fY.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bl(a2,0,x.a),w=J.a_(a0.a),a0=a0.b,v=new B.bP(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a6(B.aW())
u.b.d=d.fY[u.a].d}d.b8=d.bU=""
a0=t.b
return d.LJ(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dmj()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bU
u=u.b.test(s)}else u=!1
if(u){r=d.bU+" "+a3
w=B.c([],a0)
for(u=d.fY,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aT())
p=a1.aU(w,r,a4)
w=B.c([],a0)
for(u=J.a_(p.a);u.k();){s=u.gu()
o=B.a3(v.aW(a2,new A.aIW(s)))
w.push(o==null?s:o)}d.bU=r
d.b8=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bU=a3
d.fY=w
m=d.b8.length!==0&&d.e2.length===v.gt(a2)&&B.bl(a2,0,x.a).aK(0,new A.aIX(d))
l=!0
if(!d.d4)if(!d.BG){if(d.BH==null){u=$.lg()
if(!(u.b.test(a3)&&v.B(a2,new A.aIY())))if(d.i2==null)if(d.eL.length===0)if(d.fn.length===0)if(!d.fM)if(!d.eh)if(!d.dX){u=$.a2W()
s=d.bw
u=u.b.test(s)||C.c.ad(d.bw,"add ")||v.B(a2,new A.aIZ())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.LJ(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b5Z(a1,p,a3))if(!(d.hC.length!==0&&J.dh(p.b,new A.aJ_())))if(d.eL.length===0)if(d.fn.length===0)if(!d.fM)if(!v.B(a2,new A.aJ0())){if(v.gaG(a2)){v=$.a2W()
v=v.b.test(a3)}else v=!1
if(!v){v=d.b8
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
for(u=d.d8,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aT())
k=a1.aU(v,d.b8+" "+a3,a4)
j=A.e2T(d.b8,w)
i=A.d9E(w,p,a3,d.b8,j)
h=A.d9E(d.d8,k,d.b8+" "+a3,"",!1)
v=p.b
u=J.am(v)
if(u.ga3(v)){s=p.c
g=s.gaG(s)&&C.b.B(A.cX(a3).a,new A.aJ1())}else g=!1
if(!j){f=!1
if(!g){s=$.dm4()
s=s.b.test(a3)}else s=!1
if(!s){s=$.lg()
if(!s.b.test(a3))if(u.ga3(v)){v=p.c
if(!v.ga3(v)){v=C.b.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.axP()
v=!v.b.test(a3)&&!C.b.B(w,new A.aJ2(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bw=""
d.b8=d.b8+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aX(u),o=s.gI(u);o.k();)v.push(o.gu().aT())
d.e2=v
v=B.c([],a0)
for(u=s.gI(u),s=x.i;u.k();){o=u.gu()
e=B.a3(new B.n(w,new A.aJ3(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.b.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaG(v)&&J.dp(p.b)}else v=!0
if(v){d.b8=w.length===0?a3:""
d.d8=w}else if(d.b8.length===0||J.dg(p.b)){d.b8=a3
d.d8=w}else{w=p.c
v=!1
if(w.ga3(w))if(A.cDt(a3)||a3.split(" ").length<4){w=$.axQ()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.b8=d.b8+" "+a3}a0=B.c([],a0)
for(w=J.a_(p.a);w.k();)a0.push(w.gu().aT())
d.e2=a0
return p},
LJ(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b05(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.cW
v=$.dmm()
if(v.b.test(d4))v=2
else{v=$.dlU()
v=v.b.test(d4)?1:0}c9.cW=v
if(c9.eL.length!==0){u=A.cX(d4).a
v=x.s
t=B.c([],v)
for(s=$.dmq().b7(0,d4),s=new B.dL(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aJd(),B.z(u).i("n<1>")).gt(0)
o=t.length===c9.eL.length
if((s===1||o)&&C.b.aK(u,new A.aJe())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.aU(l,C.b.dK(c9.eL,0)+" "+j,d5)
l=i.a
C.b.C(m,i.b)}c9.cW=0
return new B.I(l,m,B.H(x.a))}if(!A.e2Q(u))c9.eL=B.c([],v)}h=A.cY4(d2,d4)
if(h.length>1){c9.eL=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.fn
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.fn=o
return new B.I(d3,C.j,B.H(x.a))}c9.fn=""
return d2.aU(d3,o,d5)}v=J.aX(d3)
if(v.B(d3,new A.aJf())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.fn=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aD(v.aW(d3,new A.aJl()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.b.aK(A.dc(A.cX(t).a),new A.aJm())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aU(d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bx(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.fM){c9.fM=!1
return d2.aU(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aJn())){t=$.dm5()
t=t.b.test(d4)}else t=!1
if(t){c9.fM=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aD(v.aW(d3,new A.aJo()))
a0=c9.eM
if(a0!=null&&d!=null){t=$.dm6()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.eM=null
t=$.dlS()
if(t.b.test(d4)){v=a0.a
i=d2.aU(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dm0().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.eM=new B.d(t,d.c)}a2=B.aD(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aJp()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).q(d4).b[0]
t.toString
a3=B.ar(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.br(f+a3)
return new B.I(d3,C.j,B.aK([a2],x.a))}}a4=c9.i2
a5=c9.dX
a6=c9.eh
c9.i2=null
c9.eh=c9.dX=!1
if(v.gaG(d3)){t=$.dmf()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gI(d3);v.k();)t.push(v.gu().e)
i=d2.aU(d3,d4,d5)
c9.i2=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.lg()
if(!s.b.test(d4)){t=$.dlX()
t=!t.b.test(d4)}}if(t){a7=new A.aJc(a4)
t=B.c([],x.R)
for(s=v.gI(d3);s.k();)t.push(s.gu().aT())
s="delete "+d4
i=d2.aU(a7.$1(t),s,d5)
t=i.c
if(t.gaG(t)&&J.dp(i.b))return d2.aU(a7.$1(d3),s,d5)}if(a6){t=$.d39()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaG(d3)){t=$.dmp()
t=t.b.test(d4)}else t=!1
c9.eh=t
if(a5||v.B(d3,new A.aJq())){t=$.q0()
t=t.b.test(d4)}else t=!1
if(t)return d2.aU(d3,"no, "+d4,d5)
a8=c9.BG
c9.BG=!1
a9=c9.BH
c9.BH=null
if(v.B(d3,new A.aJr())){t=$.dm9()
if(t.b.test(d4)){c9.BG=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.dlP()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dmh().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.BH=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aD(v.aW(d3,new A.aJs(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.lg()
t=!t.b.test(d4)}if(t){if(A.P9(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.jS(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aT()
b3.c=A.lo(b6==null?b1:b6)
if(b5!=null)b3.fD(b5)
return new B.I(d3,C.j,B.aK([b3],x.a))}}}if(v.gaG(d3)){t=$.a2W()
t=t.b.test(d4)}else t=!1
if(t){c9.bw=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bw
c9.bw=""
t=b7.length!==0
if(t){s=$.axQ()
s=s.b.test(d4)}else s=!1
if(s){c9.bw=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a2W()
if(s.b.test(b7)){s=$.q0()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aU(C.j,v.gG(d3).c+" "+d4+" "+C.c.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.b.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.d4
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.d4=s.b.test(d4)&&v.gaG(d3)
b9=A.cX(d4)
if(b8){s=$.q0()
s=s.b.test(d4)}else s=!1
if(s)return d2.aU(d3,"no, "+d4,d5)
if(b8&&!C.b.B(b9.a,new A.aJg())&&d2.eY(d4)){c9.dX=!0
return d2.aU(d3,"no, "+d4,d5)}c0=$.dlT().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aU(d3,t,d5)
v=v[2]
v.toString
c9.bw=v
return i}s=$.d37()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aU(d3,b7+" "+d4,d5)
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
r=B.dC(c2)===B.dC(new B.a0(r,0,!1))}}if(r){r=Date.now()
s.d=new B.a0(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aJh())){t=$.q0()
s=!0
if(!t.b.test(d4)){t=$.dmr()
if(!t.b.test(d4))t=C.b.B(b9.a,new A.aJi())&&C.b.aK(b9.a,new A.aJj())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aU(d3,b7+" "+d4,d5)
if(v.gaG(d3)){q=$.dm3().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aU(d3,"no, "+C.c.W(v),d5)}}c5=B.aD(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.q0()
if(r.b.test(d4)){s=E.oZ(d2.aU(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.q0()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oZ(d2.aU(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aU(d3,"no, "+d4,d5)}c7=$.dmx().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.LJ(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bx(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.e2S(d2,d4,d5)
i=d2.aU(d3,d4,d5)
if(c8!=null){c9.bw=". "+c8
return i}if(b8){t=i.c
t=t.gaG(t)&&!C.b.B(b9.a,new A.aJk())}else t=!1
if(t)c9.dX=!0
t=!1
if(v.gaG(d3))if(J.dp(i.b)){s=i.c
if(s.ga3(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.bw="add a tip of"
else{if(J.dp(i.b)){t=i.c
t=t.ga3(t)&&d2.eY(d4)}else t=!1
if(t)c9.bw=v.ga3(d3)?d4:". "+d4}return i}}
A.ti.prototype={
a_(){return"K."+this.b}}
A.bz.prototype={
glF(){var w,v=this,u=v.a
A:{if(D.al===u||D.c_===u||D.fv===u){w=v.c
break A}if(D.a0===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dY===u){w="^"
break A}if(D.iX===u){w="%"
break A}if(D.yx===u){w="@"
break A}if(D.dZ===u){w="*"
break A}w=null}return w}}
A.qj.prototype={
gc1(){var w=this.a
return new B.au(w,new A.aGq(),B.z(w).i("au<1,i>")).aa(0," ")},
bV(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glF()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a3(d.t2(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.b.dj(s,new A.aGo(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.b.b_(r,j,i))
if(h==null)continue
r=B.x(C.b.b_(g.a,0,j),w)
C.b.C(r,h)
C.b.C(r,C.b.dH(g.a,i))
g.a=r
t=j<s.length?s[j]+J.uv(h,0,new A.aGp(),u):l}}}
A.oU.prototype={}
var z=a.updateTypes(["r(bz)","A<bz>(cG,A<bz>)","A<bz>?(cG,A<bz>)","r(ql)","i(bz)","r(Ec)","i(e_)","A<bz>(l,A<bz>)","r(A<bz>)","A<bz>?(l,l,A<bz>[l?])","A<bz>(ea,l,A<bz>{start:a0?})","A<bz>?(i,A<bz>[l])","l(bz,bz)","A<bz>?(bz,a0)","oU?()","bz?(cG,A<bz>,i?{own!r})","u(A<bz>,A<bz>)","u(A<bz>)","u(A<bz>,l,l)","f9(bz)","A<bz>?(r(aO))","bz(bz,l)","l(bz)","i?(i)","ep(ep,ql)","u(bz)","l(l,bz)","bz(l)","bJ<i,oU>()","oU()","i(i)","r(i)"])
A.cD0.prototype={
$1(d){var w=this.a
return C.e.a7(B.fm(B.M(w),B.V(w),B.ac(w),0,0,0,0,0).dn(B.fm(B.M(d),B.V(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:90}
A.cDr.prototype={
$2(d,e){return B.c([new A.bz(D.dY,new B.au(e,new A.cDs(),B.z(e).i("au<1,i>")).aa(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cDs.prototype={
$1(d){return d.b},
$S:z+4}
A.cD1.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cD2.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cD3.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cDe.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aZ(t,null)
w=t==null?D.WQ.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.ad(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.rl(B.M(u),B.V(u)-w,B.ac(u))),e)}u=u
u.toString
u=C.c.ad(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cDh.prototype={
$2(d,e){var w,v,u=d.b,t=D.kK.h(0,u[2])
t.toString
w=C.e.S(B.dC(this.a)-t,7)
u=u[1]
u.toString
v=B.ar(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cDi.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.A6(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.rl(B.M(v),B.V(v)-1,w)),e)}return v},
$S:z+2}
A.cDj.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kK.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dC(this.b)-w+7,e)},
$S:z+1}
A.cDk.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cDl.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cDm.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cDn.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kK.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dC(this.b)-w-7,e)},
$S:z+1}
A.cD4.prototype={
$2(d,e){var w,v=D.kK.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dC(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cD5.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cD6.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cD7.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cDq.prototype={
$1(d){var w=this.a,v=C.b.bt(w.a,C.b.gE(d))
return v<1||!D.eLz.j(0,w.a[v-1].c)},
$S:z+8}
A.cD8.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.rl(B.M(w),B.V(w)-1,B.ac(w))),e)}else w=null
return w},
$S:z+2}
A.cD9.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.hg.h(0,q[2])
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
A.cDa.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aZ(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.ad(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cDb.prototype={
$2(d,e){var w,v=D.kK.h(0,d.b[1])
v.toString
w=C.e.S(B.dC(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cDo.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cDp(w)
u=g==null
t=A.rl(u?B.M(r.b):g,e,d)
if(u){u=r.b
s=A.rl(B.M(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.rl(B.M(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cDp.prototype={
$1(d){return J.ayB(this.a.$1(d))},
$S:90}
A.cDc.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.A6(u)
if(w==null)v=null
else{u=D.hg.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aZ(v==null?"":v,null))}return v},
$S:z+2}
A.cDd.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.A6(u)
if(w==null)v=null
else{u=D.hg.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aZ(v==null?"":v,null))}return v},
$S:z+2}
A.cDf.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.ar(v,null)
w=D.hg.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cDg.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.A6(u)
if(w==null)return null
u=this.a
v=A.rl(B.M(u),B.V(u),w)
if(v.e3(u))v=A.rl(B.M(u),B.V(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cxr.prototype={
$4$start(d,e,f,g){var w=new B.au(f,new A.cxw(),B.z(f).i("au<1,i>")).aa(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bz(D.iX,w,"",0,null,!1,!1,0,new B.f9(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cxw.prototype={
$1(d){return d.b},
$S:z+4}
A.cxB.prototype={
$1(d){var w=this.a,v=D.kK.h(0,C.c.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fi(B.cB(C.e.S(v-B.dC(w),7),0,0,0,0,0).a)},
$S:155}
A.cxH.prototype={
$2(d,e){var w=this.a,v=A.rl(B.M(w),d,e)
return v.dO(w)?A.rl(B.M(w)+1,d,e):v},
$S:476}
A.cvN.prototype={
$2(d,e){return B.c([new A.bz(D.iX,new B.au(e,new A.cvA(),B.z(e).i("au<1,i>")).aa(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cvA.prototype={
$1(d){return d.b},
$S:z+4}
A.cxi.prototype={
$3(d,e,f){var w=A.A6(d)
return w==null?null:this.a.$4$start(C.aC,f,e,A.d1O(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cvO.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cvP.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cw_.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cwa.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cwl.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ar(w,null))},
$S:z+2}
A.cww.prototype={
$2(d,e){var w=d.b,v=D.hg.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.A6(w)
if(w==null)w=1}return this.a.$4$start(C.br,1,e,this.b.$2(v,w))},
$S:z+1}
A.cwH.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hg.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.A6(v)
if(v==null)v=1
return this.a.$4$start(C.br,1,e,this.b.$2(u,v))},
$S:z+1}
A.cwS.prototype={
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
return this.a.$4$start(C.aO,w,e,this.b.$1(u))},
$S:z+1}
A.cx2.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aO,1,e,this.b.$1(w))},
$S:z+1}
A.cxA.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.e7
break
case"w":w=C.aO
break
case"m":w=C.aC
break
default:w=C.br
break}return w},
$S:1296}
A.cxc.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aZ(w,null)
if(w==null){v=D.WQ.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cvQ.prototype={
$2(d,e){this.a.bV(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cvz(this.c,e))},
$S:156}
A.cvz.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cvR.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.A6(t)
v=C.b.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bz(D.iX,C.b.gE(e).b,"",0,u,!1,!1,0,new B.f9(v.a,v.b,A.d1O(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cvS.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.b.gE(e)],t)
C.b.cl(s,new A.cvy())
return B.c([C.b.gE(s)],t)},
$S:z+1}
A.cvy.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cxd.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bz(D.iX,d.b,"",0,null,!1,!1,0,new B.f9(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.cvT.prototype={
$2(d,e){var w,v=d.b,u=D.hg.h(0,v[1])
u.toString
v=v[2]
w=B.aZ(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.V(v)?B.M(v)+1:B.M(v)}return this.b.$2(C.b.gE(e),B.al(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cvU.prototype={
$2(d,e){var w=C.b.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.al(B.ar(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cvV.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ar(t,null)
t=C.b.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.b.gE(e)
switch(u[2]){case"weeks":u=v.fi(B.cB(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.al(B.M(v)+w,B.V(v),B.ac(v)-1,0,0,0,0)
break
default:u=B.al(B.M(v),B.V(v)+w,B.ac(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cDu.prototype={
$1(d){return d.a!==D.al},
$S:z+0}
A.cDv.prototype={
$1(d){return d.c},
$S:z+4}
A.cDw.prototype={
$1(d){return d.b},
$S:z+4}
A.cqG.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dS9(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dhI(q,u))return r.b}return null},
$S:z+14}
A.aHv.prototype={
$1(d){return!d.f},
$S:6}
A.aHH.prototype={
$1(d){return A.xI(d)===this.a},
$S:3}
A.aHI.prototype={
$1(d){return A.xI(d)===this.a},
$S:3}
A.aHJ.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.xI(d)+" ")},
$S:3}
A.aHy.prototype={
$1(d){return this.a.gDV().h(0,d.a)===A.xI(this.b.c)},
$S:6}
A.aHz.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aHA.prototype={
$1(d){var w=A.cXZ(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aHB.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aHC.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aHD.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHF.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.aHG.prototype={
$1(d){return J.q(B.a3(d.e.a),"food")},
$S:z+3}
A.aHE.prototype={
$1(d){return d.a===D.al&&$.dZz().j(0,d.c)},
$S:z+0}
A.aHw.prototype={
$1(d){return J.q(B.a3(d.e.a),"gifts")},
$S:z+3}
A.aHx.prototype={
$1(d){var w=d.c
return!D.eLk.j(0,w)&&!D.eK3.j(0,w)},
$S:z+3}
A.cDy.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga4Z();++w)v.push(w)
return new B.i4(d.a5_(v),x.X).hr(0)},
$S:0}
A.cDz.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cDA.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cDB.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cDC.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aHL.prototype={
$2(d,e){return e.length-d.length},
$S:60}
A.aHS.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.axN().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.F8(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d9A(d.h(0,3))
u=d.h(0,5)==null?0:A.d9A(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qA.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bS(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aHT.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aHZ.prototype={
$3(d,e,f){var w,v,u=$.axO().h(0,f.toLowerCase())
u.toString
w=A.d9y(e)
this.a.push(new B.d(w,u))
v=$.dlH()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d9z(w,u)
return u},
$S:1298}
A.aHU.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aHV.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aHW.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cY0(t)
s.toString
if(!E.F8(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.ad(t,"pound")){w=$.dlI()
v=C.c.a8(this.a.a,d.gbm())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d9y(w)
v=d.h(0,3)
v=B.aZ(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.axN().ac(t)||d.h(0,3)!=null)s=A.d9z(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aHX.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.ar(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aHY.prototype={
$1(d){var w=E.x1(d.b),v=$.qf
if(v.length===0)v=$.hj
return w.a===v},
$S:105}
A.aHP.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aHQ.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:105}
A.aHR.prototype={
$1(d){return d.b},
$S:1299}
A.aHM.prototype={
$1(d){return d.a===this.a},
$S:105}
A.aHN.prototype={
$1(d){return d.ch==null},
$S:2}
A.aHO.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c70.prototype={
$1(d){var w=this.a
return A.zS(w.a,w.b,d,w.d).iX()},
$S:1300}
A.c6Z.prototype={
$1(d){return this.a.fj(C.b.iS(A.cX(d).a,new A.c7_()),D.cs)},
$S:80}
A.c7_.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c71.prototype={
$1(d){return C.h.ao(d/100,2)},
$S:40}
A.c6V.prototype={
$1(d){var w,v=A.cX(d)
A.a2B(v,this.a.d,!1)
w=v.a
w=B.a3(new B.n(w,new A.c6W(),B.z(w).i("n<1>")))
return w==null?null:w.w},
$S:274}
A.c6W.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c6U.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gr7()
u=d.d
t=C.e.a7(v.dn(B.al(B.M(u),B.V(u),B.ac(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aT()
v.db=null
v.oY(s,w.d)
f.push(v)},
$S:1301}
A.c6S.prototype={
$1(d){return d.e},
$S:2}
A.c6X.prototype={
$1(d){return A.dc(A.cX(d).a).length!==0},
$S:3}
A.c6Y.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.a_(A.zS(w.a,B.c([],x.R),d,w.d).iX().b);w.k();)v.push(w.gu().c)
return v},
$S:264}
A.c6T.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:105}
A.c7N.prototype={
$1(d){return this.a.fj(C.b.iS(A.cX(d).a,new A.c7O()),D.cs)},
$S:80}
A.c7O.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c7C.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c7D.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c7H.prototype={
$1(d){return J.bK(d,new A.c7J()).cb(0,0,new A.c7K(),x.S)},
$S:106}
A.c7J.prototype={
$1(d){return d.e},
$S:2}
A.c7K.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c5H.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c5I.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c7Q.prototype={
$1(d){return d.e},
$S:2}
A.c7R.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c7S.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c7T.prototype={
$1(d){return d.e},
$S:2}
A.c7U.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c4y.prototype={
$1(d){return d.e},
$S:2}
A.c4z.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c5R.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c5S.prototype={
$2(d,e){return B.c([C.b.kP(e,new A.c5P())],x.U)},
$S:z+1}
A.c5P.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c5T.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c5V.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.c.W(C.c.R(this.a.gc1(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c5W.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c5X.prototype={
$2(d,e){var w
if(!C.b.gG(e).f){w=d.b[1]
w.toString
w=B.ar(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c5Y.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c5K(),B.z(r).i("n<1>")).gt(0)<=1||C.b.gG(e).f||C.b.gG(e).a!==D.a0)return t
r=s.a
if(!B.bb(r,C.b.bt(r,C.b.gG(e))+1,t,B.z(r).c).B(0,new A.c5L())){r=C.b.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.b.gE(e).c==="bus"||C.b.gE(e).c==="flight"){r=s.a
r=B.bb(r,C.b.bt(r,C.b.gG(e))+1,t,B.z(r).c).a6k(0,new A.c5M())
w=B.x(r,r.$ti.i("w.E"))
if(C.b.B(w,new A.c5N())||A.dc(w).length!==0)return t
v=C.b.bt(s.a,C.b.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a0||s===D.c_||u.c==="and"}else s=!1
if(s)return t}s=new B.au(e,new A.c5O(),B.z(e).i("au<1,i>")).aa(0," ")
if(A.Mn(C.b.gE(e).c)!=null||C.b.gE(e).c==="iphone"||C.b.gE(e).c==="ps"||C.b.gE(e).c==="galaxy"||C.b.gE(e).c==="ipad")r=C.b.gE(e).c==="ps"?"playstation":C.b.gE(e).c
else r="number_name"
return B.c([A.oT(s,r)],x.U)},
$S:z+2}
A.c5K.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c5L.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c5M.prototype={
$1(d){return d.a!==D.a0},
$S:z+0}
A.c5N.prototype={
$1(d){return d.a===D.c_||d.c==="and"},
$S:z+0}
A.c5O.prototype={
$1(d){return d.b},
$S:z+4}
A.c6o.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.j7().j(0,t)||!this.b.j(0,t))return null
if(!(J.dh(this.a.b,new A.c6m(t))||A.Mn(t)!=null))return null
t=this.c
w=C.c.W(C.c.a8(t.gc1(),d.gbm()))
v=C.c.W(C.c.R(t.gc1(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.alF)
return t},
$S:z+2}
A.c6m.prototype={
$1(d){return d.e&&A.M5(d).j(0,this.a)},
$S:2}
A.c6N.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.ar(p,q)
v=C.b.kP(e,new A.c6L())
if(w<2||w>30)return q
p=B.z(e).i("n<1>")
p=B.x(new B.n(e,new A.c6M(),p),p.i("w.E"))
p=B.c([new A.bz(D.a0,v.b,"",this.a.fj(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.al){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c6L.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c6M.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c6O.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.c6P.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.ar(t,u)
v=C.b.kP(e,new A.c6K())
return B.c([new A.bz(D.a0,v.b,"",this.a.fj(v,D.cs)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c6K.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c6Q.prototype={
$1(d){var w,v
if(d.a===D.al){w=d.c
v=$.j7().j(0,w)
w=!v&&C.c.bJ(w,"s")}else w=!1
return w},
$S:z+0}
A.c6R.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.c69.prototype={
$1(d){return d.e},
$S:2}
A.c6a.prototype={
$2(d,e){var w=null,v=d.b,u=B.bb(e,e.length-v[1].split(" ").length,w,B.z(e).c),t=new B.au(u,new A.c62(),u.$ti.i("au<aN.E,i>")).aa(0," ")
if($.j7().j(0,v[1])||C.b.B(e,new A.c63()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bz(D.dZ,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c62.prototype={
$1(d){return d.b},
$S:z+4}
A.c63.prototype={
$1(d){return d.a!==D.al},
$S:z+0}
A.c6b.prototype={
$2(d,e){return B.c([D.alC],x.U)},
$S:z+1}
A.c6i.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.au(e,new A.c6k(),B.z(e).i("au<1,i>")).aa(0," ")
s=t.length
if(s!==0){v=C.c.nw(w.toLowerCase(),t)
if(v>=0)t=C.c.R(w,v,v+s)}return new A.bz(D.dZ,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c6k.prototype={
$1(d){return d.b},
$S:z+4}
A.c65.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.oT(C.c.R(e,0,t.index)),r=C.c.a8(e,d.gbm()),q=B.b("\\d",!0,!1),p=q.b.test(s)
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
$S:479}
A.c67.prototype={
$2(d,e){var w=this.a
return w.bV(d,new A.c68(w,e,this.b,this.c))},
$S:1303}
A.c68.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc1(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.c.W(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbm()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.oT(q)
p.toString
if(C.c.bJ(q,C.c.W(p)))if(A.Mn(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.c.R(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.c.a8(r,d.gbm())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bz(D.dZ,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.b.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c6c.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c6d.prototype={
$2(d,e){return B.c([new A.bz(D.dZ,C.b.gE(e).b,C.b.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c6e.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c5z.prototype={
$2(d,e){return C.b.b_(e,0,e.length-1)},
$S:z+1}
A.c5A.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.z(e).c
v=B.bb(e,0,B.d5(t,"count",x.S),w)
v=B.c([new A.bz(D.fv,new B.au(v,new A.c5y(),v.$ti.i("au<aN.E,i>")).aa(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.b.C(v,B.bb(e,t,u,w))
return v},
$S:z+2}
A.c5y.prototype={
$1(d){return d.b},
$S:z+4}
A.c5B.prototype={
$2(d,e){return B.c([new A.bz(D.fv,new B.au(e,new A.c5x(),B.z(e).i("au<1,i>")).aa(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c5x.prototype={
$1(d){return d.b},
$S:z+4}
A.c5C.prototype={
$2(d,e){return B.c([new A.bz(D.fv,"",C.b.B(e,new A.c5w())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c5w.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c4Q.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c4R.prototype={
$1(d){var w=d.a
return w===D.al||w===D.fv},
$S:z+0}
A.c4S.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c52.prototype={
$1(d){return d.glF()},
$S:z+4}
A.c53.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dZ)if(w!==D.c_)w=w===D.al&&$.j7().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c54.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c55.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c57.prototype={
$1(d){var w=d.a
if(w!==D.dY)w=w===D.yx&&!C.b.B(this.a,new A.c4P())
else w=!0
return w},
$S:z+0}
A.c4P.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c56.prototype={
$1(d){return d.a===D.c_},
$S:z+0}
A.c58.prototype={
$1(d){return!d.e},
$S:2}
A.c6z.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c6A.prototype={
$1(d){var w=$.cWm()
return!w.b.test(d.c)},
$S:z+0}
A.c6B.prototype={
$1(d){return d.z!=null||d.a===D.dZ},
$S:z+0}
A.c6C.prototype={
$1(d){var w
if(d.a!==D.c_){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c4C.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:z+0}
A.c4D.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c4E.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dY)if(w!==D.c_)w=w===D.al&&$.j7().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c4G.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c4H.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c5J.prototype={
$1(d){return d==="and"||d==="&"?d:A.lo(d)},
$S:24}
A.c7e.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c7f.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c7g.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c73.prototype={
$1(d){return C.b.B(this.a,new A.c74(d))},
$S:20}
A.c74.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c75.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c7c(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.b.B(d,new A.c76())||C.b.B(e,new A.c77())?2.5:4)
else w=0
v=A.dc(d)
u=A.dc(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a3k()
s=C.b.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.b.B(v,new A.c78())
s=C.b.B(u,new A.c79())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a3k()
s=C.b.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.b.aW(t[q],new A.c7a()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.c_){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.b.b_(p,0,o))>0&&k.$1(C.b.dH(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aD(new B.n(d,new A.c7b(),B.z(d).i("n<1>")))
if(l!=null){t=$.cWt()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c7c.prototype={
$1(d){var w=A.uY(d).length
return w+(J.dh(d,new A.c7d())?1:0)},
$S:z+17}
A.c7d.prototype={
$1(d){return d.z!=null||d.a===D.dZ},
$S:z+0}
A.c76.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c77.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c78.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c79.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c7a.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c7b.prototype={
$1(d){return d.a!==D.c_},
$S:z+0}
A.c72.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.c_){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dZ)w=(q==null?null:q.a)!==D.c_
if(w)t+=3
w=q!=null
if(w)v=q.a===D.c_||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a3k()
u=C.b.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a3k()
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
if(p)if(r){w=$.a3k()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dY&&q.a!==D.c_)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cWt()
w=C.b.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cWt()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c4O.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:177}
A.c5h.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c5i.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c5j.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c5o.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c5p.prototype={
$1(d){return d.e},
$S:480}
A.c5q.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c5r.prototype={
$1(d){var w,v
if(!d.f){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.W(v)
w=v}else w=!1
return w},
$S:6}
A.c5s.prototype={
$1(d){return d.y},
$S:z+0}
A.c7k.prototype={
$1(d){return d.a!==D.c_},
$S:z+0}
A.c7l.prototype={
$1(d){return d.b},
$S:z+4}
A.c6x.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c7x.prototype={
$1(d){return C.c.b7("@",C.c.R(this.a,0,d)).gt(0)},
$S:27}
A.c7y.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbm()-1)].a},
$S:75}
A.c7A.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lo(w)}return w},
$S:75}
A.c7m.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c7n.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c7o.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c7p.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c7q.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bGj.prototype={
$1(d){return d.e},
$S:2}
A.bFH.prototype={
$2(d,e){return C.e.bl(Math.abs(d.a),Math.abs(e.a))},
$S:149}
A.bFI.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a7(w,100)===v},
$S:2}
A.bFJ.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bFK.prototype={
$2(d,e){return C.e.bl(e.length,d.length)},
$S:60}
A.bFL.prototype={
$1(d){return d.a===this.a.b&&!d.f},
$S:6}
A.bFM.prototype={
$2(d,e){return C.e.bl(d.a,e.a)},
$S:1305}
A.bFY.prototype={
$1(d){return d.Q},
$S:z+0}
A.bFZ.prototype={
$1(d){return d.dy},
$S:2}
A.bG_.prototype={
$1(d){return d.db!=null},
$S:2}
A.bGa.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bGb.prototype={
$1(d){return d.b},
$S:z+4}
A.bGc.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bGd.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bGe.prototype={
$1(d){return d!==this.a},
$S:2}
A.bGf.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:2}
A.bGg.prototype={
$1(d){return!C.b.j(this.a.a,d)},
$S:2}
A.bGh.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bG0.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bFG.prototype={
$1(d){var w=$.cWm()
return!w.b.test(d.c)},
$S:z+0}
A.bFk.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bFl.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.bFm.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bFw.prototype={
$1(d){return d.a===D.iX},
$S:z+0}
A.bFx.prototype={
$1(d){return d.a===D.iX},
$S:z+0}
A.bFy.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.bFz.prototype={
$1(d){return d.at},
$S:2}
A.bFA.prototype={
$1(d){return d.c},
$S:z+4}
A.bFB.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bFC.prototype={
$1(d){return A.lo(d.c)},
$S:z+4}
A.bFU.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bFV.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bI6.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oT(w,w))}return v},
$S:z+1}
A.bI7.prototype={
$1(d){return!d.e&&A.M5(d).j(0,this.a.b[1])},
$S:2}
A.bI8.prototype={
$1(d){return d.e},
$S:2}
A.bIj.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bIr.prototype={
$1(d){return d.dy},
$S:2}
A.bIz.prototype={
$1(d){var w=this.a.rQ(d)
return w==null?null:B.aD(w.a)},
$S:150}
A.bIB.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.c.W(d)
return w.b.test(v)},
$S:3}
A.bIy.prototype={
$2(d,e){this.a.pd(d)
J.rx(d,e)
this.b.r.C(0,d)
return!0},
$S:1306}
A.bIs.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bIt.prototype={
$1(d){return d.br(this.a)},
$S:9}
A.bIA.prototype={
$1(d){return this.a.fj(this.b,this.c.mn(d))},
$S:1307}
A.bIu.prototype={
$1(d){return d.br(this.a.$1(d))},
$S:9}
A.bIv.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.br(w.b)},
$S:9}
A.bIw.prototype={
$1(d){return d.br(Math.abs(d.a)-this.a)},
$S:9}
A.bIx.prototype={
$1(d){return d.br(Math.abs(d.a)-this.a)},
$S:9}
A.bI9.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bIa.prototype={
$1(d){return d.br(Math.abs(d.a)-this.a)},
$S:9}
A.bIb.prototype={
$1(d){return d.br(Math.abs(d.a)+this.a)},
$S:9}
A.bIc.prototype={
$1(d){return d.br(this.a.$1(d))},
$S:9}
A.bId.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.br(Math.abs(w)*v)},
$S:9}
A.bIe.prototype={
$1(d){return d.br(Math.abs(d.a)-this.a.fj(this.b,D.cs))},
$S:9}
A.bIf.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a5(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.br(w+(u?v:-v))},
$S:9}
A.bIg.prototype={
$1(d){return d.br(C.h.a5(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bIh.prototype={
$1(d){return d.br(Math.abs(d.a)*this.a)},
$S:9}
A.bIi.prototype={
$1(d){return d.br(this.a.$1(d))},
$S:9}
A.bIk.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.br(w)},
$S:9}
A.bIl.prototype={
$1(d){return d.br(Math.abs(d.a)-this.a)},
$S:9}
A.bIm.prototype={
$1(d){return Math.abs(d.a)===this.a.fj(this.b[0],this.c.mn(d))},
$S:2}
A.bIn.prototype={
$1(d){return d.br(this.a.fj(this.b[1],this.c.mn(d)))},
$S:9}
A.bIo.prototype={
$1(d){return C.e.a7(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bIp.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.br(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bIq.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.br(this.a.fj(w,this.c.mn(d)))},
$S:9}
A.bJ2.prototype={
$1(d){var w,v=C.b.hS(this.a,d)
if(v<0||v>3)return null
w=D.OU[v]
return B.c([D.v8,A.oT(w,w),D.FY],x.U)},
$S:z+20}
A.bIV.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.cX(u)
u=this.a
A.a2B(w,u.d,!1)
t=w.a
t=B.a3(new B.n(t,new A.bIT(),B.z(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bIU(u,v))},
$S:z+2}
A.bIT.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.bIU.prototype={
$1(d){var w=this.a.gr7(),v=d.d
return C.e.a7(w.dn(B.al(B.M(v),B.V(v),B.ac(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bIW.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qY(v)
return w==null?null:this.b.$1(new A.bIS(w))},
$S:z+2}
A.bIS.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bIX.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bIY.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bIZ.prototype={
$2(d,e){return this.a.length===2?D.dgg:D.cIV},
$S:z+1}
A.bJ_.prototype={
$2(d,e){return B.c([e[0],e[1],D.FX],x.U)},
$S:z+1}
A.bJ0.prototype={
$2(d,e){var w=this.a,v=C.b.hS(w,new A.bIR(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.OU[u]
return B.c([D.v8,A.oT(w,w),D.FY],x.U)},
$S:z+2}
A.bIR.prototype={
$1(d){return A.M5(d).j(0,this.a.b[2])},
$S:2}
A.bJ1.prototype={
$2(d,e){var w=C.b.hS(e,new A.bIQ()),v=B.c([C.b.gE(e)],x.U)
C.b.C(v,C.b.dH(e,w))
v.push(D.FZ)
C.b.C(v,C.b.b_(e,2,w))
return v},
$S:z+1}
A.bIQ.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bI5.prototype={
$1(d){var w,v=d==null?null:this.a.rQ(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.b.gT(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.b.gT(v.a):null},
$S:1308}
A.bHP.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHQ.prototype={
$1(d){return d.br(C.h.f1(Math.abs(d.a)/100)*100)},
$S:9}
A.bHR.prototype={
$1(d){return d.e=!1},
$S:9}
A.bHY.prototype={
$1(d){return d.br(d===this.a?this.b:this.c)},
$S:9}
A.bHZ.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fj(this.b[0],this.c.mn(d))
else w=!1
return w},
$S:2}
A.bI_.prototype={
$1(d){return d.br(this.a.fj(this.b[1],this.c.mn(d)))},
$S:9}
A.bI0.prototype={
$1(d){return d.br(this.a.fj(this.b,this.c.mn(d)))},
$S:9}
A.bI1.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bI2.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bI3.prototype={
$1(d){return d.br(this.a)},
$S:9}
A.bI4.prototype={
$1(d){return d.br(Math.abs(d.a)*this.a)},
$S:9}
A.bHS.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bHT.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.br(Math.abs(w)+v)},
$S:9}
A.bHU.prototype={
$1(d){return d.br(C.h.a5(Math.abs(d.a)/this.a))},
$S:9}
A.bHV.prototype={
$1(d){return d.br(C.h.a5(Math.abs(d.a)/this.a))},
$S:9}
A.bHW.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.br(w)},
$S:9}
A.bHX.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.br(Math.abs(u)+w)},
$S:9}
A.bIC.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bID.prototype={
$1(d){d.fD(this.a.a)
d.y=null
return d},
$S:9}
A.bIE.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bII.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.bIJ.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIK.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bIL.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIM.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIN.prototype={
$1(d){return d.e=!1},
$S:9}
A.bIO.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bIP.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bIF.prototype={
$2(d,e){return d+e.a},
$S:34}
A.bIG.prototype={
$1(d){var w
if(d!==C.b.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lo(w)}},
$S:9}
A.bIH.prototype={
$1(d){return d.br(d===this.a?this.b:this.c)},
$S:9}
A.bJk.prototype={
$2(d,e){return new A.bz(D.a0,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bJl.prototype={
$1(d){var w=this.b.a,v=B.z(w).i("n<1>")
w=B.x(new B.n(w,new A.bJm(),v),v.i("w.E"))
return this.a.fj(d,w)},
$S:z+22}
A.bJm.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bJ8.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bJ9.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bJa.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1&&!C.b.gG(e).f?B.c([this.a.$2(C.b.gE(e),this.b.$1(C.b.gE(e))*w)],x.U):null},
$S:z+2}
A.bJc.prototype={
$2(d,e){var w,v=this.a.$1(C.b.gE(e)),u=d.b,t=u[3]
t.toString
w=B.ar(t,null)
t=C.b.gE(e)
return B.c([this.b.$2(t,C.h.a5(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bJd.prototype={
$2(d,e){var w=B.z(e).i("n<1>"),v=B.x(new B.n(e,new A.bJ7(),w),w.i("w.E")),u=this.a.$1(C.b.gE(v))-this.b.fj(C.b.gG(v),D.cs)
return u>0?B.c([this.c.$2(C.b.gE(v),u)],x.U):null},
$S:z+2}
A.bJ7.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bJe.prototype={
$2(d,e){var w,v=B.z(e).i("n<1>"),u=B.x(new B.n(e,new A.bJ6(),v),v.i("w.E"))
v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1?B.c([this.a.$2(C.b.gE(u),this.b.$1(C.b.gE(u))*w)],x.U):null},
$S:z+2}
A.bJ6.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bJf.prototype={
$2(d,e){var w=C.b.kP(e,new A.bJ5()),v=C.b.gE(e),u=this.b.fj(C.b.gE(e),D.cs),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.ar(t,null))],x.U)
if(w===C.b.gE(e))t.push(w)
return t},
$S:z+1}
A.bJ5.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bJg.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.ar(p,null)
p=!0
if(w>=2)if(!C.b.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.b.kP(e,new A.bJ4())
if(u!==C.b.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.b.b_(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.al){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bJ4.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bJh.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bJi.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.b.kP(e,new A.bJ3())
return B.c([],x.U)},
$S:z+2}
A.bJ3.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.bJj.prototype={
$2(d,e){var w=this,v=w.a.$1(C.b.gE(e))-w.b.fj(w.c,D.cs)
return v>0?B.c([w.d.$2(C.b.gE(e),v)],x.U):null},
$S:z+2}
A.bJb.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aIJ.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aIK.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.aIQ.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aID.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aIE(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.c.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bJ(s," account"))j.$2(C.c.R(s,0,s.length-8),t)
r=C.b.gE(s.split(" "))
if(B.eq(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.eq(s," ",0)&&s.length>6)j.$2(C.c.R(s,0,3)+" "+C.c.a8(s,3),t)}for(u=0;u<6;++u){q={}
v=D.czN[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.c.bW(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.b.B(l,new A.aIB(q))){for(o=J.a_(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.b.cl(k,new A.aIC())
return k},
$S:481}
A.aIE.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:280}
A.aIB.prototype={
$1(d){return J.dh(this.a.a,new A.aIA(d))},
$S:3}
A.aIA.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.ad(w,d)},
$S:3}
A.aIC.prototype={
$2(d,e){return C.e.bl(e.a.length,d.a.length)},
$S:482}
A.aIL.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aIM.prototype={
$1(d){return d.d},
$S:12}
A.aIF.prototype={
$1(d){return d.a==="cash"},
$S:483}
A.aIR.prototype={
$1(d){return d.a==="savings"},
$S:483}
A.aIS.prototype={
$1(d){return!d.d},
$S:12}
A.aIO.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aIP.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.Mn(u.b)!=null&&!D.eLr.j(0,u.b),s=this.b,r=C.c.oT(C.c.R(s.gc1(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.c.a8(s.gc1(),d.gbm())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bz(D.yx,new B.au(e,new A.aIN(),B.z(e).i("au<1,i>")).aa(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aIN.prototype={
$1(d){return d.b},
$S:z+4}
A.aIG.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.aIH.prototype={
$1(d){return d.c},
$S:z+4}
A.aII.prototype={
$1(d){return!d.f&&A.xI(d.b)===A.xI(this.a.c)},
$S:6}
A.aIy.prototype={
$1(d){var w=$.dlL()
return!w.b.test(d.c)},
$S:z+0}
A.aIz.prototype={
$1(d){return d.b},
$S:z+4}
A.bUf.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bUg.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bUh.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUs.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bUD.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bUO.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bUZ.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bV_.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.dc(A.cX(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bV0.prototype={
$1(d){var w,v=$.d_Z
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bUc(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bV1.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bV2.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bUi.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bUj.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bUk.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bUl.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUm.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUn.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bUo.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bUp.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bUq.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUr.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUt.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUu.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bUv.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bUw.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bUx.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bUy.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bUz.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bUA.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUB.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUC.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bUE.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bUF.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bUG.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bUH.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUI.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUJ.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bt(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bt(w)}return"refund rent deposit "+C.h.ao(v-w,2)},
$S:0}
A.bUK.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUL.prototype={
$1(d){var w,v=$.ayi(),u=d.h(0,0)
u.toString
if(v.b.test(u)){v=d.h(0,2)
v.toString
v=A.bt(v)
u=d.h(0,3)
u.toString
u=v>A.bt(u)
v=u}else v=!1
if(v){v=d.h(0,1)
u=d.h(0,2)
u.toString
u=A.bt(u)
w=d.h(0,3)
w.toString
w=B.e(v)+" "+C.h.ao(u-A.bt(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bUM.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bUN.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.b(" (?:company|provider)",!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bUP.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bUQ.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bUR.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bUS.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bUT.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bUU.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bUV.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bUW.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUX.prototype={
$1(d){var w=B.b("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bUY.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bUd.prototype={
$1(d){var w=this.a
return C.b.B(d.e.a,w.gb5(w))},
$S:z+3}
A.bUe.prototype={
$1(d){return C.b.j(d.e.a,"tools")},
$S:z+3}
A.bU9.prototype={
$1(d){var w=B.aK(["food","eat","groceries"],x.N)
return C.b.B(d.e.a,w.gb5(w))},
$S:z+3}
A.bV3.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bV4.prototype={
$1(d){var w=$.cWo()
return w.b.test(d)&&A.dc(A.cX(d).a).length!==0},
$S:3}
A.bUa.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bUb.prototype={
$1(d){d.toString
return A.bt(d)},
$S:1312}
A.bWn.prototype={
$1(d){return d.length!==0},
$S:3}
A.bZv.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bZd.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.c_q.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.c.W(B.C(d,w," "))},
$S:24}
A.c_p.prototype={
$1(d){return this.a.$1(C.c.F(A.Em(d),$.d5W(),""))},
$S:24}
A.c_o.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bt(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ao(w,2)
else{v=v[0]
v.toString}return v},
$S:1313}
A.bZw.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZx.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bZy.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bZz.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bZA.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZB.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bZC.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bZN.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bZY.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_8.prototype={
$1(d){var w=$.d5K(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.c_j.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_k.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_l.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c_m.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_n.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bZD.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bZE.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bZF.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bt(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bt(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bZG.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bZH.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bZI.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bt(u)
w=v[2]
w.toString
if(u>A.iN(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bZJ.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bt(u)
w=v[1]
w.toString
if(u<A.bt(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bZK.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bt(u)
w=v[1]
w.toString
if(u<A.bt(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bZL.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZM.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bZO.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bZP.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dc(A.cX(v).a).length!==0){v=w[2]
v.toString
v=A.dc(A.cX(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bZQ.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bZR.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bZS.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZT.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bZU.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bZV.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bZW.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bZX.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bZZ.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.c__.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bt(u)
w=v[1]
w.toString
if(u>A.bt(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c_0.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.c_1.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.c_2.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_3.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.c_4.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.c_5.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c_6.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.c_7.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.c_9.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.c_a.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c_b.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c_c.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ao(A.bt(w)/2,2)},
$S:0}
A.c_d.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.c_e.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.c_f.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.c_g.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.c_h.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c_i.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ao(A.bt(w)/2,2)},
$S:0}
A.bZu.prototype={
$2(d,e){return d+" "+C.h.ao(e,2)},
$S:1314}
A.bZt.prototype={
$1(d){var w=this.a
return w.gSI().j(0,d)?w.j3(d):null},
$S:75}
A.bZe.prototype={
$1(d){return C.c.W(d).length!==0},
$S:3}
A.bZs.prototype={
$2(d,e){var w
d.db=null
d.db=d.aT()
d.br(e)
w=this.a
w.bU=w.b8=w.bw=""
return new B.I(this.b,C.j,B.aK([d],x.a))},
$S:1315}
A.bZf.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bZg.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bZi.prototype={
$1(d){return!d.e},
$S:2}
A.bZj.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bZk.prototype={
$1(d){return d.b===C.b.gE(this.a)+d.a},
$S:472}
A.bZl.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.bZq.prototype={
$1(d){var w=this.a
return B.aD(new B.n(w,new A.bZr(C.c.W(d).toLowerCase()),B.z(w).i("n<1>")))},
$S:150}
A.bZr.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.b.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bZm.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bZn.prototype={
$1(d){return d.y!=null},
$S:2}
A.bZo.prototype={
$1(d){return d.y},
$S:433}
A.bZp.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bZh.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c05.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.c0e.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.c0f.prototype={
$1(d){return d.a},
$S:1316}
A.c0g.prototype={
$2(d,e){return e},
$S:23}
A.c_v.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c_R.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dj(B.C(d,w,""))
return w==null?0:w},
$S:65}
A.c_y.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.c_z.prototype={
$1(d){return d<J.aE(this.a)},
$S:20}
A.c_A.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c_J.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c_w.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.a_(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1317}
A.c_x.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aT()
e.$1(u)}w=this.a
w.bU=w.b8=w.bw=""
return new B.I(this.b,C.j,B.bx(d,x.a))},
$S:1318}
A.c_K.prototype={
$1(d){return d.d=this.a},
$S:9}
A.c_L.prototype={
$1(d){return d.e},
$S:2}
A.c_M.prototype={
$1(d){return d.fD(this.a)},
$S:9}
A.c_N.prototype={
$1(d){return d.e=!1},
$S:9}
A.c_O.prototype={
$1(d){return d.br(C.h.a5(Math.abs(d.a)/2))},
$S:9}
A.c_P.prototype={
$1(d){return d.br(this.a)},
$S:9}
A.c_S.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.b.h1(w)
return C.b.hr(w)},
$S:40}
A.c_Q.prototype={
$1(d){var w=this.a
return d.br((C.e.S(w,10)*10+C.e.a7(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.c_B.prototype={
$1(d){return d.br(C.h.a5(Math.abs(d.a)/2))},
$S:9}
A.c_C.prototype={
$1(d){return d.fD(this.a)},
$S:9}
A.c_D.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lo(w)},
$S:9}
A.c_E.prototype={
$1(d){return d.e=!1},
$S:9}
A.c_F.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.c_G.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.En(d,w)===Math.abs(d.a)}return w},
$S:2}
A.c_H.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c_I.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c0j.prototype={
$1(d){return C.b.B(this.a,new A.c0k(d))},
$S:3}
A.c0k.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c0h.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c0i.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c0a.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c0b.prototype={
$1(d){return d.e},
$S:2}
A.c0c.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c0d.prototype={
$1(d){return d.e},
$S:2}
A.c_T.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bl(this.a,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bP(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a6(B.aW())
r=s.a
q=s.b
p.push(A.Bh(q,t.lT[r])?q:t.lT[r])}return p},
$S:252}
A.c_U.prototype={
$1(d){return A.P9(d,this.a)},
$S:2}
A.c_V.prototype={
$1(d){return d.e},
$S:2}
A.c_W.prototype={
$1(d){return A.P9(d,this.a)},
$S:2}
A.c06.prototype={
$1(d){return d.length>2},
$S:3}
A.c07.prototype={
$1(d){var w=this.a
return C.b.B(C.c.bW(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gb5(w))},
$S:2}
A.c08.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c09.prototype={
$1(d){return d.e},
$S:2}
A.c03.prototype={
$1(d){return C.c.W(C.c.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:24}
A.c04.prototype={
$1(d){return d.length!==0},
$S:3}
A.c02.prototype={
$1(d){return C.b.B(this.a,new A.c01(d))},
$S:3}
A.c01.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.c_Y.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.al(B.M(v),B.V(v),B.ac(v),0,0,0,0)}d.br(C.h.a5(e/f))
v=B.al(B.M(u),B.V(u)+f,B.ac(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f9(C.aC,1,u,v,w===!0)},
$S:1319}
A.c_X.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c00.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aT()
v.br(Math.abs(v.a)*d)
w=this.b
w.bU=w.b8=w.bw=""
return new B.I(this.c,C.j,B.aK([v],x.a))},
$S:454}
A.c_Z.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c0_.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.c9w.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c9x.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.W(u))
return" "},
$S:0}
A.c8z.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8A.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8B.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c8M.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8X.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c97.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c9i.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bJ(v,"off")){v=B.b("\\d",!1,!1)
w=C.c.R(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c9r.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c9s.prototype={
$1(d){var w=this.a,v=w.y,u=D.kG.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c9t.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c9u.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8C.prototype={
$1(d){},
$S:10}
A.c8D.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8E.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8F.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8G.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bt(C.c.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8H.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8I.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8J.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8K.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8L.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8N.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8O.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kG.h(0,u[1])
u.toString
u=1/u}else{u=D.kG.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c8P.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c8Q.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c8R.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8S.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iN(C.c.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c8T.prototype={
$1(d){},
$S:10}
A.c8U.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8V.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8W.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bt(C.c.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c8Y.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iN(C.c.W(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bt(C.c.F(q,B.b(s,!1,!1),""))
w=0}else{q=!1
if(w>1){v=r[4]
u=v
u.toString
if(!C.c.j(u,"each")){q=v
q.toString
q=!C.c.j(q,"apiece")}}if(q)w=1}q=B.b("^\\W*(?:and |but )?every\\w+(?: else)? (?:paid|pays)(?! me)",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){r=r[3]
r.toString
t.a.d=A.bt(C.c.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bt(C.c.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bt(C.c.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c8Z.prototype={
$1(d){},
$S:10}
A.c9_.prototype={
$1(d){},
$S:10}
A.c90.prototype={
$1(d){},
$S:10}
A.c91.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c92.prototype={
$1(d){},
$S:10}
A.c93.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c94.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c95.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c96.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c98.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bt(C.c.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c99.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bt(C.c.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c9a.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kG.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c9b.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iN(C.c.W(v))+1
w.Q=!0},
$S:10}
A.c9c.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c9d.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.bW(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c8y(),B.z(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c8y.prototype={
$1(d){return!D.eIa.j(0,d)},
$S:3}
A.c9e.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c9f.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iN(C.c.W(w))},
$S:10}
A.c9g.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c9h.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iN(C.c.W(w))}},
$S:10}
A.c9j.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iN(C.c.W(w))}},
$S:10}
A.c9k.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iN(C.c.W(v))+1}return w.z=v},
$S:10}
A.c9l.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c9m.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iN(C.c.W(v))+1}return w.z=v},
$S:10}
A.c9n.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c9o.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c9p.prototype={
$1(d){},
$S:10}
A.c9q.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c9v.prototype={
$1(d){return A.jr(this.a,C.h.ao(d,d===C.h.hT(d)?0:2))},
$S:4}
A.aIU.prototype={
$1(d){var w=d.a
if(w!==D.c_)w=w===D.al&&$.j7().j(0,d.c)&&w!==D.a0
else w=!0
return w},
$S:z+0}
A.aJ4.prototype={
$1(d){return d.b},
$S:z+4}
A.aJ5.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJ6.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aJR.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJS.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aJT.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aJt.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.aJu.prototype={
$1(d){return d===C.b.gG(this.a)&&!d.e},
$S:2}
A.aJw.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.aJx.prototype={
$1(d){return J.dh(this.a.a,new A.aJv(d))},
$S:2}
A.aJv.prototype={
$1(d){return A.Bh(this.a,d)},
$S:2}
A.aJy.prototype={
$1(d){var w=this.a
return C.b.B(B.c(d.c.toLowerCase().split(" "),x.s),w.gb5(w))},
$S:2}
A.aJ7.prototype={
$1(d){return A.Bh(d,this.a)},
$S:2}
A.aJ8.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:87}
A.aJ9.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.cX(t).a
if(w.length!==1||C.b.gT(w).a!==D.a0){u=u[0]
u.toString
return u}v=C.b.gT(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ao(v.d/100,2):v.e)},
$S:0}
A.aJa.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aJb.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aJA.prototype={
$1(d){return d>=this.a||!J.ck(this.b,d).e},
$S:20}
A.aJN.prototype={
$1(d){var w=this.a
w.bU=w.b8=""
return new B.I(this.b,C.j,d)},
$S:1321}
A.aJB.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJC.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aJO.prototype={
$1(d){var w=A.cX(d).a,v=B.z(w)
return B.a3(new B.em(new B.n(w,new A.aJP(),v.i("n<1>")),new A.aJQ(),v.i("em<1,u>")))},
$S:275}
A.aJP.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJQ.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aJF.prototype={
$1(d){return J.ck(this.a,d)},
$S:1322}
A.aJG.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aJH.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJI.prototype={
$2(d,e){return d-Math.abs(J.ck(this.a,e).a)},
$S:23}
A.aJJ.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aJz.prototype={
$1(d){return Math.abs(J.ck(this.a.a,d).a)},
$S:27}
A.aJK.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJL.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJM.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:23}
A.aJD.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:23}
A.aJE.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:23}
A.aIV.prototype={
$1(d){return A.Bh(d.b,this.a.fY[d.a])},
$S:28}
A.aIW.prototype={
$1(d){return A.Bh(d,this.a)},
$S:2}
A.aIX.prototype={
$1(d){return A.Bh(d.b,this.a.e2[d.a])},
$S:28}
A.aIY.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aIZ.prototype={
$1(d){return d.dy},
$S:2}
A.aJ_.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aJ0.prototype={
$1(d){return d.dy},
$S:2}
A.aJ1.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJ2.prototype={
$1(d){return A.P9(d,this.a)},
$S:2}
A.aJ3.prototype={
$1(d){return A.Bh(d,this.a)},
$S:2}
A.aIT.prototype={
$1(d){var w
if(d.a===D.al){w=$.j7().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aJd.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJe.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a0)if(w!==D.c_)w=w===D.al&&$.j7().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aJf.prototype={
$1(d){return d.e},
$S:2}
A.aJl.prototype={
$1(d){return d.e},
$S:2}
A.aJm.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aJn.prototype={
$1(d){return d.e},
$S:2}
A.aJo.prototype={
$1(d){return d.e},
$S:2}
A.aJp.prototype={
$1(d){return d.dy},
$S:2}
A.aJc.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bl(d,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bP(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a6(B.aW())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:130}
A.aJq.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aJr.prototype={
$1(d){return d.e},
$S:2}
A.aJs.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.P9(d,w.a)||A.P9(d,w.b)}else w=!1
return w},
$S:2}
A.aJg.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJh.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aJi.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aJj.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a0)if(w!==D.c_)w=w===D.al&&$.j7().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aJk.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.cDD.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.aGq.prototype={
$1(d){return d.glF()},
$S:z+4}
A.aGo.prototype={
$1(d){return d>=this.a.b.index},
$S:20}
A.aGp.prototype={
$2(d,e){return d+e.glF().length+1},
$S:z+26}
A.czy.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zB.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fC.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fC.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:485}
A.czx.prototype={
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
$S:485}
A.cDH.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.C(v,d,e)},
$S:173}
A.cDI.prototype={
$1(d){return D.fC.ac(d)||D.zB.ac(d)||d==="hundred"},
$S:3}
A.cAL.prototype={
$1(d){return new A.bz(D.a0,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cAw.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:40}
A.cAF.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a0}else w=!1
return w},
$S:20}
A.cAv.prototype={
$1(d){return d.a===D.a0},
$S:z+0}
A.cDF.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cDG(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cDG.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.c.bt(r,":")
p=C.c.R(r,0,q).split("=")
o=B.c([],t)
for(n=C.c.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oU(o,B.cF(C.c.W(p[1])),e)
for(o=C.c.a8(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.W(o[l])
if(m.length!==0)u.cI(m,new A.cDE(j))}}},
$S:425}
A.cDE.prototype={
$0(){return this.a},
$S:z+29}
A.cDx.prototype={
$2(d,e){return C.c.b7(" ",e).gt(0)+1>d?C.c.b7(" ",e).gt(0)+1:d},
$S:196};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dj0","e2A",30)
w(A,"ek2","ehn",6)
v(A.GI.prototype,"gHp","cZ",23)
w(A,"ek4","eaO",6)
w(A,"ek3","eaM",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iS,[A.cD0,A.cDs,A.cD7,A.cDq,A.cDo,A.cDp,A.cxr,A.cxw,A.cxB,A.cvA,A.cxi,A.cxA,A.cDu,A.cDv,A.cDw,A.aHv,A.aHH,A.aHI,A.aHJ,A.aHy,A.aHz,A.aHA,A.aHB,A.aHC,A.aHD,A.aHF,A.aHG,A.aHE,A.aHw,A.aHx,A.cDy,A.cDz,A.cDA,A.cDB,A.cDC,A.aHS,A.aHT,A.aHZ,A.aHU,A.aHV,A.aHW,A.aHX,A.aHY,A.aHP,A.aHQ,A.aHR,A.aHM,A.aHN,A.c70,A.c6Z,A.c7_,A.c71,A.c6V,A.c6W,A.c6U,A.c6S,A.c6X,A.c6Y,A.c6T,A.c7N,A.c7O,A.c7C,A.c7D,A.c7H,A.c7J,A.c5H,A.c5I,A.c7Q,A.c7R,A.c7S,A.c7T,A.c7U,A.c4y,A.c4z,A.c5P,A.c5K,A.c5L,A.c5M,A.c5N,A.c5O,A.c6m,A.c6L,A.c6M,A.c6K,A.c6Q,A.c6R,A.c69,A.c62,A.c63,A.c6i,A.c6k,A.c5y,A.c5x,A.c5w,A.c4Q,A.c4R,A.c4S,A.c52,A.c53,A.c54,A.c55,A.c57,A.c4P,A.c56,A.c58,A.c6z,A.c6A,A.c6B,A.c6C,A.c4C,A.c4D,A.c4E,A.c4G,A.c4H,A.c5J,A.c7e,A.c7f,A.c7g,A.c73,A.c74,A.c7c,A.c7d,A.c76,A.c77,A.c78,A.c79,A.c7a,A.c7b,A.c72,A.c4O,A.c5h,A.c5i,A.c5j,A.c5o,A.c5p,A.c5q,A.c5r,A.c5s,A.c7k,A.c7l,A.c6x,A.c7x,A.c7y,A.c7A,A.c7m,A.c7n,A.c7o,A.c7p,A.c7q,A.bGj,A.bFI,A.bFJ,A.bFL,A.bFY,A.bFZ,A.bG_,A.bGa,A.bGb,A.bGc,A.bGd,A.bGe,A.bGf,A.bGg,A.bGh,A.bG0,A.bFG,A.bFk,A.bFl,A.bFm,A.bFw,A.bFx,A.bFy,A.bFz,A.bFA,A.bFB,A.bFC,A.bFU,A.bFV,A.bI7,A.bI8,A.bIj,A.bIr,A.bIz,A.bIB,A.bIs,A.bIt,A.bIA,A.bIu,A.bIv,A.bIw,A.bIx,A.bI9,A.bIa,A.bIb,A.bIc,A.bId,A.bIe,A.bIf,A.bIg,A.bIh,A.bIi,A.bIk,A.bIl,A.bIm,A.bIn,A.bIo,A.bIp,A.bIq,A.bJ2,A.bIT,A.bIU,A.bIS,A.bIX,A.bIY,A.bIR,A.bIQ,A.bI5,A.bHP,A.bHQ,A.bHR,A.bHY,A.bHZ,A.bI_,A.bI0,A.bI1,A.bI3,A.bI4,A.bHS,A.bHT,A.bHU,A.bHV,A.bHW,A.bHX,A.bIC,A.bID,A.bIE,A.bII,A.bIJ,A.bIK,A.bIL,A.bIM,A.bIN,A.bIO,A.bIP,A.bIG,A.bIH,A.bJl,A.bJm,A.bJ7,A.bJ6,A.bJ5,A.bJ4,A.bJh,A.bJ3,A.aIJ,A.aIK,A.aIQ,A.aIB,A.aIA,A.aIL,A.aIM,A.aIF,A.aIR,A.aIS,A.aIO,A.aIN,A.aIG,A.aIH,A.aII,A.aIy,A.aIz,A.bUf,A.bUg,A.bUh,A.bUs,A.bUD,A.bUO,A.bUZ,A.bV_,A.bV0,A.bV1,A.bV2,A.bUi,A.bUj,A.bUk,A.bUl,A.bUm,A.bUn,A.bUo,A.bUp,A.bUq,A.bUr,A.bUt,A.bUu,A.bUv,A.bUw,A.bUx,A.bUy,A.bUz,A.bUA,A.bUB,A.bUC,A.bUE,A.bUF,A.bUG,A.bUH,A.bUI,A.bUJ,A.bUK,A.bUL,A.bUM,A.bUN,A.bUP,A.bUQ,A.bUR,A.bUS,A.bUT,A.bUU,A.bUV,A.bUW,A.bUX,A.bUY,A.bUd,A.bUe,A.bU9,A.bV3,A.bV4,A.bUa,A.bUb,A.bWn,A.bZv,A.bZd,A.c_q,A.c_p,A.bZw,A.bZx,A.bZy,A.bZz,A.bZA,A.bZB,A.bZC,A.bZN,A.bZY,A.c_8,A.c_j,A.c_k,A.c_l,A.c_m,A.c_n,A.bZD,A.bZE,A.bZF,A.bZG,A.bZH,A.bZI,A.bZJ,A.bZK,A.bZL,A.bZM,A.bZO,A.bZP,A.bZQ,A.bZR,A.bZS,A.bZT,A.bZU,A.bZV,A.bZW,A.bZX,A.bZZ,A.c__,A.c_0,A.c_1,A.c_2,A.c_3,A.c_4,A.c_5,A.c_6,A.c_7,A.c_9,A.c_a,A.c_b,A.c_c,A.c_d,A.c_e,A.c_f,A.c_g,A.c_h,A.c_i,A.bZt,A.bZe,A.bZf,A.bZg,A.bZi,A.bZj,A.bZk,A.bZl,A.bZq,A.bZr,A.bZm,A.bZn,A.bZo,A.bZp,A.c05,A.c0e,A.c0f,A.c_v,A.c_R,A.c_y,A.c_z,A.c_J,A.c_w,A.c_K,A.c_L,A.c_M,A.c_N,A.c_O,A.c_P,A.c_S,A.c_Q,A.c_B,A.c_C,A.c_D,A.c_E,A.c_F,A.c_G,A.c_H,A.c_I,A.c0j,A.c0k,A.c0h,A.c0i,A.c0a,A.c0b,A.c0c,A.c0d,A.c_U,A.c_V,A.c_W,A.c06,A.c07,A.c08,A.c09,A.c03,A.c04,A.c02,A.c01,A.c_Y,A.c_X,A.c00,A.c_Z,A.c0_,A.c9w,A.c9x,A.c8z,A.c8A,A.c8B,A.c8M,A.c8X,A.c97,A.c9i,A.c9r,A.c9s,A.c9t,A.c9u,A.c8C,A.c8D,A.c8E,A.c8F,A.c8G,A.c8H,A.c8I,A.c8J,A.c8K,A.c8L,A.c8N,A.c8O,A.c8P,A.c8Q,A.c8R,A.c8S,A.c8T,A.c8U,A.c8V,A.c8W,A.c8Y,A.c8Z,A.c9_,A.c90,A.c91,A.c92,A.c93,A.c94,A.c95,A.c96,A.c98,A.c99,A.c9a,A.c9b,A.c9c,A.c9d,A.c8y,A.c9e,A.c9f,A.c9g,A.c9h,A.c9j,A.c9k,A.c9l,A.c9m,A.c9n,A.c9o,A.c9p,A.c9q,A.c9v,A.aIU,A.aJ4,A.aJ5,A.aJR,A.aJS,A.aJT,A.aJu,A.aJw,A.aJx,A.aJv,A.aJy,A.aJ7,A.aJ8,A.aJ9,A.aJa,A.aJb,A.aJA,A.aJN,A.aJB,A.aJC,A.aJO,A.aJP,A.aJQ,A.aJF,A.aJG,A.aJH,A.aJJ,A.aJz,A.aJK,A.aJL,A.aIV,A.aIW,A.aIX,A.aIY,A.aIZ,A.aJ_,A.aJ0,A.aJ1,A.aJ2,A.aJ3,A.aIT,A.aJd,A.aJe,A.aJf,A.aJl,A.aJm,A.aJn,A.aJo,A.aJp,A.aJc,A.aJq,A.aJr,A.aJs,A.aJg,A.aJh,A.aJi,A.aJj,A.aJk,A.cDD,A.aGq,A.aGo,A.cDI,A.cAL,A.cAw,A.cAF,A.cAv])
w(B.lk,[A.cDr,A.cD1,A.cD2,A.cD3,A.cDe,A.cDh,A.cDi,A.cDj,A.cDk,A.cDl,A.cDm,A.cDn,A.cD4,A.cD5,A.cD6,A.cD8,A.cD9,A.cDa,A.cDb,A.cDc,A.cDd,A.cDf,A.cDg,A.cxH,A.cvN,A.cvO,A.cvP,A.cw_,A.cwa,A.cwl,A.cww,A.cwH,A.cwS,A.cx2,A.cxc,A.cvQ,A.cvz,A.cvR,A.cvS,A.cvy,A.cxd,A.cvT,A.cvU,A.cvV,A.aHL,A.aHO,A.c7K,A.c5R,A.c5S,A.c5T,A.c5V,A.c5W,A.c5X,A.c5Y,A.c6o,A.c6N,A.c6O,A.c6P,A.c6a,A.c6b,A.c65,A.c67,A.c68,A.c6c,A.c6d,A.c6e,A.c5z,A.c5A,A.c5B,A.c5C,A.c75,A.bFH,A.bFK,A.bFM,A.bI6,A.bIy,A.bIV,A.bIW,A.bIZ,A.bJ_,A.bJ0,A.bJ1,A.bI2,A.bIF,A.bJk,A.bJ8,A.bJ9,A.bJa,A.bJc,A.bJd,A.bJe,A.bJf,A.bJg,A.bJi,A.bJj,A.bJb,A.aIE,A.aIC,A.aIP,A.c_o,A.bZu,A.bZs,A.bZh,A.c0g,A.c_A,A.c_x,A.aJ6,A.aJt,A.aJI,A.aJM,A.aJD,A.aJE,A.aGp,A.cDH,A.cDG,A.cDx])
w(B.av,[A.ql,A.Ec,A.aHu,A.aHK,A.aro,A.ky,A.zx,A.c8x,A.bz,A.qj,A.oU])
w(B.mQ,[A.cqG,A.aID,A.c_T,A.czy,A.czx,A.cDF,A.cDE])
v(A.GI,E.qy)
v(A.P8,E.pr)
v(A.ti,B.wx)})()
B.uk(b.typeUniverse,JSON.parse('{"GI":{"qy":[]},"P8":{"pr":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a4
return{l:w("X<i,i>"),I:w("X<i,l>"),M:w("a2<i>"),F:w("bz"),e:w("oU"),U:w("F<bz>"),k:w("F<ql>"),g:w("F<A<bz>>"),R:w("F<aO>"),O:w("F<cs>"),w:w("F<+(cV,i)>"),o:w("F<+(i,cs)>"),m:w("F<+(i,l)>"),c:w("F<+(u,A<l>)>"),f:w("F<+(l,i)>"),A:w("F<+(l,l,aO)>"),s:w("F<i>"),u:w("F<r>"),t:w("F<l>"),q:w("F<i?>"),B:w("qy"),v:w("bJ<i,wA>"),C:w("au<i,i>"),X:w("i4<i>"),a:w("aO"),d:w("cG"),N:w("i"),i:w("n<aO>"),p:w("n<cs>"),D:w("it<i>"),V:w("u"),S:w("l"),T:w("i?"),H:w("ep")}})();(function constants(){var w=a.makeConstList
D.al=new A.ti(0,"word")
D.alC=new A.bz(D.al,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.c_=new A.ti(2,"sep")
D.FW=new A.bz(D.c_,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.v8=new A.bz(D.al,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.FX=new A.bz(D.al,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.alE=new A.bz(D.al,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fv=new A.ti(3,"fix")
D.alF=new A.bz(D.fv,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.FY=new A.bz(D.al,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.alG=new A.bz(D.al,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.FZ=new A.bz(D.al,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.alH=new A.bz(D.al,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a0=new A.ti(1,"num")
D.dY=new A.ti(4,"date")
D.iX=new A.ti(5,"rhythm")
D.yx=new A.ti(6,"pot")
D.dZ=new A.ti(7,"cat")
D.cPg=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cMp=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eCo=new B.aQ("account_balance_rounded",D.cPg,D.cMp)
D.d1O=w(["bargeld","bar","cash","wallet"],x.s)
D.cCw=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eDf=new B.aQ("mdi_cash",D.d1O,D.cCw)
D.d49=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cVb=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eCP=new B.aQ("",D.d49,D.cVb)
D.d1r=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eCh=new B.aQ("",K.mv,D.d1r)
D.czw=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.cuz=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eCL=new B.aQ("",D.czw,D.cuz)
D.dgM=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cX1=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eCX=new B.aQ("",D.dgM,D.cX1)
D.czN=w([D.eCo,D.eDf,D.eCP,D.eCh,D.eCL,D.eCX],B.a4("F<+(i,A<i>,A<i>)>"))
D.alD=new A.bz(D.al,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cIV=w([D.v8,D.alD,D.FX],x.U)
D.cs=w([],x.U)
D.OU=w(["first","second","third","fourth"],x.s)
D.alI=new A.bz(D.al,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dgg=w([D.alI],x.U)
D.dQn={half:0,third:1,quarter:2,fifth:3}
D.kG=new B.X(D.dQn,[2,3,4,5],x.I)
D.dTA={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dI2=new B.X(D.dTA,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dPA={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fC=new B.X(D.dPA,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dRD={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dIP=new B.X(D.dRD,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.dU3={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hg=new B.X(D.dU3,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dPv={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zB=new B.X(D.dPv,[20,30,40,40,50,60,70,80,90],x.I)
D.dTo={two:0,three:1}
D.dJ3=new B.X(D.dTo,[2,3],x.I)
D.dPq={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dKz=new B.X(D.dPq,[10,15,20,30,40,50,10,5,100],x.I)
D.dSf={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.WQ=new B.X(D.dSf,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dOy={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dKZ=new B.X(D.dOy,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dSs={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.WX=new B.X(D.dSs,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dPN={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zF=new B.X(D.dPN,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dNW={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kK=new B.X(D.dNW,[1,2,3,4,5,6,7],x.I)
D.dOt={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qA=new B.X(D.dOt,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dSX={h:0,t:1,q:2,fo:3,fi:4}
D.X2=new B.X(D.dSX,[2,3,4,4,5],x.I)
D.dQ2={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dLw=new B.X(D.dQ2,[G.l3,G.l4,G.l2,G.fb,G.l1,G.l0,G.l5,G.fb],B.a4("X<i,+(ea,l)>"))
D.dPw={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.X5=new B.X(D.dPw,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dRi={two:0,three:1,four:2}
D.dLH=new B.X(D.dRi,[2,3,4],x.I)
D.e4V=new B.d("every month","")
D.e52=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.eaZ=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.ecX=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.ed4=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.eez=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.efj=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.efH=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.eiI=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.ek_=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.emN=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.emS=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.enM=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.enQ=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.epu=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.epO=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eqx=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.erd=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.euY=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eAc=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.eBe=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dRR={"":0,and:1,my:2,the:3}
D.eIa=new B.a2(D.dRR,4,x.M)
D.dT5={it:0,that:1,this:2,one:3,first:4,second:5}
D.eId=new B.a2(D.dT5,6,x.M)
D.dS9={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eIl=new B.a2(D.dS9,14,B.a4("a2<av?>"))
D.dTb={savings:0,gov:1}
D.eIJ=new B.a2(D.dTb,2,x.M)
D.dPM={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eIX=new B.a2(D.dPM,11,x.M)
D.dPY={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eJP=new B.a2(D.dPY,7,x.M)
D.dPm={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eK3=new B.a2(D.dPm,35,x.M)
D.eKt=new B.eH([5,10,20,50,100,200],B.a4("eH<l>"))
D.dP4={says:0,said:1,thinks:2,remembers:3}
D.eLc=new B.a2(D.dP4,4,x.M)
D.dOE={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eLk=new B.a2(D.dOE,30,x.M)
D.dTH={cash:0,paypal:1,savings:2}
D.eLr=new B.a2(D.dTH,3,x.M)
D.dT9={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eLz=new B.a2(D.dT9,11,x.M)})();(function staticFields(){$.eg1=B.D(x.N,B.a4("oU?"))
$.diZ=!1
$.d_Z=null
$.deT=!1
$.uc=!1
$.d0g=!1
$.dfq=B.D(x.N,B.a4("cV"))
$.e2R=B.aK(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f2o","ayv",()=>{var v=D.hg.gcj()
return"(?:"+v.aa(v,"|")+")"})
w($,"f1Z","dS9",()=>{var v,u,t,s=B.c([],B.a4("F<bD<i,oU>>"))
for(v=$.Fn().gdq(),v=v.gI(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"eZS","cWy",()=>{var v=B.a4("F<Ec>")
return B.bq(["pets",B.c([A.nt("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nt("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nt("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nt("Birds","birds?|v\xf6gel","bird"),A.nt("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nt("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.c([A.nt("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nt("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nt("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nt("Parking","parking|parken","park")],v),"transit",B.c([A.nt("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nt("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.nt("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nt("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nt("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a4("A<Ec>"))})
w($,"eWt","dMA",()=>{var v,u,t=B.c([],x.w)
for(v=D.dI2.gdq(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"f53","dUR",()=>{var v,u,t=B.c([],x.w)
for(v=D.dKZ.gdq(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"f6I","dWj",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"f8w","dXY",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"eXj","dNm",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"f_O","dQm",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"f31","dSY",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"f3A","dTt",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"epP","axN",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.d7m().gdq().gI(0);v.k();){u=v.gu()
t=u.a
if(!$.axO().ac(t)&&!D.zF.ac(t)&&t!=="bucks")r.p(0,t,u.b)}r.p(0,"franc",s)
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
w($,"epT","axO",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.d7m().gdq().gI(0);v.k();){u=v.gu()
t=u.a
if(C.c.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.p(0,t,u.b)}return s})
w($,"epL","axM",()=>{var v=B.daW(D.zF.gcj(),!0,x.N)
C.b.C(v,$.axN().gcj())
return A.cY_(v)})
w($,"epS","d32",()=>A.xJ("(?<![a-z])("+A.cY_($.axO().gcj())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"epK","dlC",()=>A.xJ("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cY_($.axO().gcj())+")(?!\\d)"))
w($,"epR","dlH",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"epU","d33",()=>{var v=$.axM()
return A.xJ("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"epN","dlE",()=>A.xJ("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"epO","dlF",()=>A.xJ("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"epV","dlI",()=>A.xJ("^\\s+(?:of\\s)"))
w($,"epM","dlD",()=>A.xJ("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.axM()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"epQ","dlG",()=>A.xJ("^\\W*("+$.axM()+")\\s(\\d\\d)\\W*$"))
w($,"epX","dlK",()=>{var v=D.qA.gcj()
return v.aa(v,"|")})
w($,"epW","dlJ",()=>{var v=$.dlK()
return A.xJ("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.axM()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eVi","dLD",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eVm","dLG",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eVk","dLF",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eVc","dLy",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eVn","dLH",()=>A.zT("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eVj","dLE",()=>A.zT("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eV4","dLs",()=>A.zT("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eVe","dLA",()=>A.zT("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eVh","dLC",()=>A.zT("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eV9","dLv",()=>A.zT("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eVb","dLx",()=>A.zT("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eVf","dLB",()=>A.zT("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eV7","dLu",()=>A.zT("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eVd","dLz",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eVg","a3k",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eV8","cWt",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eVo","dLI",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eV6","d60",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eVl","d61",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eVa","dLw",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eV5","dLt",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eO3","dF9",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eO4","ayh",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eO5","cWm",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eOc","d5v",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eOd","dFg",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"eq0","dlL",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eOE","ayj",()=>A.v("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eOL","dFB",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.c([new B.d(A.v("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.d(A.v("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.d(A.v("\\bincome protection\\b"),"life"),new B.d(A.v("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.d(A.v("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.d(A.v("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.d(A.v("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.d(A.v("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.d(A.v("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.d(A.v("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.d(A.v("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.d(A.v("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.d(A.v("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.d(A.v("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.d(A.v("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.d(A.v("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.d(A.v("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.d(A.v("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.d(A.v("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.d(A.v("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.d(A.v("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.d(A.v("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.d(A.v("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.d(A.v("\\binterest[ -]free\\b"),v),new B.d(A.v("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.d(A.v("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.d(A.v("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.d(A.v("\\bkey deposit\\b"),t),new B.d(A.v("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.d(A.v("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.d(A.v("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.d(A.v("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.d(A.v("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.d(A.v("\\bovertime (?=parking\\b)"),""),new B.d(A.v("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.d(A.v(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.d(A.v("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.d(A.v("\\b(?:owed|owe|paid) the irs\\b"),u),new B.d(A.v("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eOO","dFC",()=>A.v("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eOJ","d5D",()=>A.v("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eOv","dFo",()=>A.v("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eOP","dFD",()=>A.v("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eOD","dFv",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eOx","dFq",()=>A.v("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eOz","ayi",()=>A.v("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eOI","dFz",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eOH","dFy",()=>A.v("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eOK","dFA",()=>B.c([new B.d(A.v("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bUf()),new B.d(A.v("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bUg()),new B.d(A.v("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bUh()),new B.d(A.v("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bUs()),new B.d(A.v("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUD()),new B.d(A.v("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUO()),new B.d(A.v("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUZ()),new B.d(A.v("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bV_()),new B.d(A.v(y.a),new A.bV0()),new B.d(A.v("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bV1()),new B.d(A.v("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bV2()),new B.d(A.v("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUi()),new B.d(A.v("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUj()),new B.d(A.v("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bUk()),new B.d(A.v("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUl()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUm()),new B.d(A.v("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUn()),new B.d(A.v("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bUo()),new B.d(A.v("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bUp()),new B.d(A.v("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUq()),new B.d(A.v("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUr()),new B.d(A.v("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bUt()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUu()),new B.d(A.v("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bUv()),new B.d(A.v("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUw()),new B.d(A.v("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUx()),new B.d(A.v("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUy()),new B.d(A.v("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUz()),new B.d(A.v("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUA()),new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUB()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUC()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUE()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bUF()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUG()),new B.d(A.v("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUH()),new B.d(A.v("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUI()),new B.d(A.v("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bUJ()),new B.d(A.v("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bUK()),new B.d(A.v("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bUL()),new B.d(A.v("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bUM()),new B.d(A.v("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bUN()),new B.d(A.v("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUP()),new B.d(A.v("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bUQ()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bUR()),new B.d(A.v("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUS()),new B.d(A.v("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bUT()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bUU()),new B.d(A.v("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bUV()),new B.d(A.v("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bUW()),new B.d(A.v("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bUX()),new B.d(A.v("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bUY())],B.a4("F<+(cV,i(e_))>")))
w($,"eOQ","dFE",()=>A.v("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eOB","dFt",()=>A.v("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eOA","dFs",()=>A.v("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eOF","dFw",()=>A.v("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eOM","d5E",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eOG","dFx",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eOC","dFu",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eOy","dFr",()=>A.v(y.a))
w($,"eON","cWo",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eOw","dFp",()=>A.v("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eOY","dFL",()=>C.b.aW(C.c.bW("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bWn()).iw(0))
w($,"eOU","dFH",()=>A.v("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eOT","dFG",()=>A.v("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eP_","dFN",()=>A.v("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eOX","dFK",()=>A.v("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eOW","dFJ",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eOV","dFI",()=>A.v("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eOZ","dFM",()=>A.v("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"ePB","dGo",()=>A.v("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eRL","dIp",()=>A.v("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"ePm","dG9",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQ6","dGS",()=>A.v("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eSz","dJb",()=>A.v("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"ePy","dGl",()=>A.v("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eQt","dHc",()=>A.v("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eR2","dHJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eRX","dIA",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eRW","dIz",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"ePg","dG3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eQh","dH1",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eSH","dJj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eSo","dJ1",()=>A.v("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"ePM","dGy",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"ePC","dGp",()=>A.v("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eQI","d5L",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eRI","dIm",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSK","dJm",()=>A.v("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eRM","dIq",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQP","dHw",()=>A.v("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eSW","dJy",()=>A.v("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eSB","dJd",()=>A.v("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRh","dHW",()=>A.v("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"ePG","dGt",()=>A.v("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"ePJ","dGw",()=>A.v("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eQ7","dGT",()=>A.v("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eSk","dIY",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eRU","dIx",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eRV","dIy",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"ePU","dGG",()=>A.v("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eR_","dHH",()=>A.v("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eQx","dHg",()=>A.v("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eQ_","dGM",()=>A.v("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eS_","dID",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eRz","dId",()=>A.v("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eSX","dJz",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eSV","dJx",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"ePP","dGB",()=>A.v("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eQA","dHj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eSw","dJ8",()=>A.v("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eQW","dHD",()=>A.v("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"ePS","dGE",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eP9","dFX",()=>A.v("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePz","dGm",()=>A.v("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQj","dH3",()=>A.v("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eSb","dIP",()=>A.v(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eS6","dIK",()=>A.v("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"ePW","dGI",()=>A.v("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eQK","dHr",()=>A.v("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eST","dJv",()=>A.v("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"ePd","dG0",()=>A.v("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eRJ","dIn",()=>A.v("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eR8","dHO",()=>A.v("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eQE","dHn",()=>A.v("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"ePp","dGc",()=>A.v("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eSc","dIQ",()=>A.v("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eRb","dHR",()=>A.v("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eSO","dJq",()=>A.v("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eQR","dHy",()=>A.v("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQO","dHv",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eSs","dJ5",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eT_","dJC",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eRH","dIl",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eQG","dHo",()=>A.v("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"ePH","dGu",()=>A.v("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eQv","dHe",()=>A.v("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eRw","dIa",()=>A.v("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eRD","dIh",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eS4","dII",()=>A.v("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eQ2","dGO",()=>A.v("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eR6","dHN",()=>A.v("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eQs","dHb",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eSr","dJ4",()=>A.v("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eSS","dJu",()=>A.v("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eSR","dJt",()=>A.v("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"ePn","dGa",()=>A.v("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eQB","dHk",()=>A.v("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eQJ","dHq",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.v("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eQy","dHh",()=>A.v("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eQw","dHf",()=>A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eR0","d5M",()=>B.c([A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.v("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.v("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.v("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.v("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.v("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.v("\\b\\d (?:nil|to nothing|all)\\W*$"),A.v("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.v("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.v("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.v("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.v("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.v("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.v("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.v("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.v("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.v("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.v("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.v("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.v("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.v("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.v("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.v("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.v("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.v("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.v("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a4("F<cV>")))
w($,"ePu","dGh",()=>B.c([A.v("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.v("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.v("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.v("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.v("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.v("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.v("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a4("F<cV>")))
w($,"eQu","dHd",()=>A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eRl","dI_",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRG","dIk",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eSQ","dJs",()=>A.v("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eRy","dIc",()=>A.v("\\b(?:each|per|a head|apiece)\\b"))
w($,"eQc","dGX",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQZ","dHG",()=>A.v("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eP5","dFT",()=>A.v("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eQL","dHs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eSx","dJ9",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eRN","dIr",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eSI","dJk",()=>A.v("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eT1","dJE",()=>A.v("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eT0","dJD",()=>A.v("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eSU","dJw",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eSY","dJA",()=>A.v("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eS7","dIL",()=>A.v("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eSh","dIV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eQo","dH7",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eS8","dIM",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eQa","d5I",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eQ5","dGR",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"ePF","dGs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eQU","dHB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSj","dIX",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSJ","dJl",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSu","dJ6",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eSN","dJp",()=>A.v("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"ePN","dGz",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"ePK","dGx",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSP","dJr",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eP2","dFQ",()=>A.v("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eQS","dHz",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQT","dHA",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eSl","dIZ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eQQ","dHx",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eP6","dFU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eSg","dIU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eRn","dI1",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eRQ","d5P",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRO","dIs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eS9","dIN",()=>A.v("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eRE","dIi",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eRK","dIo",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eSp","dJ2",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eQY","dHF",()=>A.v("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eRj","dHY",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eRg","dHV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eRR","dIu",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePZ","dGL",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eRx","dIb",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eP0","dFO",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eP8","dFW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQz","dHi",()=>A.v("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"ePA","dGn",()=>A.v("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"ePc","dG_",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eQd","dGY",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eS0","dIE",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQn","d5J",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSt","d5Q",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"ePh","dG4",()=>A.v("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"ePe","dG1",()=>A.v("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eQC","dHl",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eQ0","d5H",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eR1","dHI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"ePl","dG8",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eSG","dJi",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eSq","dJ3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSF","dJh",()=>A.v("^(?:electric|gas|heating|power|energy)"))
w($,"eP7","dFV",()=>A.v("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQ3","dGP",()=>A.v("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eR7","d5N",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSL","dJn",()=>A.v("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePi","dG5",()=>A.v("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eR3","dHK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"ePY","dGK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eQ1","dGN",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eSM","dJo",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eR5","dHM",()=>A.v("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eQp","dH8",()=>A.v("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eRY","dIB",()=>A.v("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"ePO","dGA",()=>A.v("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eRB","dIf",()=>A.v("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eRe","d5O",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eQH","dHp",()=>A.v("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eP4","dFS",()=>A.v("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"ePb","dFZ",()=>A.v("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eRo","dI2",()=>A.v("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eQr","dHa",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"ePa","dFY",()=>A.v("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"ePL","d5G",()=>A.v("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eSm","dJ_",()=>A.v("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"ePq","dGd",()=>A.v("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"ePD","dGq",()=>A.v("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"ePE","dGr",()=>A.v("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eRF","dIj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eRt","dI7",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eRr","dI5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRi","dHX",()=>A.v("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eQ9","dGV",()=>A.v("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQb","dGW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eSZ","dJB",()=>A.v("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eR4","dHL",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eSf","dIT",()=>A.v("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eP1","dFP",()=>A.v("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eRf","dHU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"ePx","dGk",()=>A.v("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"ePI","dGv",()=>A.v("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eSa","dIO",()=>A.v("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eRm","dI0",()=>A.v("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eP3","dFR",()=>A.v("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eQN","dHu",()=>A.v("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eSi","dIW",()=>A.v("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eSE","dJg",()=>A.v("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eRp","dI3",()=>A.v("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eQe","dGZ",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eSd","dIR",()=>A.v("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"ePs","dGf",()=>A.v("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"ePR","dGD",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"ePT","dGF",()=>A.v("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eQV","dHC",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eS2","dIG",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eQi","dH2",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"ePv","dGi",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePX","dGJ",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"ePw","dGj",()=>A.v("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eS1","dIF",()=>A.v("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eRS","dIv",()=>A.v("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eSA","dJc",()=>A.v("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eSD","dJf",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eQX","dHE",()=>A.v("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eQF","d5K",()=>A.v("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eRP","dIt",()=>A.v("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eSv","dJ7",()=>A.v("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eRT","dIw",()=>A.v("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"ePo","dGb",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQ8","dGU",()=>A.v("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQg","dH0",()=>A.v("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eRu","dI8",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eRk","dHZ",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"ePQ","dGC",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eS5","dIJ",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eRA","dIe",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eRC","dIg",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"ePr","dGe",()=>A.v("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eQm","dH6",()=>A.v("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eRs","dI6",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eS3","dIH",()=>A.v("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQf","dH_",()=>A.v("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"ePt","dGg",()=>A.v("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eRZ","dIC",()=>A.v("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eQk","dH4",()=>A.v("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eRv","dI9",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.ecX,D.euY,D.enQ,D.efH,D.eaZ,D.ed4,D.eiI,D.eAc,D.enM,D.eqx,D.eBe,D.epO,D.emN,D.efj,D.epu,D.emS,D.ek_,D.e52,D.eez,D.erd],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.d(A.v(q+o.a+"\\W*$"),o.b))}m.push(new B.d(A.v("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.v("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.v("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.v("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.d(A.v("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eSe","dIS",()=>A.v("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eQ4","dGQ",()=>A.v("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eQl","dH5",()=>A.v("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eRq","dI4",()=>A.v("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eRc","dHS",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eRd","dHT",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eR9","dHP",()=>A.v("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eQq","dH9",()=>A.v("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eSC","dJe",()=>A.v("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eSn","dJ0",()=>A.v("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"ePk","dG7",()=>A.v("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eQD","dHm",()=>A.v("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"ePV","dGH",()=>A.v("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eSy","dJa",()=>A.v("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eQM","dHt",()=>A.v("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"ePf","dG2",()=>A.v("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"ePj","dG6",()=>A.v("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eRa","dHQ",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eTc","dJO",()=>A.v("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eUJ","d5Z",()=>A.v("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eTN","dKl",()=>A.v("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eU3","d5U",()=>A.v("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eTU","d5T",()=>A.v("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eTw","cWp",()=>A.v("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eUP","dLe",()=>A.v("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eTt","dK3",()=>A.v("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eU7","dKE",()=>A.v("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eUy","dL1",()=>A.v("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eUR","dLg",()=>A.v("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eTD","d5S",()=>A.v("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eT3","dJG",()=>A.v("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eUj","dKO",()=>A.v("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eTK","dKi",()=>A.v("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eTu","dK4",()=>A.v("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eTV","dKs",()=>A.v("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eUw","dL_",()=>A.v("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eTP","dKn",()=>A.v("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eU9","d5V",()=>A.v("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eUK","dLa",()=>A.v("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eTg","dJS",()=>A.v("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eTI","dKg",()=>A.v("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eUp","dKU",()=>A.v("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eTr","dK1",()=>A.v("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eUU","dLj",()=>A.v("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eTe","dJQ",()=>A.v("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eTX","dKu",()=>A.v("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eTk","dJW",()=>A.v("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eUW","dLl",()=>A.v("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eTC","dKb",()=>A.v("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eTs","dK2",()=>A.v("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eTR","dKp",()=>A.v("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eV_","dLp",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eUZ","dLo",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eU1","dKz",()=>A.v("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eTJ","dKh",()=>A.v("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eTE","dKc",()=>A.v("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eUI","d5Y",()=>A.v("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eUm","dKR",()=>A.v("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eU8","dKF",()=>A.v("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eTL","dKj",()=>A.v("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eUu","dKY",()=>A.v("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eTx","dK6",()=>A.v("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eUV","dLk",()=>A.v("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eUa","dKG",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eT8","dJL",()=>A.v("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eTT","dKr",()=>A.v("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eTA","dK9",()=>A.v("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eTi","dJU",()=>A.v("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eUb","dKH",()=>A.v("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eT2","dJF",()=>A.v("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eUQ","dLf",()=>A.v("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eUl","dKQ",()=>A.v("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eU4","dKB",()=>A.v("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eTY","dKv",()=>A.v("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eUC","dL5",()=>A.v("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eUS","dLh",()=>A.v("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eUG","d5X",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eU0","dKy",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eTf","dJR",()=>A.v("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eTh","dJT",()=>A.v("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eUv","dKZ",()=>A.v("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eUh","dKM",()=>A.v("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eUg","dKL",()=>A.v("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eTB","dKa",()=>A.v("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eUz","dL2",()=>B.c([A.v("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.v("\\d # (?:a|per) head\\W*$"),A.v("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.v("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.v("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.v("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.v("\\bfound .* in # my "),A.v("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.v("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.v("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.v("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.v("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.v("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.v("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bice # cream\\b|^\\W*paid # with \\d"),A.v("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:first|second|third) class # ticket\\b"),A.v("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.v("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.v("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.v("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.v("\\bless than # (?:usual|normal|before)\\W*$"),A.v("\\bblack # friday\\b"),A.v("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.v("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.v("^\\W*size \\d+ # [a-z]"),A.v("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.v("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.v("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.v("\\blast (?:night|week|weekend)'?s # [a-z]"),A.v("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.v("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.v("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.v("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.v("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.v("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bthe day after # tomorrow\\b"),A.v("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category for # (?:it|that|this|them)\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.v("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.v("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.v("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.v("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.v("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.v("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.v("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.v("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.v("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.v("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.v("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.v("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.v("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.v("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.v("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.v("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.v("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.v("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.v("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.v("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.v("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.v("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.v("^\\W*half (?:of )?(?:the )?# "),A.v("\\bcategory for # (?:it|that)\\W*$"),A.v("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.v("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.v("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.v("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a4("F<cV>")))
w($,"eUf","dKK",()=>A.v("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eTz","dK8",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eUF","dL8",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eTH","dKf",()=>A.v("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eUA","dL3",()=>A.v("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eU2","dKA",()=>A.v("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eUT","dLi",()=>A.v("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eTq","dK0",()=>A.v("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eTd","dJP",()=>A.v("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eTy","dK7",()=>A.v("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eUc","dKI",()=>A.v("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eUH","dL9",()=>A.v("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eTF","dKd",()=>A.v("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eTG","dKe",()=>A.v("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eTj","dJV",()=>A.v("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eTM","dKk",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eUi","dKN",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eU6","dKD",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eTS","dKq",()=>A.v("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eTQ","dKo",()=>A.v("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eTW","dKt",()=>A.v("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eUM","dLc",()=>A.v("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eUB","dL4",()=>A.v("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eT7","dJK",()=>A.v("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eUs","d5W",()=>A.v("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eUx","dL0",()=>A.v("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eTa","dJM",()=>A.v("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eUq","dKV",()=>A.v("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eTp","a3j",()=>B.b("\\d",!0,!1))
w($,"eUN","dLd",()=>A.v("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eTl","dJX",()=>A.v("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eT9","d5R",()=>A.v("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eU_","dKx",()=>A.v("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eUO","d6_",()=>A.v("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eT6","dJJ",()=>A.v("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eUE","dL7",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eUD","dL6",()=>A.v("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eTb","dJN",()=>A.v("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eUk","dKP",()=>A.v("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eUe","cWq",()=>A.v("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eTo","dK_",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eUr","dKW",()=>A.v("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eT5","dJI",()=>A.v("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eT4","dJH",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eUt","dKX",()=>A.v("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eUL","dLb",()=>A.v("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eUd","dKJ",()=>A.v("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eTZ","dKw",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eTv","dK5",()=>A.v("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eUY","dLn",()=>A.v("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eUX","dLm",()=>A.v("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eTm","dJY",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eTn","dJZ",()=>A.v("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eUo","dKT",()=>A.v("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eTO","dKm",()=>A.v("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eU5","dKC",()=>A.v("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eUn","dKS",()=>A.v("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eVv","ayk",()=>A.v("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eVH","dLX",()=>A.v("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eVz","dLQ",()=>A.v("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eVu","dLM",()=>A.v("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eVx","dLO",()=>A.v("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eVA","dLR",()=>A.v("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eVB","dLS",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eVG","dLW",()=>A.v("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eVF","dLV",()=>A.v("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eVC","dLT",()=>A.v("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eVy","dLP",()=>A.v("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eVI","dLY",()=>A.v("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eVD","d62",()=>A.v("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eVE","dLU",()=>A.v("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eVw","dLN",()=>A.v("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"eq4","q0",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"er3","axQ",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"eqW","dmr",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"eqs","dm3",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"er4","dmx",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"eqR","dmm",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"eqh","dlU",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"eqV","dmq",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"eqf","d37",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"eqI","dmg",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"eqM","dmj",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"equ","dm5",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"eqp","dm0",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"eqv","dm6",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"eqc","dlS",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"eqe","dlT",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"eqH","dmf",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"eqk","dlX",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"eqw","d39",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"eqU","dmp",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"eqK","a2W",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"eqY","dms",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"eqF","dmd",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"eqZ","dmt",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1))
w($,"eqO","dmk",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"eqL","dmi",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"eqd","d36",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"eql","dlY",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"eqi","dlV",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"eq5","cVz",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"er0","dmv",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"eq2","dlM",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"eqo","dm_",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"er2","dmw",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"eqr","dm2",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"eqq","dm1",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"er_","dmu",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"eq1","d34",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"eqC","cVA",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"eqB","dmb",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cVA().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"eqA","dma",()=>B.b($.cVA().a+"\\W*$",!1,!1))
w($,"eqS","dmn",()=>A.v("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"eqn","dlZ",()=>A.v("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"eqX","d3c",()=>A.v("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"eqx","dm7",()=>A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"eq6","dlO",()=>A.v("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"eqN","d3a",()=>A.v("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"er1","cVC",()=>A.v("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"eqT","dmo",()=>A.v("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"eqP","dml",()=>A.v("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"eqG","dme",()=>A.v("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"eqj","dlW",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"eq3","dlN",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"eqy","dm8",()=>A.v("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"eqE","dmc",()=>A.v("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"eqD","cVB",()=>A.v("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"eqm","d38",()=>A.v("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"eqz","dm9",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"eq7","dlP",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"eqJ","dmh",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"eqa","d35",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"eq9","dlQ",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"eqg","lg",()=>B.b("\\d",!0,!1))
w($,"eq8","axP",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"eqb","dlR",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"eqt","dm4",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"eqQ","d3b",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"f2n","a3n",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eY_","cWv",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"f4V","dUI",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"faG","Fn",()=>new A.cDF().$0())
w($,"faD","dZB",()=>{var v=$.Fn().gcj()
return v.cb(v,0,new A.cDx(),x.S)})
w($,"faE","dZC",()=>{var v,u,t=B.D(B.a4("cV"),x.N)
for(v=D.dIP.gdq(),v=v.gI(v);v.k();){u=v.gu()
t.p(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"faA","dZz",()=>H.d1w("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"faB","j7",()=>H.d1w("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"faC","dZA",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"faF","dZD",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"faI","d7m",()=>{var v,u="kr",t=x.N
t=B.io($.d6Z(),t,t)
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
t.C(0,E.dB("USD",B.c(["american"],v),F.eh,C.bo))
t.C(0,E.dB("AUD",B.c(["australian","aussie"],v),F.eh,C.bo))
t.C(0,E.dB("CAD",B.c(["canadian"],v),F.eh,C.bo))
t.C(0,E.dB("HKD",B.c(["hong kong"],v),F.eh,C.bo))
t.C(0,E.dB("NZD",B.c(["new zealand","kiwi"],v),F.eh,C.bo))
t.C(0,E.dB("SGD",B.c(["singapore"],v),F.eh,C.bo))
t.C(0,E.dB("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bo))
t.C(0,E.dB("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bo))
t.C(0,E.dB("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bo))
t.C(0,E.dB("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bo))
t.C(0,E.dB("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bo))
t.C(0,E.dB("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bo))
t.C(0,E.dB("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bo))
t.C(0,E.dB("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bo))
t.C(0,E.dB("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bo))
t.C(0,E.dB("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bo))
t.C(0,E.dB("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bo))
t.C(0,E.dB("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bo))
t.C(0,E.dB("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bo))
t.C(0,E.dB("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bo))
t.C(0,E.dB("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bo))
t.C(0,E.dB("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bo))
t.C(0,E.dB("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bo))
t.C(0,E.dB("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bo))
t.C(0,E.dB("THB",B.c(["thai"],v),B.c(["baht"],v),C.bo))
t.C(0,E.dB("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bo))
t.C(0,E.dB("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bo))
t.p(0,"euro","EUR")
t.p(0,"euros","EUR")
t.p(0,"\u20ac","EUR")
return t})})()};
(a=>{a["Y62efhtAusxEiM6ooT2KVQolbmA="]=a.current})($__dart_deferred_initializers__);