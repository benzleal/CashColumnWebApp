((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zx(d){var w,v,u,t=B.b("^\\d+",!0,!1).p(d),s=d.split(" ")
if(s.length===2){w=B.ar(s[0],null)
v=D.Wl.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.Wl.h(0,d)
else{w=t.b[0]
w.toString
u=B.ar(w,null)}return u!=null&&u>=1&&u<=31?u:null},
qX(d,e,f){var w=B.ak(B.av(d,e+1,0,0,0,0,0))
return B.av(d,e,f>w?w:f,0,0,0,0)},
cUl(d,e){var w=B.av(B.T(d),B.X(d),B.ak(d),0,0,0,0),v=A.qX(B.T(d),B.X(d),e)
return v.eF(w)?A.qX(B.T(d),B.X(d)+1,e):v},
e9b(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.awR()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).p(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.av(B.ar(w,null),12,31,0,0,0,0)}v=D.hb.h(0,w[1])
v.toString
w=w[2]
u=B.aX(w==null?"":w,null)
if(u==null)u=v<B.X(e)?B.T(e)+1:B.T(e)
return B.av(u,v+1,0,0,0,0,0)},
a1q(d,e,f){var w,v,u,t,s=B.av(B.T(e),B.X(e),B.ak(e),0,0,0,0)
A.e63(d,s)
w=new A.cvp(s)
v=new A.cvQ()
d.bR(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.cvq(v))
d.bR(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.cvr(v))
d.bR(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.cvs(v))
d.bR(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.cvD(v,w,s))
d.bR(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cvG(s,v))
d.bR(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.cvH(v,w,s))
d.bR(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.cvI(v,s))
d.bR(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.cvJ(v))
d.bR(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.cvK(v))
d.bR(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.cvL(v))
d.bR(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cvM(v,s))
d.bR(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.cvt(s,v))
d.bR(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.cvu(v))
d.bR(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.cvv(v))
if(!C.c.B(d.a,new A.cvw())){u=new A.cvP(d)
d.bR(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.cvx(u,v,w,s))
d.bR(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.awR()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cvy(s,w,u,v))}d.bR(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.cvz(v))
d.bR(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.cvA(s,v))
u=new A.cvN(w,s,v)
t=$.awR()
d.bR(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cvB(u))
d.bR(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cvC(u))
d.bR(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.cvE(u))
d.bR(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cvF(s,v,w))},
e63(d,e){var w,v=new A.cq5(e),u=new A.cqf(e),t=new A.cql(e)
d.bR(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.cor())
w=new A.cpX(v,e)
d.bR(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cos(w))
d.bR(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cot(w))
d.bR(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.coE(w))
d.bR(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.coP(w))
d.bR(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cp_(w))
w=$.awR()
d.bR(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.cpa(v,t))
d.bR(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.cpl(v,t))
d.bR(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.cpw(v,u))
d.bR(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.cpH(v,u))
d.bR(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.cpR(v,new A.cqe()))
D.dEc.aN(0,new A.cou(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bR(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cov(e))
d.bR(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.cow())
v=new A.cpS()
d.bR(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cox(e,v))
d.bR(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.coy(v))
d.bR(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.coz(e,v))},
cvp:function cvp(d){this.a=d},
cvQ:function cvQ(){},
cvR:function cvR(){},
cvq:function cvq(d){this.a=d},
cvr:function cvr(d){this.a=d},
cvs:function cvs(d){this.a=d},
cvD:function cvD(d,e,f){this.a=d
this.b=e
this.c=f},
cvG:function cvG(d,e){this.a=d
this.b=e},
cvH:function cvH(d,e,f){this.a=d
this.b=e
this.c=f},
cvI:function cvI(d,e){this.a=d
this.b=e},
cvJ:function cvJ(d){this.a=d},
cvK:function cvK(d){this.a=d},
cvL:function cvL(d){this.a=d},
cvM:function cvM(d,e){this.a=d
this.b=e},
cvt:function cvt(d,e){this.a=d
this.b=e},
cvu:function cvu(d){this.a=d},
cvv:function cvv(d){this.a=d},
cvw:function cvw(){},
cvP:function cvP(d){this.a=d},
cvx:function cvx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvy:function cvy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cvz:function cvz(d){this.a=d},
cvA:function cvA(d,e){this.a=d
this.b=e},
cvN:function cvN(d,e,f){this.a=d
this.b=e
this.c=f},
cvO:function cvO(d){this.a=d},
cvB:function cvB(d){this.a=d},
cvC:function cvC(d){this.a=d},
cvE:function cvE(d){this.a=d},
cvF:function cvF(d,e,f){this.a=d
this.b=e
this.c=f},
cq5:function cq5(d){this.a=d},
cqa:function cqa(){},
cqf:function cqf(d){this.a=d},
cql:function cql(d){this.a=d},
cor:function cor(){},
coe:function coe(){},
cpX:function cpX(d,e){this.a=d
this.b=e},
cos:function cos(d){this.a=d},
cot:function cot(d){this.a=d},
coE:function coE(d){this.a=d},
coP:function coP(d){this.a=d},
cp_:function cp_(d){this.a=d},
cpa:function cpa(d,e){this.a=d
this.b=e},
cpl:function cpl(d,e){this.a=d
this.b=e},
cpw:function cpw(d,e){this.a=d
this.b=e},
cpH:function cpH(d,e){this.a=d
this.b=e},
cqe:function cqe(){},
cpR:function cpR(d,e){this.a=d
this.b=e},
cou:function cou(d,e,f){this.a=d
this.b=e
this.c=f},
cod:function cod(d,e){this.a=d
this.b=e},
cov:function cov(d){this.a=d},
cow:function cow(){},
coc:function coc(){},
cpS:function cpS(){},
cox:function cox(d,e){this.a=d
this.b=e},
coy:function coy(d){this.a=d},
coz:function coz(d,e){this.a=d
this.b=e},
d84(d){return new B.ic(A.e3S(d),x.D)},
e3S(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$d84(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.b.bM(w,"'s")?3:4
break
case 3:v=5
return e.b=C.b.O(w,0,w.length-2),1
case 5:case 4:v=C.b.bM(w,"s'")?6:7
break
case 6:v=8
return e.b=C.b.O(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.b.bM(w,"s")&&!C.b.bM(w,"ss")?9:11
break
case 9:v=12
return e.b=C.b.O(w,0,s-1),1
case 12:v=C.b.bM(w,"es")?13:14
break
case 13:v=15
return e.b=C.b.O(w,0,s-2),1
case 15:case 14:v=C.b.bM(w,"ies")?16:17
break
case 16:v=18
return e.b=C.b.O(w,0,s-3)+"y",1
case 18:case 17:v=10
break
case 11:v=s>2?19:20
break
case 19:v=21
return e.b=w+"s",1
case 21:case 20:case 10:return 0
case 1:return e.c=t.at(-1),3}}}},
Lo(d){var w,v,u
for(w=new B.mi(A.d84(d).a());w.k();){v=w.b
u=$.EI().h(0,v)
if(u!=null)return u}return null},
dG(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.ak){++w
continue}u=Math.min($.dPn(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.c.b0(a0,w,w+u)
if(C.c.B(m,new A.cvT()))break A
l=B.y(m).i("as<1,i>")
k=new B.as(m,new A.cvU(),l).aa(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.Z))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.c.gE(m)
i=i.a===D.ak&&$.iT().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.c.gE(m)
i=$.EI().h(0,"birthday card")
i.toString
n=new A.q0(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.c.gE(m)
i=$.EI().h(0,"superdrug")
i.toString
n=new A.q0(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.Lo(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.Lo(k)
if(f==null)break A
e=new B.as(m,new A.cvV(),l).aa(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.q0(w,u,k,B.fT(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.e58(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
e58(d,e){var w,v
if(d.a===D.ak&&$.iT().j(0,d.c))return null
w=d.c
v=$.e5g.cH(w,new A.cjo(w))
return v==null?null:new A.q0(e,1,w,d.b,v)},
d8O(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.d8O(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.b.a5(d,v)===C.b.a5(e,v):C.b.a5(d,v)===C.b.a5(e,w)},
oc(d,e,f){return new A.DC(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
d0M(d){var w=B.D(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.b.W(B.D(w,v," "))},
dTb(d){var w=d.length
return w>3&&C.b.bM(d,"s")&&!C.b.bM(d,"ss")?C.b.O(d,0,w-1):d},
x5(d){var w=C.b.c6(A.d0M(d),B.b("\\s+",!0,!1))
return new B.as(w,A.da4(),B.y(w).i("as<1,i>")).aa(0," ")},
FT(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.y(d).i("n<1>")
v=w.i("u.E")
u=B.v(new B.n(d,new A.aFr(),w),v)
t=B.v(new B.n(d,new A.aFs(),w),v)
w=new A.aFu()
v=new A.aFv()
if(t.length!==0){s=C.c.gE(t)
if(u.length===0)return s
r=A.d0N(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.c.gE(w)===B.a1(r.e.a)&&D.eAi.j(0,C.c.gE(w))||D.ezA.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d0N(u)
if(v.$1(r))v=C.c.B(u,w)||C.c.B(e,new A.aFt())
else v=!1
if(v){w=B.a1(new B.n(u,w,B.y(u).i("n<1>")))
return w==null?r:w}return r},
d0N(d){var w=B.y(d).i("n<1>"),v=new B.n(d,new A.aFn(),w)
if(!v.ga2(0))return v.gE(0)
w=B.a1(new B.n(d,new A.aFo(),w))
return w==null?C.c.gE(d):w},
q0:function q0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cvT:function cvT(){},
cvU:function cvU(){},
cvV:function cvV(){},
cjo:function cjo(d){this.a=d},
DC:function DC(d,e,f){this.a=d
this.b=e
this.c=f},
aFl:function aFl(d){this.a=d
this.b=$},
aFm:function aFm(){},
aFw:function aFw(d){this.a=d},
aFx:function aFx(d){this.a=d},
aFy:function aFy(d){this.a=d},
aFp:function aFp(d,e){this.a=d
this.b=e},
aFq:function aFq(d){this.a=d},
aFr:function aFr(){},
aFs:function aFs(){},
aFu:function aFu(){},
aFv:function aFv(){},
aFt:function aFt(){},
aFn:function aFn(){},
aFo:function aFo(){},
e6B(d){var w,v,u,t,s,r,q,p=d.h(0,2)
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
return p}}if(w<=12)t=$.da2&&v<=12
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
return"on "+C.cc[s-1]+" "+r+p+q},
da3(d){var w,v,u,t=null,s=B.aq(B.aq(d,$.dMb(),A.e9c(),t),$.dNL(),new A.cvX(),t),r=$.dDt(),q=B.aq(B.aq(B.aq(B.D(s,r,"a hundred"),$.dGl(),new A.cvY(),t),$.dIT(),new A.cvZ(),t),$.dJo(),new A.cw_(),t)
for(s=$.dCJ(),r=s.length,w=0;w<s.length;s.length===r||(0,B.q)(s),++w){v=s[w]
q=B.D(q,v.a,v.b)}for(s=$.dKK(),r=s.length,w=0;w<s.length;s.length===r||(0,B.q)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.aq(q,u.a,new A.cw0(v),t)}return q},
cvX:function cvX(){},
cvY:function cvY(){},
cvZ:function cvZ(){},
cw_:function cw_(){},
cw0:function cw0(d){this.a=d},
cPM(d){var w=J.LX(d)
C.c.cE(w,new A.aFA())
return new B.as(w,B.avx(),B.y(w).i("as<1,i>")).aa(0,"|")},
x6(d){return B.b(d,!1,!1)},
cPN(d){var w=B.b("\\s+",!0,!1),v=B.D(d.toLowerCase(),w," ")
w=D.zd.h(0,v)
return w==null?$.awc().h(0,v):w},
d0Q(d){var w,v,u
if(d==null)return null
w=C.b.c6(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.qg.h(0,C.c.gE(w))
v.toString
if(w.length<2)return v
u=D.qg.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d0O(d){var w=B.d9(C.b.F(B.D(d,",","")," ","."))
return C.h.a7((w==null?0:w)*100)},
dTd(d){var w,v,u,t=$.dco().p(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.Lv(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cPN(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.Ya(u.b.test(w),v)},
d0P(d,e){var w=C.e.S(d,100)===0&&!E.cUe(E.Et(e).a)?0:2
return C.h.ar(d/100,w)+" dollars"},
d0R(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.aq(d,$.dcu(),new A.aFH(),t)
s.a=q
q=B.aq(q,$.dcp(),new A.aFI(),t)
s.a=q
w=new A.aFO(r)
q=B.aq(B.aq(q,$.cVz(),new A.aFJ(w),t),$.dcn(),new A.aFK(w),t)
s.a=q
q=B.aq(q,$.cVA(),new A.aFL(s,r),t)
s.a=q
q=B.aq(q,$.dcq(),new A.aFM(r),t)
s.a=q
v=$.dcr().p(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.Lv(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cPN(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.c.aO(r,new A.aFN()))return t
return new A.aFz(s.a,r)},
dTc(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bl(w,0,v),t=J.a_(u.a),u=u.b,s=new B.bX(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a2(B.aY())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bl(d,0,v),t=J.a_(v.a),v=v.b,s=new B.bX(t,v),r=J.am(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a2(B.aY())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bH(e.b,new A.aFC())
m=B.v(w,w.$ti.i("u.E"))
if(C.c.cw(m,0,new A.aFD(),x.S)===C.c.gT(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.q)(m),++l)m[l].ch=C.c.gT(u).a},
dTe(d,e){var w=A.d0R(e),v=w==null,u=v?null:w.a,t=d.aT(C.j,u==null?e:u,null).a
if(!v)w.GH(C.j,t)
return t},
aFz:function aFz(d,e){this.a=d
this.b=e},
aFA:function aFA(){},
aFH:function aFH(){},
aFI:function aFI(){},
aFO:function aFO(d){this.a=d},
aFJ:function aFJ(d){this.a=d},
aFK:function aFK(d){this.a=d},
aFL:function aFL(d,e){this.a=d
this.b=e},
aFM:function aFM(d){this.a=d},
aFN:function aFN(){},
aFE:function aFE(d){this.a=d},
aFF:function aFF(d){this.a=d},
aFG:function aFG(){},
aFB:function aFB(d){this.a=d},
aFC:function aFC(){},
aFD:function aFD(){},
zi(d,e,f,g){return new A.apR(d,e,f,g,B.c([],x.R),B.I(x.a))},
zj(d){return B.b(d,!1,!1)},
e0K(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.Z||u===D.bU||v.c==="and")return!1
if(u===D.ak){v=$.iT().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cSQ(d){return C.b.W(new B.as(B.c(d.b.split(" "),x.s),new A.c0w(),x.C).aa(0," "))},
L8(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.I(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.iT().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
e_y(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bR(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bEE())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).p(c5.gc_())
if(w!=null){v=B.aC(J.bH(c4.b,new A.bEF(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bH(u,new A.bEG())
s=B.v(t,t.$ti.i("u.E"))
if(s.length===0)return!1
A.e_A(c4,c5,s)
t=c5.gc_()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.b.W(C.b.F(B.D(t,r,""),$.cXZ(),""))
t=c5.a
r=B.y(t).i("n<1>")
p=B.v(new B.n(t,new A.bER(),r),r.i("u.E"))
t=B.y(s).i("n<1>")
o=B.aC(new B.n(s,new A.bEZ(),t))
if(o==null)o=C.c.gG(s)
r=c5.a
n=new A.yW(c4,u,r,"!!",!1)
m=new A.bF6(n)
l=new A.bF5(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.c.gG(r).a===D.ak){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.q)(j),++h){g=j[h]
if(g.a===D.ak)r.push(g)}f=c4.a.oZ(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dG(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.y(u))
e.pop()
C.c.cZ(e,new A.bF_())
c4.a7E(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.fa(p[p.length-2],n.mb(o))
a0=c4.fa(C.c.gG(p),n.mb(o))
if(d+a0===Math.abs(o.a)){v=o.aS()
v.db=null
v.bo(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bF0(d))}}if(A.e_x(c4,c5.gc_(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.e_z(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.c.gT(p)
a2=new A.bF7(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bF1(a2))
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
return l.$2(B.c([o],x.R),new A.bF2(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.fa(a1,D.ci)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bF3(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fa(a1,D.ci)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bF4(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).p(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.c.kH(c5.a,new A.bEH())
a7=n.Y3("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.q)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.b.a5(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.c.C(c4.f,u)
return!0}}a8=c4.fa(a1,D.ci)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bEI(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.fa(a1,D.ci)
return l.$2(B.c([o],x.R),new A.bEJ(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bEK(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bEL(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.fa(a1,D.ci)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bEM(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).p(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.ar(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bEN(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).p(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.ar(t,c3)
u=m.$1(C.b.O(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bEO(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).p(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.ar(u,c3)
return l.$2(B.c([o],x.R),new A.bEP(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bEQ(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bES(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).p(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bF8().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fa(a1,D.ci)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bET(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rC(q)
r=r==null?c3:r.b
if(t.p(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.L8(t)
r=B.c([a1,D.akJ,D.akG],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.q)(j),++h){g=j[h]
b5=!1
if(g.a===D.ak){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.yW(c4,u,r,"",!1).Y3(new A.pZ(r).gc_(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.c.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aC(new B.n(s,new A.bEU(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bEV(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aC(new B.n(s,new A.bEW(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bEX(p))}t=s.length
r=p.length
if(t===r){b8=B.E(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.q)(p),++h){a1=p[h]
c0=C.c.bA(c5.a,a1)
t=new A.pZ(C.c.b0(c5.a,b9,c0)).gc_()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.D(t,j,"")
j=$.cXZ()
c1=C.b.W(B.fT(t,j,"",0))
c2=new A.yW(c4,u,c5.a,"!!",!1).rC(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.q(0,C.c.gT(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b6<1>")
u=B.v(new B.b6(b8,u),u.i("u.E"))
return l.$2(u,new A.bEY(c4,b8,n))}return!1},
e_A(d,e,f){var w,v,u,t,s,r,q,p=new A.bFA(f)
e.bR(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bFs(d,p))
e.bR(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bFt(d,p))
w=B.y(f).i("n<1>")
v=B.v(new B.n(f,new A.bFu(),w),w.i("u.E"))
w=!1
if(v.length===1)if(C.c.gT(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gc_()
w=w.b.test(u)}if(w){t=C.c.du(e.a,new A.bFv())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.Z)++t
w=B.c([D.akI],x.U)
C.c.C(w,C.c.dB(e.a,t))
w.push(D.Fg)
for(u=C.c.gT(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oE(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bR(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bFw(f))
e.bR(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bFx())
e.bR(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bFy(f))
e.bR(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bFz())},
e_x(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bED(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.p(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bEm())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).p(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bEn())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).p(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bEo())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).p(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.p(B.D(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1).p(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.c([p,o],x.R),new A.bEv(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aC(J.bH(a5.b,new A.bEw(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bEx(a5,a8,b0))}if(a4!==1)return!1
n=C.c.gT(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).p(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bEy(a5,n,b0))}a4=$.dvJ()
if(a4.b.test(a7)&&a5.fa(n,D.ci)<Math.abs(a9.a))return!0
a4=J.bH(a5.b,new A.bEz())
l=B.v(a4,a4.$ti.i("u.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.c.cw(l,0,new A.bEA(),x.S)===a5.fa(n,D.ci)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.fa(n,b0.mb(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fa(n,b0.mb(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bEB(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bEC(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fa(n,D.ci)
if(i&&C.c.B(l,new A.bEp(k)))return!1
return b1.$2(l,new A.bEq(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bEr(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).p(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bEs(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).p(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fa(n,b0.mb(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bEt(k,f))}k=a5.fa(n,D.ci)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).p(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).p(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a1(new B.hV(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bEu(a7,k,e))},
e_z(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).p(a2)
if(a0==null)w=null
else{v=a1.a.giV()
u=a0.b[1]
u.toString
w=v.ni(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bF9(),B.y(a4).i("n<1>")),new A.bFa(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).p(a2)!=null){t=C.c.hM(a3.a,new A.bFb())
v=B.c([],x.U)
for(u=a3.a,u=B.bi(u,t+1,null,B.y(u).c),s=u.$ti,u=new B.b1(u,u.gt(0),s.i("b1<aN.E>")),s=s.i("aN.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.ak)v.push(r)}q=a1.a.oZ(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aS()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fw(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rC(a2)
o=v==null?null:B.aC(v.a)
v=B.v(a3.a,x.F)
n=new A.pZ(v)
v=a1.d
A.a1q(n,v,!1)
u=n.a
m=B.a1(new B.n(u,new A.bFf(),B.y(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aS()
u.db=null
u.oB(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bFg())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bFh(),B.y(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bFi())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).p(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rC(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bFj())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).p(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rC(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bFk())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.c.gG(a4).z==null)return a7.$2(B.c([C.c.gG(a4)],x.R),new A.bFl(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).p(a2)
if(g!=null&&C.c.aO(a4,new A.bFm())){f=C.c.cw(a4,0,new A.bFc(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bFd(a4,f,C.b.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.c.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bFe(e,Math.abs(u),Math.abs(v)))}return!1},
e_B(d,e){var w,v,u=new A.bFS(),t=new A.bFT(d,e)
e.bR(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bFG())
e.bR(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bFH())
e.bR(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bFI(u,t))
e.bR(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bFK(t,u))
e.bR(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bFL(t,d,u))
e.bR(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bFM(u,t))
e.bR(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bFN(u,d))
e.bR(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bFO(u,t))
w=e.a
if(new B.n(w,new A.bFP(),B.y(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gc_()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bR(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bFQ(w))
w=w.a
if(w!=null){e.bR(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bFR(t,d,w,u))
e.bR(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bFJ())}}},
dTn(d,e){var w=x.N,v=x.v
return new A.FZ(d,e,B.E(w,x.B),B.c([],x.s),C.j,B.E(w,v),B.E(w,v))},
l7(d){return d.length===0?d:d[0].toUpperCase()+C.b.a5(d,1)},
dTp(d){var w,v,u,t,s,r=A.df(d)
A.a1q(r,new B.ae(Date.now(),0,!1),!1)
w=A.FT(A.dG(r.a),r.a)
if(w!=null)return B.c([C.b.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uy(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.q)(u),++s)v.push(u[s].c)
return B.bi(v,0,B.d6(3,"count",x.S),x.N).dH(0)},
dTq(d){var w=A.df(d).a,v=A.FT(A.dG(w),w),u=v==null?null:B.a1(v.e.a)
return u==null?"":$.zT().h(0,u).a},
cPQ(d,e){if(e!=null&&A.x5(e.b)===A.x5(d.c))return""
return A.l7(B.D(d.d,"_"," "))},
uy(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.q)(d),++v){u=d[v]
if(u.a===D.ak){t=u.c
s=$.iT().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
dTo(d){var w=B.y(d).i("n<1>")
w=B.In(new B.n(d,new A.aGn(),w),3,w.i("u.E"))
w=B.ir(w,new A.aGo(),B.F(w).i("u.E"),x.N).aa(0," ")
return A.l7(B.D(w,"_"," "))},
apR:function apR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c1O:function c1O(d){this.a=d},
c1M:function c1M(d){this.a=d},
c1N:function c1N(){},
c1P:function c1P(){},
c1I:function c1I(d){this.a=d},
c1J:function c1J(){},
c1H:function c1H(d,e){this.a=d
this.b=e},
c1F:function c1F(){},
c1K:function c1K(){},
c1L:function c1L(d){this.a=d},
c1G:function c1G(d){this.a=d},
c2A:function c2A(d){this.a=d},
c2B:function c2B(){},
c2p:function c2p(d){this.a=d},
c2q:function c2q(){},
c2u:function c2u(){},
c2w:function c2w(){},
c2x:function c2x(){},
c0u:function c0u(){},
c0v:function c0v(){},
c2D:function c2D(){},
c2E:function c2E(){},
c2F:function c2F(){},
c2G:function c2G(){},
c2H:function c2H(d){this.a=d},
c_l:function c_l(){},
c_m:function c_m(){},
c0E:function c0E(){},
c0F:function c0F(){},
c0C:function c0C(){},
c0G:function c0G(){},
c0I:function c0I(d){this.a=d},
c0J:function c0J(){},
c0K:function c0K(){},
c0L:function c0L(d){this.a=d},
c0x:function c0x(){},
c0y:function c0y(){},
c0z:function c0z(){},
c0A:function c0A(){},
c0B:function c0B(){},
c1b:function c1b(d,e,f){this.a=d
this.b=e
this.c=f},
c19:function c19(d){this.a=d},
c1A:function c1A(d){this.a=d},
c1y:function c1y(){},
c1z:function c1z(){},
c1B:function c1B(){},
c1C:function c1C(d){this.a=d},
c1x:function c1x(){},
c1D:function c1D(){},
c1E:function c1E(){},
c0X:function c0X(){},
c0Y:function c0Y(){},
c0Q:function c0Q(){},
c0R:function c0R(){},
c0Z:function c0Z(){},
c15:function c15(){},
c17:function c17(){},
c0T:function c0T(){},
c0V:function c0V(d,e,f){this.a=d
this.b=e
this.c=f},
c0W:function c0W(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c1_:function c1_(d){this.a=d},
c10:function c10(){},
c11:function c11(){},
c0m:function c0m(){},
c0n:function c0n(){},
c0l:function c0l(){},
c0o:function c0o(){},
c0k:function c0k(){},
c0p:function c0p(){},
c0j:function c0j(){},
c_D:function c_D(d){this.a=d},
c_E:function c_E(){},
c_F:function c_F(d){this.a=d},
c_Q:function c_Q(){},
c_R:function c_R(){},
c_S:function c_S(){},
c_T:function c_T(){},
c_V:function c_V(d){this.a=d},
c_C:function c_C(){},
c_U:function c_U(){},
c_W:function c_W(){},
c1m:function c1m(){},
c1n:function c1n(){},
c1o:function c1o(){},
c1p:function c1p(){},
c_p:function c_p(d){this.a=d},
c_q:function c_q(){},
c_r:function c_r(){},
c_t:function c_t(){},
c_u:function c_u(d){this.a=d},
c0w:function c0w(){},
c21:function c21(){},
c22:function c22(){},
c23:function c23(){},
c1R:function c1R(d){this.a=d},
c1S:function c1S(d){this.a=d},
c1T:function c1T(){},
c2_:function c2_(){},
c20:function c20(){},
c1U:function c1U(){},
c1V:function c1V(){},
c1W:function c1W(){},
c1X:function c1X(){},
c1Y:function c1Y(){},
c1Z:function c1Z(){},
c1Q:function c1Q(d){this.a=d},
c_B:function c_B(d){this.a=d},
c04:function c04(){},
c05:function c05(){},
c06:function c06(){},
c0b:function c0b(){},
c0c:function c0c(){},
c0d:function c0d(){},
c0e:function c0e(d){this.a=d},
c0f:function c0f(){},
c27:function c27(){},
c28:function c28(){},
c1k:function c1k(){},
c2k:function c2k(d){this.a=d},
c2l:function c2l(d,e,f){this.a=d
this.b=e
this.c=f},
c2n:function c2n(d){this.a=d},
c29:function c29(){},
c2a:function c2a(d){this.a=d},
c2b:function c2b(d){this.a=d},
c2c:function c2c(d){this.a=d},
c2d:function c2d(d){this.a=d},
kp:function kp(d,e){this.a=d
this.b=e},
yW:function yW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bCS:function bCS(){},
bCf:function bCf(){},
bCg:function bCg(d){this.a=d},
bCh:function bCh(){},
bCi:function bCi(){},
bCj:function bCj(d){this.a=d},
bCk:function bCk(){},
bCw:function bCw(){},
bCx:function bCx(){},
bCy:function bCy(){},
bCJ:function bCJ(){},
bCK:function bCK(){},
bCL:function bCL(){},
bCM:function bCM(){},
bCN:function bCN(d){this.a=d},
bCO:function bCO(d){this.a=d},
bCP:function bCP(d){this.a=d},
bCQ:function bCQ(){},
bCz:function bCz(){},
bCe:function bCe(){},
bBT:function bBT(){},
bBU:function bBU(){},
bBV:function bBV(){},
bC4:function bC4(){},
bC5:function bC5(){},
bC6:function bC6(){},
bC7:function bC7(){},
bC8:function bC8(){},
bC9:function bC9(){},
bCa:function bCa(){},
bCs:function bCs(){},
bCt:function bCt(){},
bEE:function bEE(){},
bEF:function bEF(d){this.a=d},
bEG:function bEG(){},
bER:function bER(){},
bEZ:function bEZ(){},
bF6:function bF6(d){this.a=d},
bF8:function bF8(){},
bF5:function bF5(d,e){this.a=d
this.b=e},
bF_:function bF_(){},
bF0:function bF0(d){this.a=d},
bF7:function bF7(d,e,f){this.a=d
this.b=e
this.c=f},
bF1:function bF1(d){this.a=d},
bF2:function bF2(d,e,f){this.a=d
this.b=e
this.c=f},
bF3:function bF3(d){this.a=d},
bF4:function bF4(d){this.a=d},
bEH:function bEH(){},
bEI:function bEI(d){this.a=d},
bEJ:function bEJ(d){this.a=d},
bEK:function bEK(d){this.a=d},
bEL:function bEL(d){this.a=d},
bEM:function bEM(d,e){this.a=d
this.b=e},
bEN:function bEN(d,e,f){this.a=d
this.b=e
this.c=f},
bEO:function bEO(d){this.a=d},
bEP:function bEP(d){this.a=d},
bEQ:function bEQ(d){this.a=d},
bES:function bES(d){this.a=d},
bET:function bET(d){this.a=d},
bEU:function bEU(d,e,f){this.a=d
this.b=e
this.c=f},
bEV:function bEV(d,e,f){this.a=d
this.b=e
this.c=f},
bEW:function bEW(d){this.a=d},
bEX:function bEX(d){this.a=d},
bEY:function bEY(d,e,f){this.a=d
this.b=e
this.c=f},
bFA:function bFA(d){this.a=d},
bFs:function bFs(d,e){this.a=d
this.b=e},
bFq:function bFq(){},
bFr:function bFr(d,e){this.a=d
this.b=e},
bFt:function bFt(d,e){this.a=d
this.b=e},
bFp:function bFp(d){this.a=d},
bFu:function bFu(){},
bFv:function bFv(){},
bFw:function bFw(d){this.a=d},
bFx:function bFx(){},
bFy:function bFy(d){this.a=d},
bFo:function bFo(d){this.a=d},
bFz:function bFz(){},
bFn:function bFn(){},
bED:function bED(d){this.a=d},
bEm:function bEm(){},
bEn:function bEn(){},
bEo:function bEo(){},
bEv:function bEv(d,e,f){this.a=d
this.b=e
this.c=f},
bEw:function bEw(d,e,f){this.a=d
this.b=e
this.c=f},
bEx:function bEx(d,e,f){this.a=d
this.b=e
this.c=f},
bEy:function bEy(d,e,f){this.a=d
this.b=e
this.c=f},
bEz:function bEz(){},
bEA:function bEA(){},
bEB:function bEB(d){this.a=d},
bEC:function bEC(d){this.a=d},
bEp:function bEp(d){this.a=d},
bEq:function bEq(d,e){this.a=d
this.b=e},
bEr:function bEr(d){this.a=d},
bEs:function bEs(d){this.a=d},
bEt:function bEt(d,e){this.a=d
this.b=e},
bEu:function bEu(d,e,f){this.a=d
this.b=e
this.c=f},
bF9:function bF9(){},
bFa:function bFa(d){this.a=d},
bFb:function bFb(){},
bFf:function bFf(){},
bFg:function bFg(){},
bFh:function bFh(){},
bFi:function bFi(){},
bFj:function bFj(){},
bFk:function bFk(){},
bFl:function bFl(d){this.a=d},
bFm:function bFm(){},
bFc:function bFc(){},
bFd:function bFd(d,e,f){this.a=d
this.b=e
this.c=f},
bFe:function bFe(d,e,f){this.a=d
this.b=e
this.c=f},
bFS:function bFS(){},
bFT:function bFT(d,e){this.a=d
this.b=e},
bFU:function bFU(){},
bFG:function bFG(){},
bFH:function bFH(){},
bFI:function bFI(d,e){this.a=d
this.b=e},
bFK:function bFK(d,e){this.a=d
this.b=e},
bFL:function bFL(d,e,f){this.a=d
this.b=e
this.c=f},
bFF:function bFF(){},
bFM:function bFM(d,e){this.a=d
this.b=e},
bFE:function bFE(){},
bFN:function bFN(d,e){this.a=d
this.b=e},
bFD:function bFD(){},
bFO:function bFO(d,e){this.a=d
this.b=e},
bFC:function bFC(){},
bFP:function bFP(){},
bFQ:function bFQ(d){this.a=d},
bFB:function bFB(){},
bFR:function bFR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bFJ:function bFJ(){},
FZ:function FZ(d,e,f,g,h,i,j){var _=this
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
aGy:function aGy(){},
aGz:function aGz(){},
aGF:function aGF(){},
aGs:function aGs(d){this.a=d},
aGt:function aGt(d,e){this.a=d
this.b=e},
aGq:function aGq(d){this.a=d},
aGp:function aGp(d){this.a=d},
aGr:function aGr(){},
aGA:function aGA(){},
aGB:function aGB(){},
aGu:function aGu(){},
aGG:function aGG(){},
aGH:function aGH(){},
aGD:function aGD(d){this.a=d},
aGE:function aGE(d,e){this.a=d
this.b=e},
aGC:function aGC(){},
aGv:function aGv(){},
aGw:function aGw(){},
aGx:function aGx(d){this.a=d},
aGn:function aGn(){},
aGo:function aGo(){},
e_X(d){var w,v=null,u=$.dvV().b8(0,d),t=B.v(u,B.F(u).i("u.E"))
if(t.length===1){u=$.dvU()
u=u.b.test(d)}else u=!1
if(u)return C.c.gT(t).b[0]
if(t.length===1){u=$.dvT()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dvS().p(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.EI().ac(w))return v
u=$.dvW()
if(!u.b.test(d)&&A.dG(A.df(d).a).length!==0)return v
return A.d64(C.b.dg(d,C.c.gT(t).b.index,C.c.gT(t).gbp()," "))?C.c.gT(t).b[0]:v},
d64(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b8(0,d),w=new B.dE(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.D(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eBq.j(0,r[1])?1:0
r=B.bi(r,s,null,x.N)
w=$.dvX()
return r.aO(0,w.gbb(w))},
e0a(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.b.c6(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b8(0,t)
t=new B.dE(t.a,t.b,t.c)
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
return q}if(w.length!==v.length||!C.c.aO(w,A.e9d())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bl(w,0,x.N),u=J.a_(p.a),p=p.b,t=new B.bX(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a2(B.aY())
q.push(r.b+" "+v[r.a])}return C.c.aa(q,", ")},
d6e(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.Wi.h(0,C.b.O(u,0,2))
if(t==null){w=D.Wi.h(0,u[0])
w.toString
t=w}v=D.dBP.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
e0b(d,e){var w,v=$.dxq().p(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.ez1.j(0,w)&&J.a2i(d,new A.bUH(w))},
d6c(d,e){return C.c.B(d.a,new A.bUp(e))},
d6d(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bC(v)
break A}return w},
bC(d){var w=B.b("[^\\d.]",!1,!1)
w=B.d9(B.D(d,w,""))
return w==null?0:w},
e0d(d,e){var w=new A.bVB(),v=new A.bVA(w),u=d+" "+e,t=$.cYc(),s=!1
if(t.b.test(u)){t=$.lA()
if(!t.b.test(u)){t=$.dxF()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lA()
return t.b.test(u)&&J.p(v.$1(d),w.$1(d))&&J.p(v.$1(e),w.$1(e))&&A.e0e(d,e,u,w,v)},
e0e(d,e,f,g,h){var w=$.dz5()
if(w.b.test(d)){w=$.dzq()
w=!w.b.test(e)}else w=!1
$.w7=w
try{w=J.p(h.$1(f),g.$1(f))
return!w}finally{$.w7=!1}},
e0c(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bVz(),j=$.dwQ().p(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dwO().p(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.b.a5(d,C.b.bA(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iA(v)}v=u[4]
v.toString
v=A.bC(v)
return k.$2(w,v*(r?q:1))}p=$.dxd().p(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bC(v)/2)}o=$.dxN().p(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b8(0,B.D(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bC(v)*(q+1))}n=$.dyQ().p(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bC(v))}m=$.dwt().p(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bC(v))}l=$.dwU().p(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bC(v)
k=k[2]
k.toString
k=v<A.bC(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
d6g(d,e){var w,v,u,t,s=B.aC(d),r=s==null||!s.e?null:$.dyF().p(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.ar(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.b.dg(e,0,r.gbp(),B.e(v[1])+B.e(v[2])+".00"):e},
DM(d){var w,v,u,t,s,r
d=C.b.v(C.b.v(C.b.v(d,$.dwh(),new A.bUI()),$.dw6(),new A.bUJ()),$.dx_(),new A.bUK())
w=$.w7?null:A.DZ(d)
v=A.d6f(w==null?d:w)
if(v!==d)return v
u=$.cVB().p(d)
t=u==null?null:u.b[0]
if(t==null)return v
s=C.b.a5(d,t.length)
r=A.d6f(s)
return r===s?v:t+r},
d6f(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.b.arf(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(A.da3(d),$.dwz(),new A.bUL()),$.dww(),""),$.dwi(),""),$.dwe(),new A.bUM()),$.dxE(),""),$.dzm(),new A.bUN()),$.dzp(),new A.bUY()),$.dxb(),new A.bV8()),$.dxP(),new A.bVj()),$.dyD(),new A.bVu()),$.dzh(),new A.bVv()),$.dyG(),new A.bVw()),$.dwm(),new A.bVx()),$.dx4(),new A.bVy()),$.dzk(),new A.bUO()),$.dwS(),new A.bUP()),$.dxx(),""),$.dwj(),new A.bUQ()),$.dza(),new A.bUR()),$.dzo(),new A.bUS()),$.dxk(),""),$.dzl(),""),$.dx2(),new A.bUT()),$.dxn(),""),$.dyz(),new A.bUU()),$.dzw(),new A.bUV()),$.dxH(),"create it"),$.dwE(),new A.bUW()),$.dyY(),new A.bUX()),$.dy5(),new A.bUZ()),$.dzn(),new A.bV_())),j=$.dwv().p(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.D("make those "+w+" into one","  "," ")}k=C.b.v(k,$.dx6(),new A.bV0())
v=$.dzK().p(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dG(A.df(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.d6d(u)
t=w[3]
t.toString
s=u-A.bC(t)
if(s>0)k=B.e(w[1])+" "+C.h.ar(s,2)}r=$.dz7().p(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dyH().p(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dG(A.df(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dwH().p(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.F(A.e0c(C.b.v(k,$.dx3(),new A.bV1())),$.dxX(),""),$.dwZ(),"on the 1st"),$.dyS(),new A.bV2()),$.dyr(),new A.bV3()),$.dxp(),new A.bV4()),$.dyk(),new A.bV5()),$.dwF(),new A.bV6()),$.dxz(),new A.bV7()),$.dzL(),new A.bV9()),$.dyv(),new A.bVa()),$.dy0(),new A.bVb()),$.dzz(),new A.bVc()),$.dxJ(),new A.bVd())
u=$.dxC()
w=C.b.v(C.b.v(C.b.v(B.aq(C.b.v(C.b.v(C.b.v(C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(C.b.v(B.aq(C.b.F(C.b.F(C.b.v(B.D(w,u,""),$.dzE(),new A.bVe()),$.dwc(),""),$.dyx(),"gas "),$.dxY(),new A.bVf(),null),$.dxy(),new A.bVg()),$.dz_(),"split it "),$.dwn(),"between "),$.dyU(),new A.bVh()),$.dwT(),"split it in half"),$.dxm(),new A.bVi()),$.dxO(),A.e9e()),$.dwP(),new A.bVk()),$.dw8(),new A.bVl()),$.dwx(),new A.bVm()),$.dxe(),new A.bVn(),null),$.dyZ(),new A.bVo()),$.dzi(),new A.bVp()),$.dze(),new A.bVq())
u=$.dzD()
w=B.D(w,u,"last Saturday")
u=$.dzC()
k=C.b.v(C.b.v(C.b.F(C.b.v(C.b.F(C.b.F(B.D(w,u,"weekly shop"),$.dwl(),"refund for bottles"),$.dxv(),"every month on the 31st"),$.dyd(),new A.bVr()),$.dwq(),"cashback"),$.dx9(),new A.bVs()),$.dz0(),new A.bVt())
if(!$.w7)k=A.anp(k)
o=$.dxT().p(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dwk().p(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dyK().p(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dG(A.df(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ar(A.bC(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
anp(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bUG(),b3=$.dyi().p(b4)
if(b3==null)b3=$.dy8().p(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dG(A.df(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jf(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jf(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dwN().p(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dG(A.df(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jf(v,w)/2)}r=$.dyT().p(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jf(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iA(w))}p=$.dyo().p(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jf(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.ano(w))/100)}o=$.dyq().p(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jf(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.ano(w))/100)}n=$.dwp().p(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bC(v)
u=w[1]
u.toString
t=v-A.bC(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dxh().p(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bC(v)
u=w[3]
u.toString
t=v-A.bC(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dyg().p(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bC(v)
v=t>0?t:A.ano(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jf(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jf(v,w))}k=$.dyR().p(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dxa().p(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bC(v)
u=w[2]
u.toString
t=v-A.bC(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dwr().p(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bC(v)
u=w[3]
u.toString
t=v-A.bC(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dyM().p(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dxf().p(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dz1().p(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jf(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iA(w))}e=$.dx0().p(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jf(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jf(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dxg().p(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jf(v,w)/2)}a0=$.dye().p(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jf(v,q)
w=D.kw.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dy1().p(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jf(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.ano(w))/100)}a3=$.dy2().p(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jf(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.ano(w))/100)}a4=$.dxZ().p(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jf(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jf(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dyj(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.q)(w),++a5){u=w[a5]
a6=u.a.p(b4)
if(a6==null)continue
a7=new A.bUF(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jf(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jf(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aX(a8,null)
a8=b0==null?D.Wc.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kw.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eAP.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dy_().p(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dG(A.df(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jf(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jf(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.DZ(b4)
return w==null?b4:w},
XT(d){var w,v,u,t,s=B.I(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b8(0,d),w=new B.dE(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cB(t))}return s},
bVC(d,e){var w,v,u,t,s,r,q=$.w7
$.cSU=$.w7=!0
w=d+" "+e
v=A.DM(w)
u=A.anp(v)
t=A.anp(A.DM(d))
s=A.anp(A.DM(e))
$.w7=q
$.cSU=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.e0R(d,e))return!0
r=A.XT(w)
return r.Nx(A.XT(t))&&r.Nx(A.XT(s))&&!r.Nx(A.XT(u))},
ano(d){var w=B.aX(d,null)
if(w==null)w=D.dDj.h(0,d.toLowerCase())
return w==null?0:w},
jf(d,e){var w=A.bC(e),v=A.dG(A.df(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.c.gG(v).e.b*12?w/100:w},
e08(d){return A.dG(A.df(d).a).length!==0},
e09(k9,l0,l1,l2,l3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3=null,k4="same again",k5="delete that",k6="swap them",k7=$.cYc().p(l2),k8=k7==null?k3:k7.b[1]
if(k8!=null){k7=C.b.c6(k8,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.y(k7).i("n<1>")
v=B.v(new B.n(k7,new A.bUq(),w),w.i("u.E"))
if(v.length>1){u=B.c([],x.R)
for(k7=v.length,w=x.a,t=l1,s=0;s<v.length;v.length===k7||(0,B.q)(v),++s,t=q){r=l0.aT(C.j,"create a category "+v[s],l3)
q=B.v(t,w)
p=r.b
C.c.C(q,p)
C.c.C(u,p)}k9.bk=k9.aZ=k9.bh=""
return new B.H(t,u,F.aH)}}k7=B.c([],x.R)
for(w=J.aU(l1),q=w.gH(l1);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k7.push(p)}n=new A.bUE(k9,l1)
m=$.dyw().p(l2)
l=m==null?k3:l0.qL("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aW(l1,new A.bUr())
k=B.aC(new B.n(q,new A.bUs(l),q.$ti.i("n<u.E>")))
if(k!=null){k7=m.b[2]
k7.toString
return n.$2(k,C.h.a7(A.bC(k7)*100))}}q=$.dxr()
if(q.b.test(l2)){j=B.aC(w.aW(l1,new A.bUu()))
if(j==null)return new B.H(l1,C.j,B.I(x.a))
j.e=!0
j.db=null
k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.aI([j],x.a))}i=B.aC(l1)
h=B.aC(k9.jw)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l1)===k9.jw.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=k9.eN
if(!p.b.test(o)){q=$.dwd()
q=q.b.test(l2)}}}if(q){i.db=null
i.db=i.aS()
i.c=h.c
i.b=h.b
k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.aI([i],x.a))}g=B.aC(l1)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k3
if(q){f=$.dxw().p(l2)
if(f==null)f=$.cY8().p(l2)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bC(p)*100
q=p}else q=!1
if(q)k9.bP="minus "+B.e(f.b[1])
q=$.dzd().p(l2)
e=q==null?k3:q.b[1]
if(e!=null){q=$.dzr()
p=k.c
q=q.b.test(p)}else q=!1
if(q)k9.bP="and water bill "+e}q=$.dw5().p(l2)
d=q==null?k3:q.b[1]
if(d!=null&&w.gaF(l1))k9.bP="make it "+d
q=$.dz3()
if(q.b.test(l2)){q=B.aC(l1)
q=(q==null?k3:q.z)==null}else q=!1
if(q)k9.bP="monthly"
a0=B.aC(l1)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k3
if(q){a1=$.dwW().p(l2)
q=$.dyl().p(l2)
a2=q==null?k3:q.b[1]
q=$.dw_().p(l2)
a3=q==null?k3:q.b[1]
a4=A.df(l2).a
if(a4.length===1&&C.c.gT(a4).a===D.Z){q=C.c.gT(a4).e
if((q==null?0:q)>=100){q=C.c.gT(a4).e
q.toString
a5=q}else{q=C.c.gT(a4).d
a5=q}}else a5=0
a6=$.dw7().p(l2)
q=$.dwy().p(l2)
if(q==null)a7=k3
else{q=q.b[1]
a7=q==null?k3:q.toLowerCase()}q=$.dy7()
if(q.b.test(l2))k9.bP="twice"
q=$.dy4()
if(q.b.test(l2))k9.bP=k4
q=$.dyE().p(l2)
a8=q==null?k3:q.b[1]
if(a8!=null)k9.bP="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a7(A.bC(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.cYg().p(l2)
b0=q==null?k3:q.b[1]
if(b0!=null&&A.bC(b0)*100>Math.abs(k.a))k9.bP="make it "+b0
q=$.dyC().p(l2)
b1=q==null?k3:q.b[1]
if(b1!=null&&k.a<0&&A.bC(b1)*100<Math.abs(k.a))k9.bP="minus "+b1
q=$.dyX().p(l2)
b2=q==null?k3:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iA(b2))
b3=$.dys().p(l2)
if(b3!=null){k7=b3.b
w=k7[1]
w.toString
w=A.iA(w)
k7=k7[2]
k7.toString
a9=w*C.h.a7(A.bC(k7)*100)
return a9===Math.abs(k.a)?new B.H(l1,C.j,B.I(x.a)):n.$2(k,a9)}b4=$.dyy().p(l2)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.d6c(l0,o)){q=p[2]
q.toString
q=!C.b.ab(q,"saving")}b5=b4}else b5=k3
if(q){q=b5.b
k9.bP="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dzc().p(l2)
b6=q==null?k3:q.b[1]
if(b6!=null)k9.bP="delete "+b6
q=$.dxQ().p(l2)
b7=q==null?k3:q.b[1]
if(b7!=null){q=A.d6c(l0,b7)
b8=b7}else{b8=k3
q=!1}if(q)k9.bP="put it under "+B.e(b8)
if(a2!=null&&A.bC(a2)*100<Math.abs(k.a))k9.bP="make it "+a2
if(a3!=null&&A.bC(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a7(A.bC(a3)*100))
k9.bP="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dxt()
p=k9.eN
q=q.b.test(p)&&!k9.n5}if(q){q=a6.b
k9.bP=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a8(a5,100)===C.e.a8(q,100)}else q=!1
if(q)k9.bP="make it "+C.h.ar(a5/100,2)
q=$.dwb()
if(q.b.test(l2)&&w.gt(l1)>1&&k9.jw.length===0)k9.bP="put it together"
q=$.dyb().p(l2)
b9=q==null?k3:q.b[1]
if(b9!=null&&C.b.bM(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aS()
k.c=A.l7(b9)
return new B.H(l1,C.j,B.aI([k],x.a))}if(!(a7!=null&&C.c.B(B.c(k.c.toLowerCase().split(" "),x.s),new A.bUv(a7)))){q=$.dx8()
q=q.b.test(l2)}else q=!0
if(q)return new B.H(l1,C.j,B.I(x.a))}c0=$.dyO().p(l2)
if(c0!=null)k9.bP="scrap that, "+B.e(c0.b[1])
c1=$.cYa().p(l2)
if(c1!=null){q=c1.b
k9.bP=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l1)>1)if(k9.jw.length===0){q=$.cYh().p(l2)
q=(q==null?k3:q.b[1])!=null}if(q)k9.bP="all "+B.e($.cYh().p(l2).b[1])
if(w.gaF(l1)){q=$.dwg()
q=q.b.test(l2)}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.dxj().p(l2)
c2=q==null?k3:q.b[1]
if(c2!=null&&w.gaF(l1))k9.bP="no "+c2
q=$.dwL()
if(q.b.test(l2)){q=$.cY7()
p=k9.eN
q=!q.b.test(p)}else q=!1
if(q)k9.bP=k5
q=$.dyp().p(l2)
c3=q==null?k3:q.b[1]
if(c3!=null){q=$.cYf()
p=k9.eN
q=q.b.test(p)}else q=!1
if(q)k9.bP=c3+" percent off"
q=$.cYf()
if(q.b.test(l2))return new B.H(l1,C.j,B.I(x.a))
c4=B.aC(l1)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dy9().p(l2)
c5=q==null?k3:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a7(A.bC(c5)*100))
q=$.dyu().p(l2)
c6=q==null?k3:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a7(A.bC(c6)*100))}if(k7.length===0)return k3
c7=C.c.gG(k7)
q=$.dwA()
if(q.b.test(l2)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b8(0,l2),p=new B.dE(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.ar(c8,k3))}if(B.bl(q,0,x.S).aO(0,new A.bUw(q)))return new B.H(l1,C.j,B.I(x.a))}q=$.dzb()
if(q.b.test(l2)&&k7.length>1){k=k7[k7.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dya()
p=k9.eN
if(q.b.test(p)){q=$.cVG()
q=q.b.test(l2)}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.dzH().p(l2)
d0=q==null?k3:q.b[1]
if(d0!=null&&C.h.a7(A.bC(d0)*100)===Math.abs(c7.a))return new B.H(l1,C.j,B.I(x.a))
q=$.dyA().p(l2)
d1=q==null?k3:q.b[1]
if(d1!=null)k9.bP="no it was "+d1
q=$.dwf().p(l2)
d2=q==null?k3:q.b[1]
if(d2!=null)k9.bP="put that in a new category "+d2
d3=$.dxc().p(l2)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l2)}else q=!0
else q=!1
if(q)k9.bP=k5
d4=$.dzt().p(l2)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bC(d5)*100<Math.abs(c7.a))k9.bP=d5+" of that was "+d6}q=$.dwJ().p(l2)
d7=q==null?k3:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l2)}else q=!1
if(q)k9.bP="minus "+d7
q=$.dwu().p(l2)
d8=q==null?k3:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
k9.bP=q.b.test(d8)?k5:"delete "+d8}if(c7===w.gG(l1))for(q=$.dxB(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.p(l2)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fT(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
k9.bP=B.fT(p,"{2}",q,0)
break}q=$.dxo().p(l2)
e0=q==null?k3:q.b[1]
if(!(C.c.B($.dws(),new A.bUx(l2))&&l0.qL(l2)==null))q=e0!=null&&C.h.a7(A.bC(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.dxs()
if(!q.b.test(l2)){q=$.dzB()
if(q.b.test(l2)){q=$.dym()
p=k9.eN
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.H(l1,C.j,B.I(x.a))
e1=$.dxG().p(l2)
e2=$.dzf().p(l2)
if(c7===w.gG(l1))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.d6e(e1)
else{e2.toString
e3=1-A.d6e(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a7(Math.abs(c7.a)*e3))}q=$.dxW().p(l2)
e4=q==null?k3:q.b[1]
if(e4!=null)k9.bP="add a note "+e4
q=$.dyL()
if(q.b.test(l2))k9.bP=k4
e5=new A.bUC(k7)
e6=$.dz4().p(l2)
e7=$.dxi().p(k9.eN)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a7(A.bC(q)*100)
p=e7.b[1]
p.toString
p=q*A.iA(p)===Math.abs(c7.a)
q=p}if(q)return new B.H(l1,C.j,B.I(x.a))
e8=$.dyW().p(l2)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a7(A.bC(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.cY9().p(l2)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)k9.bP="delete "+B.e(e9.b[1])
f0=$.dx1().p(l2)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
f1=$.dwD().p(l2)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aS()
k7=f2.d
f2.d=B.av(B.T(k7),B.X(k7),B.ak(k7)-1,0,0,0,0)
k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.aI([f2],x.a))}}f3=$.dxM().p(l2)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a7(A.bC(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a7(A.bC(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dz6().p(l2)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k7,new A.bUy(C.h.a7(A.bC(p)*100)),x.i)
if(f5.gt(0)===1){k7=f5.gT(0)
q=q[1]
q.toString
return n.$2(k7,C.h.a7(A.bC(q)*100))}}f6=$.dzv().p(l2)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k7=q[2]
k7.toString
return n.$2(k,C.h.a7(A.bC(k7)*100))}}f7=$.dzg().p(l2)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k7=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k7)+C.h.a7(A.bC(q)*100))}}if(k7.length===2){q=$.dzy()
q=q.b.test(l2)}else q=!1
if(q)k9.bP=k6
f8=$.dwK().p(l2)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k3
q=!1}if(q)k9.bP="delete "+B.e(b5.b[1])
f9=$.dwI().p(l2)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dG(A.df(q).a).length!==0}b5=f9}else b5=k3
if(q){q=b5.b
k9.bP="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dzA().p(l2)
g0=q==null?k3:q.b[1]
q=c7.db
g1=q==null?k3:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a7(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a7(g1/A.iA(g0)))
g2=B.a1(new B.n(k7,new A.bUz(),x.i))
if(g2!=null){q=$.dw1()
q=q.b.test(l2)}else q=!1
if(q){for(w=k7.length,s=0;s<w;++s){k=k7[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.bv(k7,x.a))}g3=$.dxK().p(l2)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a7(A.bC(o)*100)
p=o}else p=!1
if(p){k7=q[2]
k7.toString
return n.$2(k,C.h.a7(A.bC(k7)*100))}}g4=$.dxL().p(l2)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k7=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k7)+C.h.a7(A.bC(q)*100))}}g6=$.dz8().p(l2)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k7=q[1]
k7.toString
n.$2(g7,C.h.a7(A.bC(k7)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a7(A.bC(q)*100))
return new B.H(l1,C.j,B.aI([g7,g8],x.a))}}g9=$.dxI().p(l2)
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
return new B.H(l1,C.j,B.aI([g7,g8],x.a))}}q=$.dzs().p(l2)
h0=q==null?k3:q.b[1]
if(h0!=null)if(k7.length===1&&e5.$1(h0)!=null)k9.bP=k5
if(k7.length>1){h1=$.dxU().p(l2)
q=h1==null
h2=q?k3:h1.b[1]
if(h2==null)h2=q?k3:h1.b[2]
if(h2!=null&&e5.$1(h2)!=null)k9.bP="delete "+h2
f=$.dwV().p(l2)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
k9.bP="everything except "+B.e(q[1])+" was "+B.e(q[2])}h3=$.dwY().p(l2)
if(h3!=null&&C.c.gE(k7).c.length!==0)k9.bP=(C.c.gE(k7).c+" and "+c7.c+" "+B.e(h3.b[1])).toLowerCase()}h4=$.dzx().p(l2)
if(h4!=null){q=h4.b
p=q[1]
p.toString
h5=e5.$1(p)
if(h5!=null){p=q[2]
p.toString
p=A.dG(A.df(p).a).length!==0
k=h5}else{k=k3
p=!1}if(p){k.db=null
k.db=k.aS()
k7=q[2]
k7.toString
k.c=A.l7(k7)
k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.aI([k],x.a))}}b0=$.dxD().p(l2)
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
return n.$2(g7,Math.abs(k7)+Math.abs(q))}}h6=$.dzj().p(l2)
if(h6==null)h7=k3
else{q=h6.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h7=e5.$1(q)}if(h7!=null)return n.$2(h7,Math.abs(h7.a)*2)
h8=$.dyB().p(l2)
if(h8==null)h9=k3
else{q=h8.b[1]
q.toString
h9=e5.$1(q)}if(h9!=null){h9.db=null
h9.db=h9.aS()
k7=h8.b[2]
k7.toString
h9.c=A.l7(k7)
k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.aI([h9],x.a))}if(c7===w.gG(l1)){i0=Math.abs(c7.a)
q=$.dzN()
if(q.b.test(l2)&&i0>=1000)return n.$2(c7,C.e.a8(i0,10))
q=$.dzM()
if(q.b.test(l2))return n.$2(c7,i0*10)
q=$.dzF()
if(q.b.test(l2))return n.$2(c7,i0*2)
q=$.dzJ().p(l2)
d5=q==null?k3:q.b[1]
if(d5==null){q=$.dyV().p(l2)
d5=q==null?k3:q.b[1]}a9=d5==null?0:C.h.a7(A.bC(d5)*100)
if(a9>i0&&a9<=i0*2)return n.$2(c7,a9)}i1=$.dzu().p(l2)
if(i1!=null){q=i1.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k3:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a7(A.bC(q)*100)}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.dxR()
if(q.b.test(l2)){c7.db=null
c7.db=c7.aS()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.aI([c7],x.a))}i2=$.dw4().p(l2)
if(i2!=null){q=x.X
l=B.a1(new B.n(new B.hV(w.ja(l1,new A.bUA(),x.T),q),new A.bUB(i2),q.i("n<u.E>")))
if(l!=null)k9.bP=B.e(i2.b[1])+" in a new category "+l}q=$.dx7().p(l2)
i3=q==null?k3:q.b[1]
if(i3!=null){a9=C.h.a7(A.bC(i3)*100)
i0=Math.abs(c7.a)
if(a9>i0&&a9<=i0*3/2)return n.$2(c7,a9)}q=$.dw9().p(l2)
i4=q==null?k3:q.b[1]
if(i4!=null){q=$.cY7()
p=k9.eN
q=q.b.test(p)}else q=!1
if(q)k9.bP="delete "+i4
q=$.dyc()
if(q.b.test(l2)){q=B.b("\\bhalf\\b",!1,!1)
p=k9.eN
q=q.b.test(p)}else q=!1
if(q)return new B.H(l1,C.j,B.I(x.a))
q=$.dxl()
if(q.b.test(l2)&&k7.length>1)return new B.H(l1,C.j,B.I(x.a))
q=$.dxA().p(l2)
i5=q==null?k3:q.b[1]
if(i5!=null&&k7.length>1&&C.h.a7(A.bC(i5)*100)===C.c.cw(k7,0,new A.bUt(),x.S))return new B.H(l1,C.j,B.I(x.a))
q=$.dw3().p(k9.eN)
i6=q==null?k3:q.b[1]
if(i6!=null){q=$.dwa()
q=q.b.test(l2)}else q=!1
if(q)k9.bP=l2+" "+i6
q=$.dz9()
if(q.b.test(l2)&&k7.length>1)k9.bP=k6
k7=$.dwo().p(l2)
d6=k7==null?k3:k7.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.b.ab(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aS()
c7.c=A.l7(d6)
k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.aI([c7],x.a))}k7=$.dwB().p(l2)
i7=k7==null?k3:k7.b[1]
if(i7!=null)k9.bP="that was "+(C.b.ab(i7,"the ")?"on ":"")+i7
k7=$.dwC()
if(k7.b.test(l2)){i8=c7.d
c7.db=null
c7.db=c7.aS()
c7.d=B.av(B.T(i8),B.X(i8),B.ak(i8)-1,0,0,0,0)
k9.bk=k9.aZ=k9.bh=""
return new B.H(l1,C.j,B.aI([c7],x.a))}k7=$.dyt().p(l2)
i9=k7==null?k3:k7.b[1]
if(i9!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a7(A.bC(i9)*100))
k7=$.dyh().p(l2)
k7=k7==null?k3:k7.b[1]
j0=A.iA(k7==null?"":k7)
if(j0>1)return n.$2(c7,Math.abs(c7.a)*j0)
k7=$.dzG()
if(k7.b.test(l2))return new B.H(l1,C.j,B.I(x.a))
k7=$.dwM()
if(k7.b.test(l2))k9.bP=k5
j1=$.dxu().p(l2)
if(j1!=null){k7=j1.b
q=k7[1]
k9.bP="minus "+B.e(q==null?k7[2]:q)}k7=$.dyP()
if(k7.b.test(l2))k9.bP="start over"
k7=$.dyf().p(l2)
j2=k7==null?k3:k7.b[1]
if(j2!=null){a9=C.h.a7(A.bC(j2)*100)
i0=Math.abs(c7.a)
if(C.e.S(i0,100)===0&&a9>i0&&a9<i0+100)return n.$2(c7,a9)}j3=$.dyN().p(l2)
k7=j3==null
j4=k7?k3:j3.b[1]
if(j4==null)j4=k7?k3:j3.b[2]
if(j4!=null)k9.bP="no it was "+j4
k7=$.dw0()
q=k9.eN
j5=k7.b.test(q)&&c7===w.gG(l1)?$.dz2().p(l2):k3
k7=$.dyn().p(l2)
if(k7==null)k7=j5
k7=k7==null?k3:k7.b[1]
j6=A.iA(k7==null?"":k7)
if(j6>1)return n.$2(c7,Math.abs(c7.a)*j6)
j7=$.dzI().p(l2)
if(j7!=null){k7=j7.b
w=k7[2]
if(w==null){k7=k7[3]
k7.toString}else k7=w
a9=C.h.a7(A.bC(k7)*100)
i0=Math.abs(c7.a)
if(a9>i0&&a9<i0*2)return n.$2(c7,a9)}j8=$.dy3().p(l2)
if(j8!=null){k7=j8.b
k9.bP="plus "+B.e(k7[1])+" "+B.e(k7[2])}k7=$.dwX()
if(k7.b.test(l2)){a9=k9.qu
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.H(l1,C.j,B.I(x.a))}if(c7.z!=null){k7=$.dy6()
k7=k7.b.test(l2)}else k7=!1
if(k7)k9.bP="not monthly"
if(c7.z==null)j9=k3
else{k7=$.dx5().p(l2)
j9=k7==null?k3:k7.b[1]}if(j9!=null)return n.$2(c7,C.h.a7(A.bC(j9)*100))
k7=$.dxS()
if(k7.b.test(l2))return new B.H(l1,C.j,B.I(x.a))
k7=$.dwR().p(l2)
if(k7==null)k0=k3
else{k7=k7.b[1]
k0=k7==null?k3:k7.toLowerCase()}if(k0!=null){switch(k0){case"third":k7=3
break
case"quarter":k7=4
break
default:k7=2
break}return n.$2(c7,C.h.a7(Math.abs(c7.a)/k7))}k7=$.dyI().p(l2)
k1=k7==null?k3:k7.b[1]
if(k1!=null&&A.dG(A.df(k1).a).length!==0)k9.bP=k1+" "+C.h.ar(Math.abs(c7.a)/100,2)
k2=$.dyJ().p(l2)
if(k2!=null){k7=k2.b[1]
k7.toString
k7=A.dG(A.df(k7).a).length!==0}else k7=!1
if(k7){a9=C.h.ar(Math.abs(c7.a)/100,2)
k7=k2.b
w=k7[1]
k7=k7[2]==null?a9:C.h.ar(A.bC(a9)/2,2)
k9.bP=B.e(w)+" "+k7}return k3},
A(d){return B.b(d,!1,!1)},
iA(d){var w=B.aX(d,null)
if(w==null)w=D.Wc.h(0,d.toLowerCase())
return w==null?0:w},
cSJ(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dAh()
if(q.b.test(e)){q=$.dAo()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dBh()
if(q.b.test(e)){w=$.w7
$.w7=!0
v=A.anp(A.DM(d))
$.w7=w
q=!A.XT(d).Nx(A.XT(v))}else q=!1
if(q)return!1
q=C.b.W(d)
u=C.b.W(e)
t=q+" # "+u
if(f){s=$.dAj()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.c.B($.dBb(),new A.bWg(t))&&!A.e0q(d,e))return!0
if(A.e0d(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bVC(d,e))return!0
q=$.pH()
if(!q.b.test(e))return!1
q=$.dAT().p(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.dG(A.df(r).a).length!==0}else q=!1
return q},
e0q(d,e){var w,v,u=$.dBc()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dG(A.df(d).a)
v=A.dG(A.df(e).a)
return w.length!==0&&v.length!==0&&C.c.gE(C.c.gG(w).e.a)!==C.c.gE(C.c.gG(v).e.a)},
e0o(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.b.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.am(o)
if(n.gt(o)===1){w=$.cYo()
w=w.b.test(p)}else w=!1
if(w)d.bO=p
w=g.a
v=J.am(w)
if(v.gt(w)===f.length){u=$.dBk()
u=u.b.test(h)}else u=!1
if(u){u=B.bl(w,0,x.a)
t=B.F(u)
d.kD=new B.ee(new B.n(u,new A.bWp(f),t.i("n<u.E>")),new A.bWq(),t.i("ee<u.E,l>")).cw(0,-1,new A.bWr(),x.S)}u=!1
if(n.ga2(o)){t=g.c
if(t.gt(t)===1){t=$.a27()
if(t.b.test(h)){u=$.pH()
u=!u.b.test(h)}}}if(u)d.vj=v.bA(w,g.c.gT(0))
if(n.gt(o)===1){o=$.dAa()
o=o.b.test(h)}else o=!1
if(o)d.qr=!0
s=d.o6
d.o6=""
if(s.length!==0){d.qs=s
return}o=!0
if(f.length!==0)if(!d.fp)if(v.gt(w)===f.length){n=$.dBn()
if(!n.b.test(h)){o=$.awe()
o=o.b.test(h)||!e.eQ(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bl(w,0,x.a),u=J.a_(n.a),n=n.b,t=new B.bX(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a2(B.aY())
q=r.a
if(!A.AK(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.c.gT(o)].c.length!==0&&v.h(w,C.c.gT(o)).c!==f[C.c.gT(o)].c&&v.h(w,C.c.gT(o)).a===f[C.c.gT(o)].a
d.iS=n
if(o.length!==0&&!n)return
d.qs=h
d.mq=f},
e0l(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.e7.length===0?m:$.dBm().p(f)
if(l!=null){w=l.b
d.bP=B.e(w[1])+"."+B.e(w[2])}w=$.a27()
if(w.b.test(f))return!1
v=$.dA5().p(f)
u=$.dA4().p(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cPR(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.q)(s),++p)w.push(q+s[p])
d.e7=w
d.bk=d.aZ=d.bh=""
return!0}w=$.cYi().p(f)
o=w==null?m:w.b[1]
if(o==null||!e.eQ(o))return!1
n=C.b.F(d.bh,". ","")
if(d.e7.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.e7
if(r.length===0)w.push(n)
else C.c.C(w,r)
w.push(o)
s=A.cPR(e,C.c.aa(w," and "))
if(s.length<2)return!1
d.e7=s
d.bk=d.aZ=d.bh=""
return!0},
DN(d,e){var w,v=A.df(e).a,u=B.a1(new B.n(v,new A.bVG(),B.y(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
e0g(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dAi().p(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.bW1()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bP=B.e(v[5])+" "+C.h.ar(s,2)
return d3}}r=d5.vi
q=d5.te
p=d5.tf
d5.vi=null
d5.te=!1
d5.tf=""
w=J.aU(d7)
o=B.aC(w.aW(d7,new A.bVJ()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dAI()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bo(r.b)
d5.bk=d5.aZ=d5.bh=""
return new B.H(d7,C.j,B.aI([n],x.a))}v=$.dBx()
if(v.b.test(d8))return new B.H(d7,C.j,B.I(x.a))}m=$.dBy().p(d8)
if(m==null)m=$.dBe().p(d8)
l=$.dAy().p(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.DN(o,v)
if(s===j)return new B.H(d7,C.j,B.I(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.vi=new B.d(w.bA(d7,o),j)
o.db=null
o.db=o.aS()
o.bo(s)
d5.bk=d5.aZ=d5.bh=""
return new B.H(d7,C.j,B.aI([o],x.a))}}if(q){v=$.dAl()
v=v.b.test(d8)}else v=!1
if(v){d5.te=!0
return new B.H(d7,C.j,B.I(x.a))}i=$.dAq().p(d8)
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
s=A.DN(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.te=!0
d5.qu=s
d5.bk=d5.aZ=d5.bh=""
return new B.H(d7,C.j,B.I(x.a))}}f=d5.lE
v=!1
if(f!=null)if(d5.fA.length!==0)if(f<w.gt(d7))if(C.c.aO(d5.fA,new A.bVK(d7))){v=$.cYp()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.fA,t=u.length,e=0;e<u.length;u.length===t||(0,B.q)(u),++e)v.push(w.h(d7,u[e]))
n.bo(C.c.cw(v,Math.abs(n.a),new A.bVL(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.fA=B.c([],x.t)
d5.lE=null
d5.n5=!1
d5.bk=d5.aZ=d5.bh=""
w=B.aI([n],x.a)
w.C(0,v)
return new B.H(d7,C.j,w)}a0=d5.vj
a1=d5.mr
a2=d5.kE
d5.vj=-1
d5.mr=!1
d5.kE=""
a3=$.dAE().p(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.DN(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aS()
o.bo(s)
d5.bk=d5.aZ=d5.bh=""
return new B.H(d7,C.j,B.aI([o],x.a))}}a4=d5.ei
d5.ei=""
if(a4.length!==0){s=$.cOd().p(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.DN(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bk=d5.aZ=d5.bh=""
d5.bP=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dBq().p(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eQ(a5)){d5.ei=a5
return new B.H(d7,C.j,B.I(x.a))}a6=d5.bO
d5.bO=""
a7=a6.length===0?d3:$.dAH().p(d8)
if(a7!=null){v=$.cYo().p(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.b.dg(a6,u,u+v,t)
s=E.oL(d6.aT(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aS()
o.bo(Math.abs(s.a))
d5.bO=a8
d5.bk=d5.aZ=d5.bh=""
return new B.H(d7,C.j,B.aI([o],x.a))}}a9=$.dA_().p(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.v4(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.bVU(b1))){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.q)(v),++e){n=v[e]
n.db=null
n.db=n.aS()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bk=d5.aZ=d5.bh=""
return new B.H(d7,C.j,B.bv(v,x.a))}}v=$.dA2()
if(v.b.test(d8)){d5.mr=!0
return new B.H(d7,C.j,B.I(x.a))}if(a1){v=$.dAQ()
v=v.b.test(d8)}else v=!1
if(v)return new B.H(d7,C.j,B.I(x.a))
b2=$.dzO().p(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.DN(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f2(b3,s)<32)return new B.H(d7,C.j,B.I(x.a))}b4=$.dBo().p(d8)
if(b4!=null)d5.bP="rounded up to "+B.e(b4.b[1])
b5=new A.bVH(d7)
b6=new A.bVI(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dzU().p(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a1(d6.aT(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.bVV(b8))}b9=$.dAA().p(d8)
if(b9!=null){c0=w.aW(d7,new A.bVW()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bk=d5.aZ=d5.bh=""
return d6.aT(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dB_().p(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.v4(C.b.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.bVX(b0))
u=$.cYj()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.bVY())}u=$.dB6()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.n6
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.d6i(v)
u=B.y(v).i("jN<1,aK>")
v=B.v(new B.jN(v,b5,u),u.i("u.E"))
c2=v}}if(J.aE(c2)!==0){d5.n6=""
return b6.$2(c2,new A.bVZ())}}v=$.a27()
u=!1
if(!v.b.test(d8)){v=$.dAg()
if(v.b.test(d8)){v=$.dAR()
if(!v.b.test(d8))if(d6.eQ(d8)){v=$.dBi()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.H(d7,C.j,B.I(x.a))
c3=d5.e_
d5.e_=!1
if(c3){v=$.pH()
v=v.b.test(d8)}else v=!1
if(v){s=$.cOd().p(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.DN(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.bW_(c0))}}v=$.dBr()
if(v.b.test(d8)){d5.e_=!0
return new B.H(d7,C.j,B.I(x.a))}c4=new A.bW2()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dA9().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.p(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.H(d7,C.j,B.I(x.a))
if(v.test(d8)){d5.e_=!0
c0=Math.abs(o.a)
f=C.e.a8(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.H(d7,C.j,B.I(x.a))
return b6.$2(B.c([o],x.R),new A.bW0(f,c0))}v=$.dzY()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.bVM())
c5=$.dAJ().p(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.v4(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.v4(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.bVN(b0))
if(v)return b6.$2(B.c([o],x.R),new A.bVO(c5))}v=$.dAV()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.bVP())}c6=$.dB7().p(d8)
v=B.c([],x.R)
for(u=w.gH(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.c.aO(v,new A.bVQ())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.b.dg(d8,c7.index,c6.gbp(),"the "+n.c)
d5.bP=d8}c8=$.dBt().p(d8)
if(c8!=null){n=B.aC(w.aW(d7,new A.bVR(c8)))
if(n!=null){d8=C.b.dg(d8,c8.b.index,c8.gbp(),"the "+n.c)
d5.bP=d8}}v=$.dAf().p(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.du(d7,new A.bVS(c9))
v=B.c([],x.s)
u=w.dN(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b1(u,u.gt(0),t.i("b1<aN.E>"))
t=t.i("aN.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.tf=C.c.gT(v).toLowerCase()
if(v.length>1)d5.n6=C.c.aa(v," and ")
if(v.length!==0)return new B.H(d7,C.j,B.I(x.a))}d1=w.gt(d7)<2?d3:$.dAP().p(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.kE=w
return new B.H(d7,C.j,B.I(x.a))}v=$.dAO().p(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.bVT(d2))){if(a2.length!==0){d5.bP="the "+d2+" "+a2
return d3}d5.tf=d2}return d3},
e0p(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dAG()
if(c5.b.test(c9))c6.bP="new category"
w=A.e09(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aU(c8),t=u.gH(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.bWu(v)
if(v.length!==0){p=$.dAn().p(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dAm().p(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iA(C.c.gG(o.split(" ")))
m=n===0?v:B.bi(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aE(m)>1){for(c5=J.a_(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aS()
u=v.a
t=Math.abs(C.h.a7(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bk=c6.aZ=c6.bh=""
return new B.H(c8,C.j,B.bv(m,x.a))}}l=$.dA3().p(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bP=k+" was "+B.e(l.b[3])
t=$.dAt().p(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bP="that was "+C.c.gG(j.split(" "))+"'s treat"
i=$.dAM().p(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bP="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bP="that was "+B.e(t[2])+"'s treat"}}h=$.dAz().p(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bP="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dAx().p(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bP="no it was "+g
f=$.dAW().p(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bP="delete "+e
t=$.dzV().p(c9)
d=t==null?c4:t.b[1]
t=$.dB3().p(c6.eN)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bP=a0+" "+d
a1=C.c.gG(v)
a2=$.dB9().p(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.DN(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aS()
a1.bo(a3)
c6.bk=c6.aZ=c6.bh=""
return new B.H(c8,C.j,B.aI([a1],x.a))}}}a5=B.aC(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dAD()
v=v.b.test(c9)}if(v){a1=E.oL(c7.aT(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bk=c6.aZ=c6.bh=""
v=B.v(u.fu(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.H(v,B.c([a1],c5),F.aH)}}if(u.ga2(c8)){v=$.cYr()
v=v.b.test(c9)}else v=!1
if(v)return new B.H(c8,C.j,B.I(x.a))
v=$.cYr().p(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.bWs(a6)))c6.bP="delete "+a6
a7=c6.qt
c6.qt=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pH()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aT(C.j,"lunch "+c9,d0).b
v=J.am(a3)
if(v.gt(a3)===1){a1.bo(Math.abs(v.gT(a3).a))
c6.bk=c6.aZ=c6.bh=""
return new B.H(c8,C.j,B.aI([a1],x.a))}}a8=$.dBj().p(c9)
if(a8!=null)c6.bP="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dA0().p(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.d9(t)
b0=C.h.ar((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bP=v}b1=c6.lG
c6.lG=D.NR
v=$.dBs()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gH(c8);t.k();)v.push(t.gu().e)
c6.lG=v}v=$.dzZ().p(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.I(v)
for(v=B.bl(c8,0,v),s=J.a_(v.a),v=v.b,r=new B.bX(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a2(B.aY())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c9(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bk=c6.aZ=c6.bh=""
return new B.H(c8,C.j,t)}}b4=B.aC(u.aW(c8,new A.bWt()))
v=$.dB4().p(c9)
if(v==null)v=$.dA8().p(c9)
b5=v==null?c4:v.b[1]
b6=$.dAp().p(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.v4(s,"")
s=t[2]
s.toString
b8=c7.v4(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eQ(b3)){r=t[2]
r.toString
r=c7.eQ(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a8(o,2)
c0=b4.aS()
c0.db=null
c0.bo(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.l7(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fw(b8)
b4.db=null
b4.db=b4.aS()
b4.bo(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.l7(v)}else b4.fw(b7)
c6.bk=c6.aZ=c6.bh=""
v=x.a
u=B.v(c8,v)
u.push(c0)
return new B.H(u,B.c([c0],c5),B.aI([b4],v))}}t=b5==null
if(t){s=$.dzS().p(c9)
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
c6.qt=u.gt(c8)
v=x.a
u=B.v(c8,v)
u.push(a1)
return new B.H(u,B.c([a1],c5),B.I(v))}c5=B.c([],c5)
for(v=u.gH(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.T(t)===B.T(c2)&&B.X(t)===B.X(c2)&&B.ak(t)===B.ak(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.q)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aS()
a1.e=!1}c6.bk=c6.aZ=c6.bh=""
return new B.H(c8,C.j,B.bv(c5,x.a))},
e0n(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bP=C.b.v(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.bWl())
w=$.dzX()
if(w.b.test(a2)){w=$.cYp()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dj(a1)){w=$.dzW()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.H(a1,C.j,B.I(x.a))
w=$.cNs()
if(w.b.test(a2))return d.e7.length===0?e:new B.H(a1,C.j,B.I(x.a))
w=J.aU(a1)
v=!1
if(w.B(a1,new A.bWm())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dA1()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.c.B(A.dG(A.df(a2).a),new A.bWn())}}}if(v)return new B.H(a1,C.j,B.I(x.a))
t=A.e0g(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bP
s=d.li
d.li=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bP="of that "+s+" "+a2
return e}r=$.dAb().p(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.li=v
w=w[1]
w.toString
d.bP=w
return e}if(A.e0l(d,a0,a2))return new B.H(a1,C.j,B.I(x.a))
q=A.e0p(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.n8
v=$.dAc()
d.n8=v.b.test(a2)
if(p){v=$.dAN()
v=v.b.test(a2)}else v=!1
if(v)return new B.H(a1,C.j,B.I(x.a))
v=w.aW(a1,new A.bWo())
o=B.v(v,v.$ti.i("u.E"))
n=B.aC(o)
m=d.dU
v=$.dA7()
d.dU=v.b.test(a2)
l=d.o7
v=$.dzR().p(a2)
v=v==null?e:v.b[1]
d.o7=v==null?"":v
k=d.kD
d.kD=-1
j=$.dAS().p(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bo(h-C.h.a7(h/w))
d.bk=d.aZ=d.bh=""
return new B.H(a1,C.j,B.aI([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dzQ().p(a2)
if(g!=null)d.bP="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dBw()
if(!v.b.test(a2)){v=$.dB5()
v=v.b.test(a2)}else v=!0
if(v){d.bk=d.aZ=d.bh=""
return new B.H(a1,C.j,B.I(x.a))}v=$.dBv()
if(v.b.test(a2))d.bP="add a note"
f=m?$.dA6().p(a2):e
if(f!=null)d.bP="no, on the "+B.e(f.b[1])}v=A.e0k(d,a0,a1,a2,a3)
if(v==null)v=A.e0h(d,a0,a1,a2,a3)
if(v==null)v=A.e0f(d,a0,a1,o,a2,a3)
if(v==null)v=A.e0i(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.e0j(d,a0,a1,n,a2,a3)}else w=v
return w},
e0h(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.kf
d.kf=null
w=d.qs
d.qs=""
v=$.dB2()
if(v.b.test(a1)){d.kf=D.dXD
d.bk=d.aZ=d.bh=""
return new B.H(a0,C.j,B.I(x.a))}v=J.am(a0)
if(v.ga2(a0)&&f==null)return g
u=f!=null
if(u){t=$.dBu()
t=t.b.test(a1)}else t=!1
if(t){d.kf=f
return new B.H(a0,C.j,B.I(x.a))}if(u){s=f.a
w=f.b
v=$.cYk()
if(v.b.test(a1)){v=e.aT(C.j,w+" "+a1+" "+s,a2).b
if(J.dd(v)){d.bk=d.aZ=d.bh=""
u=x.a
t=B.v(a0,u)
C.c.C(t,v)
return new B.H(t,v,B.I(u))}return g}v=$.cOc().p(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.cVE()
u=!0
if(!v.b.test("and "+r)){v=$.cYl()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.kf=new B.d(s+" "+r,w)
return new B.H(a0,C.j,B.I(x.a))}v=$.cYq().p(r)
q=v==null?g:v.b[1]
if(q==null)q=C.b.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eQ(q)){d.kf=new B.d(s,q)
return new B.H(a0,C.j,B.I(x.a))}return g}u=$.a1K()
t=d.bh
if(u.b.test(t)){u=$.cYk()
u=!u.b.test(a1)&&e.eQ(a1)}else u=!1
if(u){d.kf=new B.d(C.b.F(d.bh,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bk=d.aZ=d.bh=""
return new B.H(a0,C.j,B.I(x.a))}p=$.dAu().p(a1)
if(p!=null){v=p.b[1]
v.toString
d.kf=new B.d(v,"")
d.bk=d.aZ=d.bh=""
return new B.H(a0,C.j,B.I(x.a))}if(w.length!==0&&d.mq.length===v.gt(a0)){u=new A.bW3(a0,d)
o=$.cYl().p(a1)
if(o!=null){v=o.b[1]
v.toString
d.kf=new B.d(v,w)
d.bk=d.aZ=d.bh=""
return new B.H(u.$0(),C.j,B.I(x.a))}t=$.cOc().p(a1)
n=t==null?g:t.b[1]
if(d.iS&&n!=null&&e.eQ(n))d.o6=n
t=$.pH()
if(t.b.test(a1))t=d.iS||A.e0m(w,a0,a1)
else t=!1
if(t){t=e.aT(C.j,w+" "+a1,a2).b
if(J.dd(t)){d.bk=d.aZ=d.bh=""
v=x.a
u=B.v(u.$0(),v)
C.c.C(u,t)
return new B.H(u,t,B.I(v))}}}u=$.cYi().p(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.b.j(m.toLowerCase(),"categor"))if(e.eQ(m)){u=$.awe()
u=!u.b.test(m)&&!v.B(a0,new A.bW4(m))}if(u){d.kf=new B.d("",m)
d.bk=d.aZ=d.bh=""
return new B.H(a0,C.j,B.I(x.a))}l=B.aC(v.aW(a0,new A.bW5()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dAF().p(a1)
k=u==null?g:u.b[1]
u=$.dAe().p(a1)
j=u==null?g:u.b[1]
i=e.cR("present")
u=!1
if(k!=null)if(e.eQ(k))if(!v.B(a0,new A.bW6(k))){v=$.awe()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dAk()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.kf=f
d.bk=d.aZ=d.bh=""
return new B.H(a0,C.j,B.I(x.a))}}h=$.cYq().p(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eQ(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.kf=new B.d("",v)
d.bk=d.aZ=d.bh=""
return new B.H(a0,C.j,B.I(x.a))}return g},
e0m(d,e,f){var w,v,u,t=C.b.c6(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.y(t).i("n<1>"),r=B.bv(new B.n(t,new A.bWh(),s),s.i("u.E"))
t=r.pg(D.ez7)
if(!t.gaF(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.b.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.dt(e,new A.bWi(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.df(f).a
w=B.a1(new B.n(t,new A.bWj(),B.y(t).i("n<1>")))
t=B.aC(J.bH(e,new A.bWk()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
d6i(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.b.c6(B.D(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.as(w,new A.bWe(),B.y(w).i("as<1,i>")).nz(0,new A.bWf())
w=B.v(w,w.$ti.i("u.E"))
return w},
d6h(d,e){var w=A.d6i(e)
return w.length>1&&C.c.aO(w,new A.bWd(d))},
e0f(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.n6
d.n6=""
if(p.length!==0){w=C.b.F(C.b.F(C.b.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.cYj()
if(v.b.test(h)){d.bk=d.aZ=d.bh=""
return e.aT(f,"delete "+w,i)}u=C.b.F(h,$.dAs(),"were ")
v=$.dzP()
if(v.b.test(u)){v=$.cYm()
v=!v.b.test(p)}else v=!1
if(v){d.bk=d.aZ=d.bh=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aT(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a27()
if(v.b.test(h)&&A.d6h(g,p))d.bP=p+" "+h}if(g.length>1&&A.d6h(g,h)){d.n6=C.b.W(h)
return new B.H(f,C.j,B.I(x.a))}if(g.length<2)t=q
else{v=$.dBa()
s=$.cOc().p(h)
s=s==null?q:s.b[1]
t=v.p(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.cYm().p(h)
if(r!=null){d.n6="the "+B.e(r.b[1])
return q}if(!v){v=$.dBp()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.n6=v
return new B.H(f,C.j,B.I(x.a))},
e0k(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dAB().p(g)
if(o!=null){w=o.b[2]
d.n7=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.a_(f);v.k();)w.push(v.gu().aS())
d.pc=w
return p}u=d.n7
if(u.length===0)return p
d.n7=C.p
t=$.dB8().p(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).p(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qL("move 1 to "+B.e(v[1]))!=null&&e.qL("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.n7=B.c([w,r,v,"fixed"],x.s)
return A.cSI(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a27()
v=!v.b.test(g)&&e.qL("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.v(u,x.N)
w[q]=C.b.W(g)
w[3]="fixed"
d.n7=w
if(q===1||u[0].length===0)return new B.H(f,C.j,B.I(x.a))
return A.cSI(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qL("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
if(w)return p
w=t.b
if(w[4]!=null)q=0
else q=w[2].toLowerCase()==="from"?1:2
v=B.v(u,x.N)
if(v[q].length!==0||v[3].length!==0)v[3]="fixed"
if(v[q].length!==0&&w[1].length===0)return p
r=w[4]
if(r==null){w=w[3]
w.toString}else w=r
v[q]=w
d.n7=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cSI(d,e,f,h)},
cSI(d,e,f,g){var w,v,u,t=d.n7,s=B.c([],x.R)
for(w=d.pc,v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u)s.push(w[u].aS())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aT(s,C.c.aa(w," "),g).b
if(J.dj(s))return null
d.bk=d.aZ=d.bh=""
w=x.a
v=B.v(J.LW(f,d.pc.length),w)
C.c.C(v,s)
return new B.H(v,s,B.I(w))},
e0i(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.qq
d.qq=null
w=Date.now()
w=new A.bW8(new B.ae(w,0,!1))
if(k!=null&&k.a<J.aE(f)){v=J.ck(f,k.a)
u=$.cVH().p(C.b.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iA(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.qq=k
d.bk=d.aZ=d.bh=""
return new B.H(f,C.j,B.aI([v],x.a))}s=$.cNr()
if(s.b.test(g)){v.bo(k.b)
v.z=null
d.bk=d.aZ=d.bh=""
return new B.H(f,C.j,B.aI([v],x.a))}}r=$.dB1().p(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iA(s)}if(t<2||t>60)return null
p=C.b.W(C.b.dg(g,r.b.index,r.gbp(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.LV(e,f,p,h):new B.H(f,C.j,B.I(x.a))
s=o.b
q=J.am(s)
n=o.a
m=q.gaF(s)?J.a2j(n,q.gG(s)):J.dQj(n,new A.bW7())
if(m<0)return null
v=J.ck(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.qq=new B.d(m,l)}d.bk=d.aZ=d.bh=""
w=B.bv(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.H(n,s,w)},
e0j(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.bWb(a7,a4,a6),a3=a4.qr
a4.qr=!1
if(a3){w=$.dAr().p(a8)
w=w==null?a1:w.b[1]
v=A.iA(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bh.length===0&&a7.c.length!==0){w=$.dAC().p(a8)
w=w==null?a1:w.b[1]
u=A.iA(w==null?"":w)
if(u>1&&a7===J.hG(a6))return a2.$1(u)
a2=$.dAX()
if(a2.b.test(a8)){a4.qr=!0
return new B.H(a6,C.j,B.I(x.a))}if(a4.lF===0){a2=$.dAd()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.H(a6,C.j,B.I(x.a))}t=$.dBf().p(a8)
if(t!=null){a4.bP=B.e(t.b[1])+" percent off"
return a1}s=$.dBg().p(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eQ(a2)}}if(a2)s=a1
p=a4.lF
a4.lF=0
a2=$.cY9().p(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dt(a6,new A.bW9(o))){a4.bP="delete "+o
return a1}n=$.dAw().p(a8)
if(n==null)n=s
m=$.dAY().p(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cOd().p(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.lF=!a2?-1:1
a4.bk=a4.aZ=a4.bh=""
return new B.H(a6,C.j,B.I(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.df(w).a
j=B.a1(new B.n(w,new A.bWa(),B.y(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a7(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aS()
a7.bo(k?i+h:i-h)
w=a4.bk=a4.aZ=a4.bh=""
r=J.a2j(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.pb=new B.aP(r,i,q+" "+B.e(g)+a2)
return new B.H(a6,C.j,B.aI([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dAv().p(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iA(w)
a2=a2[2]
a2.toString
a2=C.b.ab(a2,"y")?12:1
e=u.c
a7.z=new B.f3(u.a,u.b,e,B.av(B.T(e),B.X(e)+w*a2,B.ak(e)-1,0,0,0,0),u.e)
a4.bk=a4.aZ=a4.bh=""
return new B.H(a6,C.j,B.aI([a7],x.a))}a2=$.dAL().p(a8)
a2=a2==null?a1:a2.b[1]
d=B.aX(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aW&&d>0&&d<32){w=Date.now()
e=A.cUl(new B.ae(w,0,!1),d)
a7.z=new B.f3(u.a,u.b,e,a2,!0)
a4.bk=a4.aZ=a4.bh=""
return new B.H(a6,C.j,B.aI([a7],x.a))}a0=$.dB0().p(a8)
if(a0!=null)a4.bP="until "+B.e(a0.b[1])
return a1},
DZ(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cSU){w=$.dC_()
if(!w.b.test(d)){w=$.awH()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b8(0,d).gt(0)<2)){k=$.cYu()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dC0().p(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.DZ(C.b.a5(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.D(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.D(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.D(k,w,"5")
s=$.dC4().p(t)
r=$.dC3().p(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.d6z(q)){k=$.awH()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.DZ(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.d6z(q)){k=$.awH()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.DZ(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dC1()
t=C.b.v(t,k,new A.c4l())
p=$.dBY().p(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.p(d)
if(o!=null&&B.b(m,!1,!1).b8(0,d).gt(0)===1){l=o.b
return C.b.dg(d,l.index,o.gbp(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.aq(t,$.dC6(),new A.c4m(l),n)+" "
u=new A.c3m(k,k).aH2()
return u==null?n:u+l.a},
e0R(d,e){var w,v=$.cYu()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.DZ(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dBV()
if(v.b.test(e)){v=$.dC5()
return v.b.test(d)}v=$.dBZ()
w=!1
if(v.b.test(d))if(A.DZ(d)==null)if(A.DZ(e)==null){v=$.dBX()
v=!v.b.test(e)&&A.dG(A.df(e).a).length===0}else v=w
else v=w
else v=w
return v},
d6z(d){var w=$.awH()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.dG(A.df(d).a).length!==0}else w=!1
return w},
aGI(){var w=x.s,v=x.R
return new A.Oc(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.p,B.c([],v),B.c([],v),D.NR,B.c([],w),B.c([],v),B.c([],v),C.j,F.pC,C.j,C.p,C.p)},
dTr(d){return C.c.aO(d,new A.aGK())},
cPR(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lA()
if(h.b.test(e))return C.p
w=A.df(e).a
v=A.dG(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.q)(v),++t){s=v[t]
for(r=s.a,q=C.c.b0(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.q)(q),++o){n=q[o]
if(n.a!==D.bU){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.q)(v),++t){s=v[t]
q=s.a
q=C.c.b0(w,q,q+s.b)
h.push(new B.as(q,new A.aGV(),B.y(q).i("as<1,i>")).aa(0," "))}r=B.I(x.T)
for(q=B.bl(h,0,x.N),p=J.a_(q.a),q=q.b,m=new B.bX(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a2(B.aY())
k=d.cR(l.b)
r.D(0,k==null?B.a1(v[l.a].e.a):k)}j=new B.n(v,new A.aGW(),B.y(v).i("n<1>")).gt(0)
i=w.length>C.c.cw(v,0,new A.aGX(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
d0W(d){var w=A.df(d).a,v=A.FT(A.dG(w),w)
return $.dTs.j(0,v==null?null:B.a1(v.e.a))},
dTt(d,e,f){var w,v,u,t=null,s=$.ddd().p(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eQ(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qL(v)!=null)return t
w=w[1]
w.toString
u=B.aC(d.aT(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
Od(d,e){var w=d.c
return w.length>1&&C.b.j(e.toLowerCase(),w.toLowerCase())},
AK(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc_()
v=e.z
if(w==(v==null?u:v.gc_())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.p(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.T(w)===B.T(v))if(B.X(w)===B.X(v))if(B.ak(w)===B.ak(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
dTu(d,e){var w,v=B.aC(e)
if(v==null||A.cvS(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d0V(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aU(w),u=v.gH(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.cVI()
q=!q.b.test(p)&&A.dG(A.df(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dcC().p(g)
u=u==null?null:u.b[1]
o=B.aX(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bl(w,0,x.a),r=J.a_(u.a),u=u.b,q=new B.bX(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a2(B.aY())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.lA()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.b.b8(j,n).gt(0)===1}if(m)t+=3}if(J.dj(e.b)){w=e.c
w=w.ga2(w)&&C.c.B(A.df(f).a,new A.aGJ())}else w=!1
if(w)++t
return A.cvS(g)?t+1:t},
e99(d){var w=A.df(d)
A.a1q(w,new B.ae(Date.now(),0,!1),!1)
if(!C.c.B(w.a,new A.cw1()))return!0
return A.cvS(d)},
cvS(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.b.W(B.D(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
e94(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
e98(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).p(d)
return w==null?null:w.b[1]},
e95(d){var w=$.cVC()
return w.b.test(d)},
e97(d){var w=$.pH(),v=!0
if(!w.b.test(d)){w=$.cVJ().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
e96(d){var w=$.cVz()
if(!w.b.test(d)){w=$.cVA()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bRA:function bRA(){},
bUH:function bUH(d){this.a=d},
bUp:function bUp(d){this.a=d},
bVB:function bVB(){},
bVA:function bVA(d){this.a=d},
bVz:function bVz(){},
bUI:function bUI(){},
bUJ:function bUJ(){},
bUK:function bUK(){},
bUL:function bUL(){},
bUM:function bUM(){},
bUN:function bUN(){},
bUY:function bUY(){},
bV8:function bV8(){},
bVj:function bVj(){},
bVu:function bVu(){},
bVv:function bVv(){},
bVw:function bVw(){},
bVx:function bVx(){},
bVy:function bVy(){},
bUO:function bUO(){},
bUP:function bUP(){},
bUQ:function bUQ(){},
bUR:function bUR(){},
bUS:function bUS(){},
bUT:function bUT(){},
bUU:function bUU(){},
bUV:function bUV(){},
bUW:function bUW(){},
bUX:function bUX(){},
bUZ:function bUZ(){},
bV_:function bV_(){},
bV0:function bV0(){},
bV1:function bV1(){},
bV2:function bV2(){},
bV3:function bV3(){},
bV4:function bV4(){},
bV5:function bV5(){},
bV6:function bV6(){},
bV7:function bV7(){},
bV9:function bV9(){},
bVa:function bVa(){},
bVb:function bVb(){},
bVc:function bVc(){},
bVd:function bVd(){},
bVe:function bVe(){},
bVf:function bVf(){},
bVg:function bVg(){},
bVh:function bVh(){},
bVi:function bVi(){},
bVk:function bVk(){},
bVl:function bVl(){},
bVm:function bVm(){},
bVn:function bVn(){},
bVo:function bVo(){},
bVp:function bVp(){},
bVq:function bVq(){},
bVr:function bVr(){},
bVs:function bVs(){},
bVt:function bVt(){},
bUG:function bUG(){},
bUF:function bUF(d){this.a=d},
bUq:function bUq(){},
bUE:function bUE(d,e){this.a=d
this.b=e},
bUr:function bUr(){},
bUs:function bUs(d){this.a=d},
bUu:function bUu(){},
bUv:function bUv(d){this.a=d},
bUw:function bUw(d){this.a=d},
bUx:function bUx(d){this.a=d},
bUC:function bUC(d){this.a=d},
bUD:function bUD(d){this.a=d},
bUy:function bUy(d){this.a=d},
bUz:function bUz(){},
bUA:function bUA(){},
bUB:function bUB(d){this.a=d},
bUt:function bUt(){},
bWg:function bWg(d){this.a=d},
bWp:function bWp(d){this.a=d},
bWq:function bWq(){},
bWr:function bWr(){},
bVG:function bVG(){},
bW1:function bW1(){},
bVJ:function bVJ(){},
bVK:function bVK(d){this.a=d},
bVL:function bVL(){},
bVU:function bVU(d){this.a=d},
bVH:function bVH(d){this.a=d},
bVI:function bVI(d,e){this.a=d
this.b=e},
bVV:function bVV(d){this.a=d},
bVW:function bVW(){},
bVX:function bVX(d){this.a=d},
bVY:function bVY(){},
bVZ:function bVZ(){},
bW_:function bW_(d){this.a=d},
bW2:function bW2(){},
bW0:function bW0(d,e){this.a=d
this.b=e},
bVM:function bVM(){},
bVN:function bVN(d){this.a=d},
bVO:function bVO(d){this.a=d},
bVP:function bVP(){},
bVQ:function bVQ(){},
bVR:function bVR(d){this.a=d},
bVS:function bVS(d){this.a=d},
bVT:function bVT(d){this.a=d},
bWu:function bWu(d){this.a=d},
bWv:function bWv(d){this.a=d},
bWs:function bWs(d){this.a=d},
bWt:function bWt(){},
bWl:function bWl(){},
bWm:function bWm(){},
bWn:function bWn(){},
bWo:function bWo(){},
bW3:function bW3(d,e){this.a=d
this.b=e},
bW4:function bW4(d){this.a=d},
bW5:function bW5(){},
bW6:function bW6(d){this.a=d},
bWh:function bWh(){},
bWi:function bWi(d){this.a=d},
bWj:function bWj(){},
bWk:function bWk(){},
bWe:function bWe(){},
bWf:function bWf(){},
bWd:function bWd(d){this.a=d},
bWc:function bWc(d){this.a=d},
bW8:function bW8(d){this.a=d},
bW7:function bW7(){},
bWb:function bWb(d,e,f){this.a=d
this.b=e
this.c=f},
bW9:function bW9(d){this.a=d},
bWa:function bWa(){},
c3m:function c3m(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c4l:function c4l(){},
c4m:function c4m(d){this.a=d},
c3o:function c3o(d){this.a=d},
c3p:function c3p(d){this.a=d},
c3q:function c3q(d){this.a=d},
c3B:function c3B(d){this.a=d},
c3M:function c3M(d){this.a=d},
c3X:function c3X(d){this.a=d},
c47:function c47(d){this.a=d},
c4g:function c4g(d){this.a=d},
c4h:function c4h(d){this.a=d},
c4i:function c4i(d){this.a=d},
c4j:function c4j(d){this.a=d},
c3r:function c3r(){},
c3s:function c3s(d){this.a=d},
c3t:function c3t(d){this.a=d},
c3u:function c3u(d){this.a=d},
c3v:function c3v(d){this.a=d},
c3w:function c3w(d){this.a=d},
c3x:function c3x(d){this.a=d},
c3y:function c3y(d){this.a=d},
c3z:function c3z(d){this.a=d},
c3A:function c3A(d){this.a=d},
c3C:function c3C(d){this.a=d},
c3D:function c3D(d){this.a=d},
c3E:function c3E(d){this.a=d},
c3F:function c3F(d){this.a=d},
c3G:function c3G(d){this.a=d},
c3H:function c3H(d,e){this.a=d
this.b=e},
c3I:function c3I(){},
c3J:function c3J(d){this.a=d},
c3K:function c3K(d){this.a=d},
c3L:function c3L(d){this.a=d},
c3N:function c3N(d){this.a=d},
c3O:function c3O(){},
c3P:function c3P(){},
c3Q:function c3Q(){},
c3R:function c3R(d){this.a=d},
c3S:function c3S(){},
c3T:function c3T(d){this.a=d},
c3U:function c3U(d){this.a=d},
c3V:function c3V(d){this.a=d},
c3W:function c3W(d){this.a=d},
c3Y:function c3Y(d){this.a=d},
c3Z:function c3Z(d){this.a=d},
c4_:function c4_(d){this.a=d},
c40:function c40(d){this.a=d},
c41:function c41(d){this.a=d},
c42:function c42(d){this.a=d},
c3n:function c3n(){},
c43:function c43(d){this.a=d},
c44:function c44(d){this.a=d},
c45:function c45(d){this.a=d},
c46:function c46(d){this.a=d},
c48:function c48(d){this.a=d},
c49:function c49(d){this.a=d},
c4a:function c4a(d){this.a=d},
c4b:function c4b(d){this.a=d},
c4c:function c4c(d){this.a=d},
c4d:function c4d(d){this.a=d},
c4e:function c4e(){},
c4f:function c4f(){},
c4k:function c4k(d){this.a=d},
Oc:function Oc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.bh=""
_.jx=null
_.fp=!1
_.e7=d
_.e6=""
_.eM=!1
_.hI=null
_.hJ=0
_.jv=_.hv=!1
_.aZ=""
_.dC=e
_.cY=f
_.bk=""
_.d5=g
_.eN=_.ev=_.dK=""
_.eW=h
_.i3=null
_.j5=""
_.jw=i
_.lE=_.pb=_.ke=null
_.fA=j
_.n5=!1
_.kf=null
_.n6=""
_.n7=k
_.pc=l
_.qq=null
_.qr=!1
_.qs=""
_.mq=m
_.iS=!1
_.o6=""
_.n8=!1
_.lF=0
_.dU=!1
_.o7=""
_.kD=-1
_.lG=n
_.li=""
_.qt=-1
_.vi=null
_.te=!1
_.qu=0
_.tf=""
_.vj=-1
_.mr=!1
_.bO=_.ei=_.kE=""
_.e_=!1
_.bP=""
_.n9=!1
_.i4=null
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
_.aD=_.az=""
_.J=0
_.a9=""
_.ad=!1
_.aw=0
_.an=_.al=_.ak=null
_.ai=!1
_.aU=null
_.br=_.aL=_.aV=""
_.cC=!1
_.bl=_.b3=_.cK=_.cU=""
_.cD=!1
_.eC=_.dD=_.b2=_.dc=_.ds=_.cr=""
_.dt=!1
_.P=_.ed=""
_.a6=_.M=_.dE=!1
_.bn=_.by=_.X=""
_.bW=null
_.dj=""
_.fK=!1
_.hw=_.dV=""
_.eX=null
_.ee=""
_.eD=!1
_.hW=""
_.dd=null
_.jI=""
_.he=u
_.fB=v
_.fe=""},
aGK:function aGK(){},
aGV:function aGV(){},
aGW:function aGW(){},
aGX:function aGX(){},
aHH:function aHH(){},
aHI:function aHI(){},
aHJ:function aHJ(d){this.a=d},
aHj:function aHj(){},
aHk:function aHk(d){this.a=d},
aHm:function aHm(d){this.a=d},
aHn:function aHn(d){this.a=d},
aHl:function aHl(d){this.a=d},
aHo:function aHo(d){this.a=d},
aGY:function aGY(d){this.a=d},
aGZ:function aGZ(d){this.a=d},
aH_:function aH_(){},
aH0:function aH0(){},
aH1:function aH1(){},
aHq:function aHq(d,e){this.a=d
this.b=e},
aHD:function aHD(d,e){this.a=d
this.b=e},
aHr:function aHr(){},
aHs:function aHs(){},
aHE:function aHE(){},
aHF:function aHF(){},
aHG:function aHG(){},
aHv:function aHv(d){this.a=d},
aHw:function aHw(d){this.a=d},
aHx:function aHx(){},
aHy:function aHy(d){this.a=d},
aHz:function aHz(){},
aHp:function aHp(d){this.a=d},
aHA:function aHA(){},
aHB:function aHB(){},
aHC:function aHC(d){this.a=d},
aHt:function aHt(d){this.a=d},
aHu:function aHu(d){this.a=d},
aGL:function aGL(d){this.a=d},
aGM:function aGM(d){this.a=d},
aGN:function aGN(d){this.a=d},
aGO:function aGO(){},
aGP:function aGP(){},
aGQ:function aGQ(){},
aGR:function aGR(){},
aGS:function aGS(){},
aGT:function aGT(d){this.a=d},
aGU:function aGU(d){this.a=d},
aGJ:function aGJ(){},
aH3:function aH3(){},
aH4:function aH4(){},
aH5:function aH5(){},
aHb:function aHb(){},
aHc:function aHc(){},
aHd:function aHd(){},
aHe:function aHe(){},
aHf:function aHf(){},
aH2:function aH2(d){this.a=d},
aHg:function aHg(){},
aHh:function aHh(){},
aHi:function aHi(d){this.a=d},
aH6:function aH6(){},
aH7:function aH7(){},
aH8:function aH8(){},
aH9:function aH9(){},
aHa:function aHa(){},
cw1:function cw1(){},
oE(d,e){return new A.bu(D.ak,d,e,0,null,!1,!1,0,null,!1,null,!1)},
e6G(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.csa(j,d)
j.b=!1
v=new A.cs9(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.aA([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fv.ac(u)||D.z8.ac(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.aA([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fv.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fv.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.aA([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fv.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fv.h(0,d[j.a+1])
u.toString
return new B.aA([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fv.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fv.h(0,d[p]))
p=n}if(o.length>=3)return new B.aA([p-e,0,B.ar(o,null),!1])}m=j.a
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
df(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.da3(B.D(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=B.D(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1)
a2=B.D(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1)
v=B.D(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1)
a2=B.D(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1)
v=a1.a=B.D(a2,w," ")
u=C.b.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.dPo().aN(0,new A.cw5(a1))
t=B.c([],x.U)
for(a2=$.dKB().b8(0,a1.a),a2=new B.dE(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.b.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oE("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oE(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.D(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.D(p,q,".")}i=B.cB(j)
if(m==="k")t.push(new A.bu(D.Z,o,"",C.h.a7(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bu(D.Z,o,"",C.h.a7(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.ep(j,".",0)||k)t.push(new A.bu(D.Z,o,"",C.h.a7(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oE(o,"long_number"))
else{h=B.ar(j,a0)
t.push(new A.bu(D.Z,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bu(D.bU,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.c.aO(f,new A.cw6()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.q)(f),++e){d=f[e]
t.push(A.oE(d,d))}else t.push(A.oE(o,g))}return new A.pZ(A.e7y(A.e7E(t)))},
e7E(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.ak){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aC(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cto(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aC(e)
s=s==null?f:s.a===D.Z
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bu(D.Z,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.ak))break
q.push(d[p].c);++p}o=A.e6G(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a2b()
if(!t.b.test(j)){t=$.cOi()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.c.aa(t," ")
e.push(l==null?new A.bu(D.Z,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bu(D.Z,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
e7y(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.ct9(a2),a1=new A.cti(a2)
for(w=B.y(a2),v=w.c,w=w.i("cc<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.ak
q=!1
if(r){p=$.a2b()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.p(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aC(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bu(D.Z,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a2b()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.p(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aC(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.p(a0.$1(u+1),"of")?2:1
d.push(new A.bu(D.Z,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.Z){d.push(t)
continue}else{s=$.a2b()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cOT(a0.$1(n),"pound"))if(J.p(a0.$1(u+2),"of"))if(!B.ep(t.b,"\xa3",0)){s=u+3
r=new B.cc(a2,s,e,w)
r.e3(a2,s,e,v)
r=r.B(0,new A.ct8())
s=r}if(s){u=n
continue}t=new A.bu(D.Z,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cOi()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bu(D.Z,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cOi()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.e5d(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.p(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.p(a0.$1(u-1),"not")){p=!1
if(t.a===D.Z){o=B.b("^[a-z]",!0,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a2b()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.e6U(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.ak){p=$.iT().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bu(D.Z,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
e6U(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bU))break
if(d[v].a===D.Z)return!0;++v}return!1},
e5d(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.Z||u===D.bU)return!1
if(u===D.ak){v=$.iT().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
rT:function rT(d,e){this.a=d
this.b=e},
bu:function bu(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
pZ:function pZ(d){this.a=d},
aEh:function aEh(){},
aEf:function aEf(d){this.a=d},
aEg:function aEg(){},
csa:function csa(d,e){this.a=d
this.b=e},
cs9:function cs9(d,e,f){this.a=d
this.b=e
this.c=f},
cw5:function cw5(d){this.a=d},
cw6:function cw6(){},
cto:function cto(d){this.a=d},
ct9:function ct9(d){this.a=d},
cti:function cti(d){this.a=d},
ct8:function ct8(){},
oF:function oF(d,e,f){this.a=d
this.b=e
this.c=f},
cw3:function cw3(){},
cw4:function cw4(d){this.a=d},
cw2:function cw2(d){this.a=d},
cvW:function cvW(){},
ecv(d){return $.da2=d},
e9a(d){return d instanceof A.Oc&&d.bh.length!==0}},D,E,F,G,I,H,K
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[14],A)
D=c[34]
E=c[19]
F=c[33]
G=c[36]
I=c[32]
H=c[23]
K=c[35]
A.q0.prototype={}
A.DC.prototype={}
A.aFl.prototype={
gDX(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.E(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.q)(v),++t){s=v[t]
r=s.b
r=B.D(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.b.c6(C.b.W(B.D(r,q," ")),B.b("\\s+",!0,!1))
w.q(0,s.a,new B.as(r,A.da4(),B.y(r).i("as<1,i>")).aa(0," "))}p.b!==$&&B.aB()
p.b=w
o=w}return o},
gwp(){var w=this.a
return new B.n(w,new A.aFm(),B.y(w).i("n<1>"))},
ni(d){var w,v,u,t,s,r,q,p=this,o=A.x5(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u){t=w[u]
if(p.gDX().h(0,t.a)===o)return t}if(n>=4)for(n=p.gwp(),w=J.a_(n.a),n=new B.co(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gDX().h(0,s.a).split(" "),v)
if(r.length>1&&C.c.j(r,o)&&!$.iT().j(0,o))return s}for(n=$.zT(),n=new B.dI(n,B.F(n).i("dI<1,2>")).gH(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aFw(o))){t=p.vx(q.a)
if(t!=null)return t}}return null},
vx(d){var w,v,u,t,s,r=this,q=$.zT().h(0,d)
q.toString
for(w=r.gwp(),v=J.a_(w.a),w=new B.co(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gDX().h(0,t.a)
s.toString
if(u.B(0,new A.aFx(s)))return t}for(w=r.gwp(),v=J.a_(w.a),w=new B.co(v,w.b);w.k();){t=v.gu()
if(u.B(0,new A.aFy(" "+B.e(r.gDX().h(0,t.a))+" ")))return t}for(w=r.gwp(),v=J.a_(w.a),w=new B.co(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
Gx(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.d0M(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.q)(w),++s){r=w[s]
for(q=r.r,p=q.length,o=0;o<q.length;q.length===p||(0,B.q)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.D(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.b.W(B.D(l,k," "))
l=B.ep(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a06(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a1=e.gwp(),a2=B.a1(new B.n(a1,new A.aFp(e,a3),a1.$ti.i("n<u.E>")))
if(a2!=null)return new B.d(a2,d)
for(a1=a3.e.a,w=a1.length,v=a3.c,u=0;t=a1.length,u<t;a1.length===w||(0,B.q)(a1),++u){s=a1[u]
r=e.vx(s)
if(r!=null)return new B.d(r,s==="fuel"&&C.c.gE(a1)!=="fuel"?"Car":d)
q=$.dFC().h(0,s)
if(q==null)continue
for(t=q.length,p=d,o=0;o<q.length;q.length===t||(0,B.q)(q),++o){n=q[o]
for(m=e.gwp(),l=J.a_(m.a),m=new B.co(l,m.b),k=n.c.b,j=n.b;m.k();){i=l.gu()
h=i.b
h=B.D(h.toLowerCase(),"&","and")
g=B.b(a0,!0,!1)
h=C.b.W(B.D(h,g," "))
if(!j.b.test(h))continue
if(k.test(v))return new B.d(i,d)
if(p==null)p=new B.d(i,n)}}if(p!=null){f=B.a1(new B.n(q,new A.aFq(a3),B.y(q).i("n<1>")))
a1=p.a
w=f==null?d:f.a
return new B.d(a1,w==null?$.zT().h(0,s).a:w)}}if(t===0||!F.a1b.j(0,C.c.gE(a1)))for(a1=e.gwp(),w=J.a_(a1.a),a1=new B.co(w,a1.b);a1.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
m=v.b
m=B.D(m.toLowerCase(),"&","and")
l=B.b(a0,!0,!1)
m=C.b.W(B.D(m,l," "))
if(t.b.test(m))return new B.d(v,d)}return F.a08}}
A.aFz.prototype={
GH(d,e){var w,v,u,t,s,r,q,p,o=B.I(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u)o.D(0,w[u].b)
for(v=J.a_(e),t=B.y(w),s=t.i("n<1>"),t=t.i("ee<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.c.B(d,new A.aFE(r)))continue
if(this.aBF(Math.abs(r.a)))continue
q=o.a===1?o.gT(0):B.a1(new B.ee(new B.n(w,new A.aFF(r),s),new A.aFG(),t))
if(q!=null){p=E.Et(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aBF(d){var w=!1
if(C.e.S(d,100)===0)if(!C.c.B(this.b,new A.aFB(d))){w=B.b("(?<!\\d)"+C.e.a8(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.apR.prototype={
gqV(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.av(B.T(w),B.X(w),B.ak(w),0,0,0,0)
u.e!==$&&B.aB()
u.e=v
t=v}return t},
gjq(){var w=B.v(this.b,x.a)
C.c.C(w,this.f)
return w},
aXj(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c1O(j),h=new A.c1M(j),g=new A.c1P(),f=new A.c1H(j,new A.c1I(j)),e=j.c,d=$.dBQ().p(e)
if(d==null)d=$.dBN().p(e)
if(d!=null){e=d.b
w=e[1]
w.toString
v=i.$1(w)
w=v.b
u=B.aC(w)
if(u==null)return v
t=B.c([],x.R)
e=e[2]
e.toString
f.$3(u,e,t)
e=x.a
s=B.v(v.a,e)
C.c.C(s,t)
e=B.v(w,e)
C.c.C(e,t)
return new B.H(s,e,v.c)}d=$.dBB().p(e)
r=B.aC(J.bH(j.b,new A.c1F()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.H(j.gjq(),w,B.I(x.a))}q=new A.c1K()
d=$.dBJ().p(e)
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
s=e.p(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return i.$1(C.b.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dBL().p(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dBE().p(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dBG().p(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zi(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iL()
e=B.v(v.b,x.a)
C.c.C(e,m.b)
return new B.H(m.a,e,v.c)}d=$.dBK().p(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dBD().p(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.giV().vx("gifts")
e=v.b
w=J.am(e)
if(w.gt(e)>1&&l!=null)for(e=w.gH(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).p(e)
if(d!=null){e=new A.c1L(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.am(k)
if(e.gt(k)>1&&J.aE(m)>=e.gt(k)&&B.bl(k,0,x.N).aO(0,new A.c1G(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b4K(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aXj()
if(m!=null)return m
w=n.c
v=$.dBO().p(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zi(w,n.b,t,s).iL()
q=A.zi(w,r.a,"make it "+B.e(u[2]),s).iL()
s=r.b
u=x.a
w=B.v(s,u)
C.c.C(w,q.b)
u=B.bv(r.c,u)
u.C(0,q.c)
return new B.H(q.a,w,u.dv(J.dQt(s)))}p=$.dBH().p(w)
if(p==null)return null
w=new A.c2A(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zi(n.a,n.b,B.e(u[1])+C.h.ar(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iL()},
b3V(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.v(s.gjq(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.y(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.q)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aC(new B.n(m,new A.c2p(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.c.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b4C(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dBP().p(n)
if(m==null)return null
w=m.b
v=C.b.O(n,0,w.index)
w=w[1]
w.toString
w=A.df(w).a
u=B.a1(new B.n(w,new A.c2q(),B.y(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fa(u,D.ci)
s=new A.c2u()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.a_(r);q.k();)w.push(q.gu().aS())
q=o.d
p=A.zi(n,w,v,q).iL()
w=p.b
if(J.aE(w)>=2)w=!J.p(s.$1(w),t)&&!J.p(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zi(n,r,v,q).iL()},
aNO(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dBM().p(j)
if(i==null||!C.b.j(C.b.O(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.b.v(C.b.v(C.b.F(C.b.a5(j,i.gbp()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c0u()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c0v())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).p(w)
j=B.c([C.b.O(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbp()
j.push(C.b.a5(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.I(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.q)(j),++m){l=new A.apR(o,s,j[m],n,B.c([],u),B.I(t)).iL()
s=l.a
C.c.C(r,l.b)
q.C(0,l.c)}return new B.H(s,r,q.dv(B.e7(r,t)))},
iL(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b4K(),j=k==null?l.b4C():k
if(j==null)j=l.aNO()
if(j!=null)return j
k=l.c
w=C.b.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).p(w)
if(v!=null)if(!J.dt(l.b,new A.c2D())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.b.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.l7(B.D(t,s,""))
w=C.b.O(w,0,u.index)}r=A.df(C.b.v(C.b.F(B.aq(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c2E(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c2F()))
if(A.e_y(l,r))return new B.H(l.gjq(),l.f,l.r)
A.e_B(l,r)
l.aQ5(r)
if(!l.aBY(r))l.a7E(r.a)
if(l.w!=null){u=l.f
q=B.aC(u)
if(q==null)q=B.aC(J.bH(l.b,new A.c2G()))
if(q!=null){if(!C.c.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aU(u),s=t.gH(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.c.B(p,new A.c2H(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.q)(p),++m){q=p[m]
q.fy=k
q.Oz()}if(n!==0){l.b3V()
for(k=t.gH(u);k.k();)k.gu().dy=!1}return new B.H(l.gjq(),p,o)},
aBY(d){var w,v,u,t,s,r,q,p,o,n,m=J.bH(this.b,new A.c_l()),l=B.v(m,m.$ti.i("u.E"))
m=d.a
w=B.y(m).i("n<1>")
v=B.v(new B.n(m,new A.c_m(),w),w.i("u.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gc_()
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
if(n.length!==0)r.push(A.oE(n,n))}s=Math.abs(this.fa(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aQ5(d){var w,v,u,t,s,r,q,p=this
d.bR(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c0E())
d.bR(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c0F())
d.bR(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c0G())
d.bR(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c0I(d))
A.a1q(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.Z){s=u[w+1]
if(s.a===D.ak){t=$.iT().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.y(u)
r=s.c
s=s.i("cc<1>")
q=new B.cc(u,0,t,s)
q.e3(u,0,t,r)
q=B.v(q,v)
q.push(D.Fd)
s=new B.cc(u,t,null,s)
s.e3(u,t,null,r)
C.c.C(q,s)
d.a=q}}d.bR(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c0J())
if(A.dG(d.a).length===0)d.bR(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c0K())
d.bR(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c0L(d))
p.aWe(d)
p.aRa(d)
p.a.GI(d)
p.aRr(d)
p.aId(d)},
aRr(d){var w,v,u,t=B.I(x.N)
for(w=J.a_(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.L8(v))}for(w=A.uy(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u)t.D(0,w[u].c)
d.bR(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c1b(this,t,d))},
aWe(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bR(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c1A(this))
d.bR(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c1B())
d.bR(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c1C(this))
w=d.a
v=B.I(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.Z)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.Z){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.Z}}else s=!0}if(s){o=q.a===D.Z?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.ak||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.ak)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.Z){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.iT().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.Z||v.j(0,m))&&w[m].a!==D.bU
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.Z||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.c.B(C.c.b0(w,r,Math.min(m,u+4)),new A.c1D())||C.c.B(A.dG(C.c.b0(w,r,m)),new A.c1E())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.ak){s=$.iT()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.e0K(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aRa(d){var w,v,u=B.aC(J.bH(this.b,new A.c0X()))
if(u!=null&&u.at&&u.y!=null)d.bR(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c0Y())
if(!C.b.j(d.gc_(),"categor"))return
d.bR(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c0Z())
w=new A.c15()
v=new A.c0V(d,new A.c0T(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bR(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c1_(w))
d.bR(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c10())
d.bR(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c11())},
aId(d){d.bR(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c0m())
d.bR(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c0n())
d.bR(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c0o())
d.bR(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c0p())},
a7E(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aI([0],x.S),a9=B.I(x.N)
for(w=a6.b,v=J.aU(w),u=v.gH(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.L8(t))}for(u=a9.$ti,t=u.i("iQ<1>"),u=u.c,s=B.y(b0),r=s.c,s=s.i("cc<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fn)a8.D(0,q)
if(o===D.bU&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.c.b0(b0,a8.ep(0,I.jD),q)
k=A.uy(l)
if(!(C.c.B(k,new A.c_D(a9))&&C.c.aO(l,new A.c_E())&&C.c.aO(k,new A.c_F(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.ak)if(o===D.Z){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.cc(b0,q,a7,s)
n.e3(b0,q,a7,r)
n=n.fu(0,9)
j=new B.as(n,new A.c_Q(),n.$ti.i("as<aN.E,i>")).aa(0," ")+" "
n=$.dBI()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fn){h=!1
if(i===D.Z)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.iQ(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f_(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.ak){o=$.iT().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.v(a8,a8.$ti.c)
C.c.fW(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.c.b0(b0,n,d<o?f[d]:b0.length)
o=B.a1(a0)
a1=(o==null?a7:o.a)===D.fn?C.c.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.q)(a0),++a2){p=a0[a2]
if(p.a!==D.fn)o.push(p)}a3=a6.aUV(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.c.aO(a3,new A.c_R())&&!C.c.B(o,new A.c_S())){a4=a6.a9C(e)
if(a4.length===0)a5=a7
else{n=B.v(w,s)
C.c.C(n,t)
n=B.v(n,s)
C.c.C(n,a4)
a5=new A.yW(a6,n,o,a1,!0).iL()}if(a5!=null){o=B.v(a4,s)
C.c.C(o,a5.b)
C.c.C(t,o)
e=B.c([],a9)
continue}}if(A.dG(a3).length===0){n=B.v(w,s)
C.c.C(n,t)
if(n.length===0)a5=a7
else{n=B.v(w,s)
C.c.C(n,t)
a5=new A.yW(a6,n,o,a1,a6.y).iL()}if(a5!=null){C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gbb(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uy(o).length!==0||C.c.B(o,new A.c_T())){n=B.y(a3).i("n<1>")
m=B.v(C.c.b0(e,0,e.length-a3.length),u)
C.c.C(m,B.In(new B.n(a3,new A.c_U(),n),1,n.i("u.E")))
C.c.C(m,new B.n(a3,new A.c_V(o),n))
C.c.C(m,o)
e=m}else{n=B.v(e,u)
C.c.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.a9C(e)
n=B.v(w,s)
C.c.C(n,t)
n=B.v(n,s)
C.c.C(n,a4)
if(n.length!==0){a5=new A.yW(a6,n,o,a1,a6.y).iL()
if(a5!=null){C.c.C(t,a4)
C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gbb(w),B.F(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.v(e,u)
if(a1.length!==0)n.push(D.Fd)
C.c.C(n,o)
e=n}C.c.C(t,a6.a9D(e,!0))
C.c.cZ(t,new A.c_W())},
aUV(d){var w,v,u,t=C.c.hM(d,new A.c1m())
if(t<0){w=A.uy(d)
return!new B.n(w,new A.c1n(),B.y(w).i("n<1>")).gH(0).k()&&!C.c.B(d,new A.c1o())?D.ci:d}v=C.c.jM(d,new A.c1p(),t)
if(v<0)return D.ci
u=C.c.dB(d,v)
return A.uy(u).length===0?D.ci:u},
a9D(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.q)(d),++u){t=d[u]
if(t.a===D.dX&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.y(d).i("n<1>")
r=B.v(new B.n(d,new A.c_p(w),v),v.i("u.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.Z)v.push(q)
if(v.length===0)for(v=C.c.gH(r),p=new B.co(v,new A.c_q()),o=g.b,n=J.am(o);p.k();){m=v.gu()
if(n.ga2(o)||e)w.push(m)}else{l=g.aZe(r,v)
g.x=null
p=B.y(r).i("vI<1>")
k=B.a1(new B.n(new B.vI(r,new A.c_r(),p),new A.c_t(),p.i("n<u.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aHk(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.fr=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.pZ(C.c.dB(r,C.c.gG(v))).gc_()
v=p.b.test(v)}else v=!1
if(v)s.push(C.c.gG(s).aS())
g.b_6(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.q)(w),++u){h=w[u]
if(h.b.length!==0&&C.c.B(o.giV().a,new A.c_u(h)))continue
s.push(E.b9f(A.cSQ(h),p))}return s},
a9C(d){return this.a9D(d,!1)},
b_6(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.pZ(d).gc_()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.y(d).i("n<1>")
u=B.aC(new B.n(d,new A.c21(),v))
t=B.aC(new B.n(d,new A.c22(),v))
s=t==null?null:t.z
v=B.aC(new B.n(d,new A.c23(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.q)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.Z5(r,0)}if(q){l=u.w
m.d=l===0?o:B.av(B.T(o),B.X(o),B.ak(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
aZe(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c1T()
v=new A.c1Q(new A.c1R(A.dG(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.c.b0(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.c.b0(a1,0,a2[0]),C.c.b0(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.c.dB(i,f),C.c.b0(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.v(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.c.dB(C.c.gG(s),f),C.c.dB(a1,C.c.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.c.b0(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
Tu(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.FT(A.dG(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c_B(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fa(d,e){return this.Tu(d,e,null)},
aHk(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.pZ(a9).gc_(),a7=B.b(" ?[.,]",!0,!1),a8=B.D(a6,a7,"")
a7=B.y(a9)
w=a7.i("n<1>")
v=B.v(new B.n(a9,new A.c04(),w),w.i("u.E"))
u=B.a1(new B.n(a9,new A.c05(),w))
a7=a7.i("ee<1,f3>")
t=new B.ee(new B.n(a9,new A.c06(),w),new A.c0b(),a7)
s=B.a1(new B.n(t,new A.c0c(),a7.i("n<u.E>")))
if(s==null)s=B.a1(t)
r=B.a1(new B.n(a9,new A.c0d(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.Z5(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.b.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.b2s(a9,b0,a8)
if(m!=null){a7=new E.aK(a4.Tu(b0,D.ci,300),a5,"",q,a4.Uq(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.oZ(v)
k=l.a
j=l.b
i=l.c
h=A.dG(v)
g=A.FT(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aOv(a8,g)
n=a5
if(f){if(!J.p(g==null?a5:B.a1(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bP){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.Tu(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.giV().vx("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).p(a8)
if(d!=null){o=o.a
a0=B.a1(new B.n(o,new A.c0e(d),B.y(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aK(o,a1,j,q,a4.Uq(a9),a5,a5,a5,!1,!1,a4.aUT(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.c.B(a9,new A.c0f()))a2.z=null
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
a2.c=b1.c}if(r!=null)a4.Yq(a2,r)
if(C.b.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
Z5(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.av(B.T(w),B.X(w),B.ak(w)-e,12,0,0,0)}return w},
Uq(d){var w=B.y(d)
w=new B.ee(new B.n(d,new A.c27(),w.i("n<1>")),new A.c28(),w.i("ee<1,i>")).aa(0," ")
return B.D(w,"_"," ")},
Yq(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.giV().ni(w)
if(v!=null)d.fw(v.a)
else{d.b=null
d.y=A.cSQ(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aOv(d,e){var w,v,u,t=$.dPp()
if(t.b.test(d))return!1
t=e==null
if(J.p(t?null:B.a1(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dPm()
v=B.b("\\$?(\\d+)",!0,!1)
v=B.D(d,v,"1")
if(w.b.test(v))return!0
w=B.b("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1)
if(w.b.test(d))return!0
w=B.b("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:bought|gift|present)\\b",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1).p(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.Lo(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dj(this.b)&&this.f.length===0},
aUT(d,e,f){var w=B.aC(new B.n(d,new A.c1k(),B.y(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
b2s(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.q)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga1b().a
v=a3.gb6A()
r=v==null?d:v.a
v=new A.c2l(a6,w,new A.c2k(a6))
t=new A.c2n(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.y(a4).i("n<1>")
v=B.v(new B.n(a4,new A.c29(),v),v.i("u.E"))
o=A.FT(A.dG(v),a4)
n=!1
if(o!=null)if(!D.ezr.j(0,B.a1(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dBF()
l=!0
if(!v.b.test(a6)){v=$.cYt()
if(!v.b.test(a6)){v=$.cYs()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.c.j6(w,new A.c2a(q)).a)
if(a2.a!=null)return new B.d(C.c.j6(w,new A.c2b(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dBR()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a1(new B.n(w,new A.c2c(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.cYs().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a1(new B.n(w,new A.c2d(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.cYt()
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
return d}w=$.dBC()
if(w.b.test(a6)&&A.uy(a4).length<3){i=a3.gRO()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kp.prototype={}
A.yW.prototype={
gvA(){var w,v,u=this,t=u.f
if(t===$){w=J.bH(u.b,new A.bCS())
v=B.v(w,w.$ti.i("u.E"))
u.f!==$&&B.aB()
u.f=v
t=v}return t},
rC(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvA()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).p(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.v(e,x.a)
C.c.cE(t,new A.bCf())
A:{if("first"===u){t=C.c.gE(e)
break A}if("second"===u){t=B.uV(e,1)
break A}if("third"===u){t=B.uV(e,2)
break A}if("fourth"===u){t=B.uV(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.c.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.c.gG(t)
break A}t=C.c.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.b.bM(r," two")){s=s
s.toString
s=C.b.bM(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.y(e).c
q=u==="first"?B.bi(e,0,B.d6(2,"count",x.S),t).dH(0):B.bi(e,e.length-2,f,t).dH(0)}return new B.d(q,C.b.W(C.b.dg(d,v.index,w.gbp()," ref")))}}v=$.awG()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).p(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aC(new B.n(e,new A.bCg(B.ar(t,f)),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.W(C.b.dg(d,v.index,p.gbp()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aC(new B.n(e,new A.bCh(),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.y(e).i("cP<1>"),e=new B.cP(e,v),e=new B.b1(e,e.gt(0),v.i("b1<aN.E>")),t=this.a.a.a,s=B.y(t).i("n<1>"),v=v.i("aN.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.L8(r)
k=B.v(l,B.F(l).c)
C.c.cE(k,new A.bCi())
j=B.a1(new B.n(t,new A.bCj(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.q)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f_(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).p(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aP(C.b.bA(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.b.bfp(" ref ",3)
o=B.fr(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.c.cE(n,new A.bCk())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.q)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.b.W(B.D(m,v," ")))},
oO(d){var w,v,u,t
for(w=J.aU(d),v=w.gH(d);v.k();){u=v.gu()
t=u.aS()
t.db=null
u.db=t}for(v=J.a_(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.pZ(u).gc_():null}},
iL(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.c.B(b8,new A.bCw()))return b6
w=new A.pZ(b8).gc_()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.D(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.b.F(C.b.F(C.b.W(B.D(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvA()
v=B.y(w).i("n<1>")
t=B.aC(new B.n(w,new A.bCx(),v))
if(t==null)t=B.aC(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bH(b5.b,new A.bCy())
r=B.v(b8,b8.$ti.i("u.E"))
b8=r.length
if(b8===0)return C.b.ab(u,"undo")&&t!=null?b5.un(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.q)(r),++q){p=r[q]
w=p.db
w.toString
b5.a9E(p,w)}return new A.kp(B.e7(r,B.y(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).p(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.iT().j(0,n)){s=$.awG()
s=!s.b.test(u)&&b5.Dl(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.oO(B.c([t],x.R))
w=B.y(b8).i("n<1>")
k=B.v(new B.n(b8,new A.bCJ(),w),w.i("u.E"))
b8=B.bi(k,k.length-l,b6,B.y(k).c)
j=new A.bu(D.dX,new B.as(b8,new A.bCK(),b8.$ti.i("as<aN.E,i>")).aa(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cSQ(j)
t.Q=!1}else b5.a.Yq(t,j)
return new A.kp(B.aI([t],x.a),C.j)}}i=b5.Y3(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.oO(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kp(B.aI([t],x.a),C.j)}s=$.dvC()
g=s.p(u)
f=b5.rC(u)
e=B.aC(new B.n(w,new A.bCL(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.c.B(b8,new A.bCM())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.b.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.y(m).i("n<1>")
a0=B.v(new B.n(m,new A.bCN(e),d),d.i("u.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.oO(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kp(B.e7(a0,B.y(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).p(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).p(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rC(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.v(new B.n(w,new A.bCO(a7),v),v.i("u.E"))
w=$.awG()
if(w.b.test(u))return b5.un(a0)
return b5.a7f(a0,C.b.W(C.b.F(C.b.O(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.v(new B.n(w,new A.bCP(f),v),v.i("u.E"))
return b5.un(b8)}v=$.awG()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.un(w)
if(d)return b5.un(f.a)
return b5.Dl(C.b.F(u,v,b7)).length===0?b5.un(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.un(w)
if(g!=null&&m)return b5.a7f(w,C.b.W(C.b.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aU(w)
b0=B.aC(v.aW(w,new A.bCQ()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.a9E(b0,b8)
b8=B.aI([b0],x.a)
b8.C(0,b5.un(a0).a)
return new A.kp(b8,C.j)}b1=C.b.ab(a9,"ref")||C.b.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bCz(),B.y(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.D(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.b.W(B.D(b8,s,b7))
b4=b5.aD7(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.Dl(B.D(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gH(w);b8.k();)b8.gu().dy=!1
C.c.gG(a0).dy=!0
return new A.kp(B.I(x.a),C.j)}return b6}return b5.aD6(B.c([t],x.R),u,!1)},
a9E(d,e){d.a=e.a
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
un(d){var w,v,u
this.oO(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kp(B.e7(d,B.y(d).c),C.j)},
Dl(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oE(t,t))}r=A.uy(r)
w=B.y(r).i("n<1>")
r=B.v(new B.n(r,new A.bCe(),w),w.i("u.E"))
return r},
Tw(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.y(t).i("n<1>")
r=s.i("u.E")
q=B.v(new B.n(t,new A.bBT(),s),r)
p=B.aC(new B.n(t,new A.bBU(),s))
o=B.v(new B.n(t,new A.bBV(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a1(o)
n=r==null?e1:r.z}m=C.c.gG(e3).z!=null&&!C.c.B(t,new A.bC4())?A.e9b(e4,e0.a.gqV()):e1
l=B.aC(new B.n(t,new A.bC5(),s))
k=B.a1(new B.n(t,new A.bC6(),s))
s=m==null
r=s?e4:C.b.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1),e2)
r=B.D(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1)
i=B.D(r,j,e2)
h=C.c.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1).p(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.c.B(e3,new A.bC7())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dEn.h(0,f)
if(r==null)r=B.aX(f==null?"":f,e1)
if(r==null){r=B.a1(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.oO(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a7(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kp(B.e7(e3,B.y(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.Dl(i).length===0){a1=C.c.gG(e3).aS()
a1.db=null
if(p!=null)a1.oB(p.w,e0.a.d)
return new A.kp(B.I(x.a),B.c([a1],x.R))}a2=e0.Dl(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.c.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.c.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.oO(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fa(q[a6],e0.mb(t)))
t.a=t.a<0?-s:s}return new A.kp(B.e7(e3,B.y(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fa(e,e0.mb(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.kp(B.I(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.c.gT(a2).c.length>3)if(e4===C.c.gT(a2).c)if(q.length===0)if(A.dG(a2).length===0)if(e0.a.a.giV().ni(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.oO(B.c([h],x.R))
h.c=A.l7(C.c.gT(a2).b)
h.as=h.y=h.b=null
return new A.kp(B.aI([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.q)(t),++d){b5=t[d]
if(b5.a===D.ak)b1.push(b5)}b6=A.dG(b1)
b1=e0.a.a
b4=b1.giV()
b7=B.y(a2).i("as<1,i>")
b8=b4.ni(new B.as(a2,new A.bC8(),b7).aa(0,e2))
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
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.q)(t),++d){b5=t[d]
if(b5.a===D.ak){b0=$.cOa()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.oZ(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.c.B(b6,new A.bC9()))b2=b8
else if(b6.length!==0||b4.Gx(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.oO(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.q)(e3),++d)e3[d].as=new B.as(a2,new A.bCa(),b7).aa(0,e2)
return new A.kp(B.e7(e3,B.y(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).p(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.zx(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.oO(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.q)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.fr=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f3(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.PP(B.av(2024,1,c7,0,0,0,0),d2.gqV())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eH(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.av(B.T(d3),B.X(d3),B.ak(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.PP(d7,d2.gqV())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.Z5(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.Yq(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dG(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kp(B.e7(e3,B.y(e3).c),C.j)},
a7f(d,e,f,g){return this.Tw(d,e,f,g,!1)},
aD7(d,e,f,g){return this.Tw(d,e,f,!1,g)},
aD6(d,e,f){return this.Tw(d,e,f,!1,!1)},
mb(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bP)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oE(u,u))}return t},
Y3(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).p(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.y(w).i("n<1>")
u=B.a1(new B.n(w,new A.bCs(),v))
if(u==null||new B.n(w,new A.bCt(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.q)(w),++s){r=w[s]
if(r.a===D.ak)v.push(r)}w=this.a
q=w.fa(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.fr=q
return new A.kp(B.aI([e],x.a),C.j)}p=w.a.oZ(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.oO(B.c([e],m))
e.bo(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aK(l,t,n,e.d,w.Uq(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kp(B.aI([e],x.a),B.c([k],m))}}
A.FZ.prototype={
giV(){var w=this.ch
return w===$?this.ch=new A.aFl(this.a):w},
aT(d,e,f){return A.zi(this,d,e,f==null?new B.ae(Date.now(),0,!1):f).iL()},
F7(d,e){return this.aT(d,e,null)},
Bq(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.q)(d),++u)w.push(d[u].aS())
w=this.F7(w,e).c
return w.gaF(w)},
eQ(d){var w=A.df(d).a
if(C.c.B(w,new A.aGy())||new B.n(w,new A.aGz(),B.y(w).i("n<1>")).gt(0)>=9)return!1
return A.dG(w).length!==0||this.jO(d).a!=null},
cR(d){return this.jO(d).a},
jO(d){var w=this.oZ(A.df(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
v4(d,e){var w=this.giV().ni(d)
w=w==null?null:w.a
return w==null?this.jO(d+" "+e).a:w},
qL(d){var w,v=A.df(d)
this.GI(v)
w=v.a
w=B.a1(new B.n(w,new A.aGF(),B.y(w).i("n<1>")))
return w==null?null:w.z.a},
gX1(){var w,v=this,u=v.CW
if(u===$){w=new A.aGs(v).$0()
v.CW!==$&&B.aB()
v.CW=w
u=w}return u},
ga1b(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.y(u).i("n<1>")
v=B.a1(new B.n(u,new A.aGA(),w))
w=v==null?B.a1(new B.n(u,new A.aGB(),w)):v
u=w==null?C.c.gE(u):w}return u},
gb6A(){var w=B.a1(J.bH(this.gX1(),new A.aGu()))
return w==null?null:w.b},
gRO(){var w=B.a1(J.bH(this.gX1(),new A.aGG()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a1(new B.n(w,new A.aGH(),B.y(w).i("n<1>")))}return w},
GI(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a_(this.gX1());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f_(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.c.B(q,new A.aGD(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bR(r,new A.aGE(v,d))}},
oZ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.y(d),h=new B.ee(new B.n(d,new A.aGv(),i.i("n<1>")),new A.aGw(),i.i("ee<1,i>")).aa(0," "),g=A.FT(A.dG(d),d),f=A.uy(d),e=A.dTo(f)
i=this.giV()
w=i.Gx(h)
if(w!=null)return new B.aP(w,g==null?e:A.cPQ(g,w),j)
for(v=f.length,u=this.a,t=B.y(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.q)(f),++q){p=f[q]
o=B.a1(new B.n(u,new A.aGx(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aP(o,!r||f.length===1?"":A.cPQ(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.q)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.f)if(B.ep(m," ",0))n=B.ep(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.ep(m,i,0)}else i=!0
l=i?"":g.d
i=B.D(l,"_"," ")
return new B.aP(o,i.length===0?i:i[0].toUpperCase()+C.b.a5(i,1),j)}}if(s)return new B.aP(j,e,j)
k=i.a06(g)
o=k.a
return new B.aP(o,A.cPQ(g,o),k.b)}}
A.c3m.prototype={
dn(d,e){var w,v,u=this,t=$.d6y.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.d6y.q(0,d,t)}w=t.p(u.b)
if(w==null)return!1
e.$1(w)
t=C.b.dg(u.b,w.b.index,w.gbp()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.D(t,v," ");++u.ch
return!0},
aH2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dn("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3o(e))
if(e.c==null)e.dn("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c3p(e))
e.dn("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c3q(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3B(e))
e.dn("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c3M(e))
e.dn("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c3X(e))
e.dn("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c47(e))
e.dn("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c4g(e))
e.dn("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c4h(e))
e.dn("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c4i(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c4j(e))
e.dn("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c3r())
if(!e.dn("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c3s(e)))if(!e.dn("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c3t(e)))e.dn("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c3u(e))
e.dn("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3v(e))
e.dn("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c3w(e))
if(e.f==null)e.dn("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3x(e))
if(e.f!=null)if(!(e.dn("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c3y(e))||e.dn("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c3z(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3A(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c3C(e))
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c3D(e))
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c3E(e))
e.dn("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c3F(e))
e.dn("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c3G(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).p(e.b)
if(u!=null){e.dn("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c3H(e,u))
if(e.ax)e.dn("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c3I())}e.dn("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3J(e))
e.dn("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c3K(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3L(e))
for(t=0;t<3;++t)if(!e.dn("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c3N(e)))break
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c3O())
e.dn("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c3P())
e.dn("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c3Q())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dn("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c3R(e)))e.dn(a0,new A.c3S())
e.dn("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3T(e))
if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c3U(e)))if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c3V(e)))if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c3W(e)))e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c3Y(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dn("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c3Z(e))
if(e.d==null)e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c4_(e))
e.dn(a1,new A.c40(e))
e.dn("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c41(e))
e.dn("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c42(e))
e.dn("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c43(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dn(w[s],new A.c44(e)))break
e.dn("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c45(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dn("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c46(e))
if(e.Q){e.dn("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c48(e))
if(!e.dn("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c49(e)))if(!e.dn("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c4a(e)))if(!e.dn(a1,new A.c4b(e)))if(!e.dn("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c4c(e)))e.dn("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c4d(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dC2()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dn("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c4e())
w=B.b(a2,!1,!1).b8(0,e.b)
r=B.v(w,B.F(w).i("u.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.D(w,v," ")
v=$.dBW()
w=B.D(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.D(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.b.W(B.D(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dG(A.df(q).a)
if(p.length===0||new B.n(p,new A.c4f(),B.y(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.c([],x.s)
for(v=[C.b.O(e.b,0,C.c.gT(r).b.index),C.b.a5(e.b,C.c.gT(r).gbp())],n=v.length,s=0;s<n;++s){m=B.a1(A.dG(A.df(v[s]).a))
m=m==null?d:B.a1(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c4k(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.c.gT(r).b[0]
n.toString
if(v.b.test(n)){v=C.c.gT(r).b[0]
v.toString
v=C.h.S(A.bC(C.b.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.c.gT(r).b[0]
v.toString
v=A.bC(C.b.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.c.gT(r).b[0]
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).b8(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.b.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.ar(h,2)}}
A.Oc.prototype={
aXZ(d,e,f,g){var w,v,u,t,s,r=null,q=B.aC(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dcZ().p(f)
p=!0
if(w!=null)if(A.d0W(q.c)){p=w.b[2]
p.toString
p=A.d0W(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aT(e,v,g)
v=u.a
t=B.aC(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.KQ(d,v,p,g)
p=B.bv(u.c,x.a)
p.C(0,s.c)
return new B.H(s.a,s.b,p)},
b2H(d,e,f){var w,v,u,t,s,r,q=this
if(q.dC.length===0){w=$.lA()
v=q.aZ
w=w.b.test(v)||J.aE(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.df(q.aZ).a
t=A.df(f).a
w=!0
if(C.c.B(A.dG(u),new A.aHH()))if(C.c.B(A.dG(t),new A.aHI())){w=B.v(u,x.F)
C.c.C(w,t)
w=C.c.B(A.dG(w),new A.aHJ(u))}if(w)return!1
s=d.eQ(q.aZ)?d.cR(q.aZ):null
r=J.u5(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eI(){var w=this,v=A.aGI()
v.Jr(w)
v.dK=w.dK
v.eW=w.eW
v.i3=w.i3
v.j5=w.j5
v.jw=w.jw
v.ke=w.ke
return v},
Jr(d){var w,v,u,t,s=this
s.bh=d.bh
s.jx=d.jx
s.fp=d.fp
s.hv=d.hv
s.pb=d.pb
s.lE=d.lE
w=B.v(d.fA,x.S)
s.fA=w
s.n5=d.n5
s.kf=d.kf
s.n6=d.n6
s.n7=d.n7
s.pc=d.pc
s.qq=d.qq
s.qr=d.qr
s.qs=d.qs
s.mq=d.mq
s.iS=d.iS
s.n8=d.n8
s.lF=d.lF
s.e_=d.e_
s.ei=d.ei
s.bO=d.bO
s.vj=d.vj
s.mr=d.mr
s.kE=d.kE
s.vi=d.vi
s.te=d.te
s.tf=d.tf
s.qt=d.qt
s.li=d.li
s.lG=d.lG
s.o7=d.o7
s.kD=d.kD
s.dU=d.dU
s.bk=d.bk
w=B.c([],x.R)
for(v=d.d5,u=v.length,t=0;t<v.length;v.length===u||(0,B.q)(v),++t)w.push(v[t].aS())
s.d5=w
w=B.v(d.e7,x.N)
s.e7=w
s.e6=d.e6
s.eM=d.eM
s.hI=d.hI
s.hJ=d.hJ
s.jv=d.jv
s.n9=d.n9
s.i4=d.i4
s.aZ=d.aZ
s.dC=d.dC
s.cY=d.cY
s.eN=d.eN
s.ev=d.ev
s.qu=d.qu},
aip(d){var w,v,u,t=this
if(t.ke==null||t.j5.length===0||t.dK.length===0)return!1
w=t.j5+" "+t.dK
if(w.length+d.length>160)return!1
if(A.bVC(w,d))return!0
v=$.lA()
u=t.j5
v=v.b
if(v.test(u)){u=t.dK
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cSJ(w,d,t.jw.length===0)},
dz(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.dTd(f),i=x.R,h=B.c([],i)
for(w=J.aU(e),v=w.gH(e);v.k();){u=v.gu()
if(u.e&&u.a!==0)h.push(u)}if(j!=null&&h.length!==0){t=j.a?h:B.c([C.c.gG(h)],i)
for(i=t.length,h=j.b,s=0;s<t.length;t.length===i||(0,B.q)(t),++s){r=t[s]
q=E.Et(h)
w=r.ch=q.a
if(!q.b)r.f=!0
p=Math.abs(r.a)
if(p<1e4)if(!C.eg.ac(w)){w=C.bl.h(0,w)
w=C.bQ.j(0,w==null?"":w)}else w=!0
else w=!1
if(w){w=Math.abs(p*100)
r.a=r.a<0?-w:w}}return new B.H(e,C.j,B.bv(t,x.a))}o=A.d0R(f)
i=B.c([],i)
for(h=w.gH(e);h.k();)i.push(h.gu().aS())
h=o==null
n=h?null:o.a
if(n==null)n=f
m=$.dvZ().p(n)
v=!1
if(w.gaF(e))if(m!=null){u=m.b
if(u[1].length!==0||C.b.j(u[2].toLowerCase()," and ")){v=u[2]
u=v
u.toString
v=C.b.j(u," ")&&$.EI().ac(v.toLowerCase())}}if(v)n="then "+B.e(m.b[2])
if(w.gaF(e)){w=$.dvY()
w=w.b.test(n)}else w=!1
if(w)return new B.H(e,C.j,B.I(x.a))
l=A.e_X(n)
if(l!=null&&this.aSQ(d,e,n,l,g))n="make it "+l
k=this.agw(d,e,n,g)
if(k==null)k=this.Dm(d,e,n,g)
if(!h)o.GH(i,k.a)
A.dTc(i,k)
return k},
a1p(d,e,f){return this.dz(d,e,f,null)},
aSQ(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aC(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.n5){l=$.lA()
w=n.dK
if(!l.b.test(w)){l=n.dK
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.d64(l))}else l=!1}if(l)return!1
v=A.bC(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aU(e)
t=l.cw(e,0,new A.aHj(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eI()
w=B.c([],x.R)
for(r=l.gH(e);r.k();)w.push(r.gu().aS())
q=s.agw(d,w,f,h)
if(q==null)q=s.Dm(d,w,f,h)
r=q.b
p=J.am(r)
if(p.ga2(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gT(0)===C.c.gG(w)&&Math.abs(r.gT(0).a)===C.h.a7(v)&&r.gT(0).c!==m.c&&J.aE(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aO(0,new A.aHk(w))&&J.aE(q.a)===l.gt(e)+1},
agw(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.FZ){w=J.am(e)
if(!w.ga2(e))if(w.gG(e).e)if(!i.n5)if(i.fA.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.c.B($.cYd(),new A.aHm(f))){w=$.cY8()
if(!w.b.test(f)){w=$.cYa()
if(!w.b.test(f)){w=$.cYg()
if(!w.b.test(f)){w=$.cYe()
if(!w.b.test(f)){w=$.dd3()
if(!w.b.test(f)){w=$.cVD()
w=!w.b.test(f)}else w=!1
if(!w){w=$.lA()
v=i.dK
w=w.b
u=!1
if(!w.test(v)){v=$.dcW()
t=i.dK
if(!v.b.test(t)){v=$.dcX()
u=i.dK
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cSJ(i.dK,f,i.eW.length===0))if(!i.aip(f)){if(!w.test(f)){w=$.cNp()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dd5()
w=C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(A.DM(f),$.dcG(),""),$.dcJ(),""),$.ddf(),""),$.cNo(),"bill "),$.dcN(),""),$.dde()," "),$.dcO(),""),$.dcL(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eI()
w=x.R
v=B.c([],w)
for(u=J.aU(e),t=u.gH(e);t.k();)v.push(t.gu().aS())
s=g.Dm(d,v,f,a0)
r=u.aO(e,new A.aHn(s))
q=C.b.W(A.DM(f))!==C.b.W(f)
p=J.aE(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.aGI()
n=o.Dm(d,C.j,C.b.F(f,$.cVB(),""),a0).a
g=J.am(n)
if(g.gt(n)!==1)return h
m=g.gT(n)
l=B.e7(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.cVD()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.lA()
g=!g.b.test(f)||A.dG(A.df(f).a).length===0}if(g)return h
if(m.a>0){g=$.ddg()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.cVI()
if(v.b.test(g)){g=$.cNo()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dG(A.df(f).a).length===0){g=$.cNo()
if(!g.b.test(f)){g=$.dcx()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aHo(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.Jr(o)
i.dK=f
i.i3=null
g=B.v(e,x.a)
g.push(m)
return new B.H(g,B.c([m],w),F.aH)},
Dm(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.dK
v=d.i3
u=v!=null
t=!1
if(u)if(A.cSJ(w,a4,d.eW.length===0)){if(d.ke!=null){s=d.j5
s=s.length!==0&&A.bVC(s+" "+w,a4)&&!A.bVC(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.aip(a4)
else u=!1
if(u){r=d.eW
if(!t){w=d.j5+" "+w
u=d.ke
u.toString
r=d.jw
v=u}d.ke=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.q)(r),++p)s.push(r[p].aS())
d.Jr(v)
d.i3=null
o=d.Dm(a2,s,w+" "+A.d6g(a3,a1.a),a5)
s=B.c([],u)
for(q=J.a_(o.a),n=J.am(a3);q.k();){m=q.gu()
l=B.a1(n.aW(a3,new A.aGY(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.q)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.H(s,u,F.aH)}d.ke=d.i3
d.j5=w
d.jw=d.eW
u=A.aGI()
u.Jr(d)
d.i3=u
d.eN=w
d.dK=a4
u=x.R
s=B.c([],u)
for(q=J.aU(a3),n=q.gH(a3);n.k();)s.push(n.gu().aS())
d.eW=s
if(q.gaF(a3)){s=$.dAU()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.c.B($.cYd(),new A.aGZ(a1)))s=q.gaF(a3)&&A.e0b(a3,a1.a)
else s=n
else s=n
if(s)return new B.H(a3,C.j,B.I(x.a))
s=$.dd8()
if(s.b.test(w)){s=$.dcK()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.H(a3,C.j,B.I(x.a))
a1.a=C.b.v(a1.a,$.cVJ(),new A.aH_())
s=!1
if(q.gaF(a3)){n=$.cYb()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dcT()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.b.v(C.b.v(C.b.F(C.b.F(C.b.F(a1.a,$.dAZ(),""),$.dAK(),""),$.dBl(),"two times "),$.dBd(),new A.aH0()),$.dzT(),new A.aH1())
a1.a=a4
s=$.cYe().p(a4)
j=s==null?a0:s.b[1]
s=B.aC(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bC(j)*200>i&&A.bC(j)*100<i)a1.a="make it "+j
a4=A.d6g(a3,A.DM(a1.a))
a1.a=a4
h=C.b.F(a4,$.cYn(),"")
if(h.length===0&&q.gaF(a3))return new B.H(a3,C.j,B.I(x.a))
s=$.lA()
if(s.b.test(h))a1.a=h
if(q.ga2(a3)){s=$.dw2().p(a1.a)
s=s==null?a0:s.b[1]
d.ev=s==null?d.ev:s}else{s=$.dwG()
n=a1.a
if(s.b.test(n))d.ev=""}s=a1.a
g=$.dxV().p(s)
k=B.aC(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.d6d(n)
s=s[2]
s.toString
s=C.h.a7((n-A.bC(s))*100)===Math.abs(k.a)}if(s)return new B.H(a3,C.j,B.I(x.a))
f=d.qu
o=A.e0n(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gH(a3);s.k();)u.push(s.gu().aS())
o=d.LV(a2,a3,d.bP,a5)
A.e0o(d,a2,u,o,d.bP)}if(d.qu===f)d.qu=0
if(d.ev.length!==0&&J.dd(o.b)){u=B.a1(a2.aT(C.j,"lunch 1 on "+d.ev,a5).b)
e=u==null?a0:u.d
for(u=J.a_(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
LV(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.am(b9),b6=b5.gt(b9),b7=b4.pb
b4.pb=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.lE
if(w!=null)w=w>=b6||C.c.B(b4.fA,new A.aHq(b6,b9))
else w=!1
if(w){b4.lE=null
b4.fA=B.c([],x.t)
b4.n5=!1}v=new A.aHD(b4,b9)
if(b6>1){w=$.dd_()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aT(b9,"put them together",c1)
b4.aZ=""
return u}t=$.dcH().p(c0)
w=b7!=null
if(w&&t!=null&&C.b.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bo(b5-C.h.a7(b5/w))
b4.pb=b7
return v.$1(B.aI([s],x.a))}r=$.dcy().p(c0)
q=!1
if(r!=null){p=$.cNq()
o=b4.bk
if(!p.b.test(o)){p=r.b[2]
if(!C.b.ab(p.toLowerCase(),"and")){q=p
q.toString
q=!C.c.B(A.dG(A.df(q).a),new A.aHr())&&b5.B(b9,new A.aHs())}}}if(q){b5=r.b
n=b4.LV(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.lE!=null){m=b4.LV(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bv(n.c,x.a)
b5.C(0,m.c)
return new B.H(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cNr()
if(w.b.test(c0)){s.bo(k)
s.fr=0
return v.$1(B.aI([s],x.a))}i=$.cVH().p(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).p(j)
if(i!=null&&h!=null){g=new A.aHE()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bo(k)
s.fr=0
p=h.gbp()
q=q[1]
q.toString
e=C.b.dg(j,w.index,p,q)
for(w=b5.gH(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aT(b9,e,c1)
for(w=b5.gH(b9);w.k();)w.gu().dy=!1
if(J.dj(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.pb=new B.aP(l,k,e)
return v.$1(B.aI([s],x.a))}}}}f=b4.lE
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.fA.length!==0){q=$.cNr()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.c.np(b4.fA))
s.bo(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aS()
t.e=!1
return v.$1(B.aI([s,t],x.a))}d=$.dd6().p(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jO(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.I(x.a))
s.db=null
s.db=s.aS()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.l7(b5)
if(w)s.fw(a1)
else s.b=null
return v.$1(B.aI([s],x.a))}a3=$.dcU().p(c0)
if(a3!=null){q=b4.fA
a4=B.a1(new B.as(q,new A.aHv(b9),B.y(q).i("as<1,aK>")).nz(0,new A.aHw(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aS()
a4.e=!1
return v.$1(B.aI([a4],x.a))}}q=$.cVF()
if(q.b.test(c0)&&b4.fA.length!==0){q=A.df(c0).a
p=B.y(q).i("n<1>")
a5=B.v(new B.n(q,new A.aHx(),p),p.i("u.E"))
if(a5.length!==1)a6=0
else{q=b4.fA
if(C.c.gT(a5).f)p=C.c.gT(a5).d
else{p=C.c.gT(a5).e
p=(p==null?0:p)*100}a6=C.c.cw(q,p,new A.aHy(b9),x.S)}if(a6>0){s.db=null
s.db=s.aS()
s.bo(a6)
return v.$1(B.aI([s],x.a))}}q=$.cNq()
if(q.b.test(c0)){q=$.lA()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gH(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hM(b9,new A.aHz())
if(a7>=0){q=$.dd9()
q=q.b.test(c0)}else q=!1
if(q){b4.lE=a7
b4.fA=B.c([],x.t)
b4.n5=!0
return v.$1(B.I(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gH(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aNb(b8,b9,c0,c1)
a8=new A.aHp(u)
b5=B.c([],q)
o=u.a
a9=J.am(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.p(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.am(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.c.B(A.df(c0).a,new A.aHA())
if(b4.n5&&w){b2=!1
if(b0.length===1)if(C.c.gT(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.c.gT(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.c.gT(b0))<a8.$1(f)&&!C.c.B(A.dG(A.df(c0).a),new A.aHB())}if(b2){a9.h(o,f).bo(a8.$1(f)-a8.$1(C.c.gT(b0)))
C.c.D(b4.fA,C.c.gT(b0))
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.H(o,b1,b5)}if(b3&&b0.length!==0)b4.n5=!1}if(w&&b0.length===0&&b5.length===1){l=C.c.gT(b5)
if(C.c.j(b4.fA,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bo(a6)
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.H(o,b1,b5)}if(l===f){w=$.cVF()
w=w.b.test(c0)}else w=!1
if(w){a6=C.c.cw(b4.fA,a8.$1(l),new A.aHC(a8),x.S)
if(a6>0)a9.h(o,l).bo(a6)
return u}}w=$.cNq()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.c.gT(b5)]-a8.$1(C.c.gT(b5))===C.c.cw(b0,0,new A.aHt(a8),x.S)){if(b4.lE!==C.c.gT(b5))b4.fA=B.c([],q)
b4.lE=C.c.gT(b5)
w=B.v(b4.fA,x.S)
C.c.C(w,b0)
b4.fA=w}else if(b5.length===0&&b0.length>1){b4.lE=C.c.gE(b0)
w=x.S
q=b4.fA=B.bi(b0,1,null,w).dH(0)
a6=B.bi(q,1,null,B.y(q).c).cw(0,a8.$1(C.c.gE(b0)),new A.aHu(a8),w)
w=$.dcY()
if(w.b.test(c0)&&a6>0)a9.h(o,C.c.gE(b0)).bo(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.c.gT(b5)).e){q=$.dcz()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.pb=new B.aP(C.c.gT(b5),p[C.c.gT(b5)],c0)
return u},
aNb(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.cVC()
if(!a0.b.test(a3)){a0=!1
if(J.dd(a2)){w=$.lA()
if(!w.b.test(a3))if(!C.b.j(a3.toLowerCase(),"categor")){a0=$.dcB()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.H(a2,C.j,B.I(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aU(a2),u=v.gH(a2);u.k();)w.push(u.gu().aS())
if(d.bk.length!==0&&v.gaF(a2)&&d.cY.length!==v.gt(a2)&&d.d5.length===v.gt(a2)&&B.bl(a2,0,x.a).aO(0,new A.aGL(d))){d.aZ=d.bk
d.cY=d.dC=w}t=$.dd1().p(a3)
if(t!=null&&C.b.W(d.bk).toLowerCase()===t.b[2].toLowerCase()&&d.d5.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bl(a2,0,x.a),w=J.a_(a0.a),a0=a0.b,v=new B.bX(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a2(B.aY())
u.b.d=d.d5[u.a].d}d.aZ=d.bk=""
a0=t.b
return d.KQ(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dd4()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bk
u=u.b.test(s)}else u=!1
if(u){r=d.bk+" "+a3
w=B.c([],a0)
for(u=d.d5,s=u.length,q=0;q<u.length;u.length===s||(0,B.q)(u),++q)w.push(u[q].aS())
p=a1.aT(w,r,a4)
w=B.c([],a0)
for(u=J.a_(p.a);u.k();){s=u.gu()
o=B.a1(v.aW(a2,new A.aGM(s)))
w.push(o==null?s:o)}d.bk=r
d.aZ=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.q)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.H(w,a0,B.I(x.a))}d.bk=a3
d.d5=w
m=d.aZ.length!==0&&d.cY.length===v.gt(a2)&&B.bl(a2,0,x.a).aO(0,new A.aGN(d))
l=!0
if(!d.jv)if(!d.n9){if(d.i4==null){u=$.lA()
if(!(u.b.test(a3)&&v.B(a2,new A.aGO())))if(d.jx==null)if(d.e7.length===0)if(d.e6.length===0)if(!d.eM)if(!d.hv)if(!d.fp){u=$.a1K()
s=d.bh
u=u.b.test(s)||C.b.ab(d.bh,"add ")||v.B(a2,new A.aGP())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.KQ(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b2H(a1,p,a3))if(!(d.fA.length!==0&&J.dt(p.b,new A.aGQ())))if(d.e7.length===0)if(d.e6.length===0)if(!d.eM)if(!v.B(a2,new A.aGR())){if(v.gaF(a2)){v=$.a1K()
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
for(u=d.dC,s=u.length,q=0;q<u.length;u.length===s||(0,B.q)(u),++q)v.push(u[q].aS())
k=a1.aT(v,d.aZ+" "+a3,a4)
j=A.dTu(d.aZ,w)
i=A.d0V(w,p,a3,d.aZ,j)
h=A.d0V(d.dC,k,d.aZ+" "+a3,"",!1)
v=p.b
u=J.am(v)
if(u.ga2(v)){s=p.c
g=s.gaF(s)&&C.c.B(A.df(a3).a,new A.aGS())}else g=!1
if(!j){f=!1
if(!g){s=$.dcQ()
s=s.b.test(a3)}else s=!1
if(!s){s=$.lA()
if(!s.b.test(a3))if(u.ga2(v)){v=p.c
if(!v.ga2(v)){v=C.c.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.awe()
v=!v.b.test(a3)&&!C.c.B(w,new A.aGT(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bh=""
d.aZ=d.aZ+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aU(u),o=s.gH(u);o.k();)v.push(o.gu().aS())
d.cY=v
v=B.c([],a0)
for(u=s.gH(u),s=x.i;u.k();){o=u.gu()
e=B.a1(new B.n(w,new A.aGU(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.q)(v),++q){n=v[q]
if(!C.c.j(w,n))a0.push(n)}return new B.H(v,a0,B.I(x.a))}}if(m){v=p.c
v=v.gaF(v)&&J.dj(p.b)}else v=!0
if(v){d.aZ=w.length===0?a3:""
d.dC=w}else if(d.aZ.length===0||J.dd(p.b)){d.aZ=a3
d.dC=w}else{w=p.c
v=!1
if(w.ga2(w))if(A.cvS(a3)||a3.split(" ").length<4){w=$.cNs()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.aZ=d.aZ+" "+a3}a0=B.c([],a0)
for(w=J.a_(p.a);w.k();)a0.push(w.gu().aS())
d.cY=a0
return p},
KQ(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.aXZ(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.hJ
v=$.dd7()
if(v.b.test(d4))v=2
else{v=$.dcF()
v=v.b.test(d4)?1:0}c9.hJ=v
if(c9.e7.length!==0){u=A.df(d4).a
v=x.s
t=B.c([],v)
for(s=$.ddb().b8(0,d4),s=new B.dE(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aH3(),B.y(u).i("n<1>")).gt(0)
o=t.length===c9.e7.length
if((s===1||o)&&C.c.aO(u,new A.aH4())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.q)(n),++k){j=n[k]
i=d2.aT(l,C.c.dS(c9.e7,0)+" "+j,d5)
l=i.a
C.c.C(m,i.b)}c9.hJ=0
return new B.H(l,m,B.I(x.a))}if(!A.dTr(u))c9.e7=B.c([],v)}h=A.cPR(d2,d4)
if(h.length>1){c9.e7=h
return new B.H(d3,C.j,B.I(x.a))}v=c9.e6
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.e6=o
return new B.H(d3,C.j,B.I(x.a))}c9.e6=""
return d2.aT(d3,o,d5)}v=J.aU(d3)
if(v.B(d3,new A.aH5())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.e6=d4
return new B.H(d3,C.j,B.I(x.a))}g=B.aC(v.aW(d3,new A.aHb()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).p(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.c.aO(A.dG(A.df(t).a),new A.aHc())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aT(d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.H(e.a,e.b,v)}}if(c9.eM){c9.eM=!1
return d2.aT(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aHd())){t=$.dcR()
t=t.b.test(d4)}else t=!1
if(t){c9.eM=!0
return new B.H(d3,C.j,B.I(x.a))}d=B.aC(v.aW(d3,new A.aHe()))
a0=c9.hI
if(a0!=null&&d!=null){t=$.dcS()
if(t.b.test(d4))return new B.H(d3,C.j,B.I(x.a))
c9.hI=null
t=$.dcD()
if(t.b.test(d4)){v=a0.a
i=d2.aT(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dcM().p(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.hI=new B.d(t,d.c)}a2=B.aC(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aHf()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).p(d4).b[0]
t.toString
a3=B.ar(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bo(f+a3)
return new B.H(d3,C.j,B.aI([a2],x.a))}}a4=c9.jx
a5=c9.fp
a6=c9.hv
c9.jx=null
c9.hv=c9.fp=!1
if(v.gaF(d3)){t=$.dd0()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gH(d3);v.k();)t.push(v.gu().e)
i=d2.aT(d3,d4,d5)
c9.jx=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.lA()
if(!s.b.test(d4)){t=$.dcI()
t=!t.b.test(d4)}}if(t){a7=new A.aH2(a4)
t=B.c([],x.R)
for(s=v.gH(d3);s.k();)t.push(s.gu().aS())
s="delete "+d4
i=d2.aT(a7.$1(t),s,d5)
t=i.c
if(t.gaF(t)&&J.dj(i.b))return d2.aT(a7.$1(d3),s,d5)}if(a6){t=$.cVG()
t=t.b.test(d4)}else t=!1
if(t)return new B.H(d3,C.j,B.I(x.a))
if(v.gaF(d3)){t=$.dda()
t=t.b.test(d4)}else t=!1
c9.hv=t
if(a5||v.B(d3,new A.aHg())){t=$.pH()
t=t.b.test(d4)}else t=!1
if(t)return d2.aT(d3,"no, "+d4,d5)
a8=c9.n9
c9.n9=!1
a9=c9.i4
c9.i4=null
if(v.B(d3,new A.aHh())){t=$.dcV()
if(t.b.test(d4)){c9.n9=!0
return new B.H(d3,C.j,B.I(x.a))}if(a8){t=$.dcA()
t=t.b.test(d4)}else t=!1
if(t)return new B.H(d3,C.j,B.I(x.a))
b0=$.dd2().p(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.i4=new B.d(t,v)
return new B.H(d3,C.j,B.I(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.b.j(n,b1.toLowerCase())
b2=a9.b
e=C.b.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aC(v.aW(d3,new A.aHi(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.lA()
t=!t.b.test(d4)}if(t){if(A.Od(b3,b1))return new B.H(d3,C.j,B.I(x.a))
b4=d2.jO(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aS()
b3.c=A.l7(b6==null?b1:b6)
if(b5!=null)b3.fw(b5)
return new B.H(d3,C.j,B.aI([b3],x.a))}}}if(v.gaF(d3)){t=$.a1K()
t=t.b.test(d4)}else t=!1
if(t){c9.bh=d4
return new B.H(d3,C.j,B.I(x.a))}b7=c9.bh
c9.bh=""
t=b7.length!==0
if(t){s=$.cNs()
s=s.b.test(d4)}else s=!1
if(s){c9.bh=b7
return new B.H(d3,C.j,B.I(x.a))}s=$.a1K()
if(s.b.test(b7)){s=$.pH()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aT(C.j,v.gG(d3).c+" "+d4+" "+C.b.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.v(d3,v)
s=i.b
C.c.C(t,s)
return new B.H(t,s,B.I(v))}b8=c9.jv
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.jv=s.b.test(d4)&&v.gaF(d3)
b9=A.df(d4)
if(b8){s=$.pH()
s=s.b.test(d4)}else s=!1
if(s)return d2.aT(d3,"no, "+d4,d5)
if(b8&&!C.c.B(b9.a,new A.aH6())&&d2.eQ(d4)){c9.fp=!0
return d2.aT(d3,"no, "+d4,d5)}c0=$.dcE().p(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aT(d3,t,d5)
v=v[2]
v.toString
c9.bh=v
return i}s=$.cVE()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aT(d3,b7+" "+d4,d5)
c1=B.aC(d3)
for(v=J.a_(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.d8(c2)===B.d8(new B.ae(r,0,!1))}}if(r){r=Date.now()
s.d=new B.ae(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aH7())){t=$.pH()
s=!0
if(!t.b.test(d4)){t=$.ddc()
if(!t.b.test(d4))t=C.c.B(b9.a,new A.aH8())&&C.c.aO(b9.a,new A.aH9())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aT(d3,b7+" "+d4,d5)
if(v.gaF(d3)){q=$.dcP().p(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aT(d3,"no, "+C.b.W(v),d5)}}c5=B.aC(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pH()
if(r.b.test(d4)){s=E.oL(d2.aT(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.H(d3,C.j,B.I(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pH()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oL(d2.aT(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aT(d3,"no, "+d4,d5)}c7=$.ddh().p(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.KQ(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.H(e.a,f.b,v)}c8=A.dTt(d2,d4,d5)
i=d2.aT(d3,d4,d5)
if(c8!=null){c9.bh=". "+c8
return i}if(b8){t=i.c
t=t.gaF(t)&&!C.c.B(b9.a,new A.aHa())}else t=!1
if(t)c9.fp=!0
t=!1
if(v.gaF(d3))if(J.dj(i.b)){s=i.c
if(s.ga2(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.bh="add a tip of"
else{if(J.dj(i.b)){t=i.c
t=t.ga2(t)&&d2.eQ(d4)}else t=!1
if(t)c9.bh=v.ga2(d3)?d4:". "+d4}return i}}
A.rT.prototype={
a_(){return"K."+this.b}}
A.bu.prototype={
gls(){var w,v=this,u=v.a
A:{if(D.ak===u||D.bU===u||D.fn===u){w=v.c
break A}if(D.Z===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dW===u){w="^"
break A}if(D.iP===u){w="%"
break A}if(D.y4===u){w="@"
break A}if(D.dX===u){w="*"
break A}w=null}return w}}
A.pZ.prototype={
gc_(){var w=this.a
return new B.as(w,new A.aEh(),B.y(w).i("as<1,i>")).aa(0," ")},
bR(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.q)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.gls()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a1(d.rP(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.c.du(s,new A.aEf(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.c.b0(r,j,i))
if(h==null)continue
r=B.v(C.c.b0(g.a,0,j),w)
C.c.C(r,h)
C.c.C(r,C.c.dB(g.a,i))
g.a=r
t=j<s.length?s[j]+J.zY(h,0,new A.aEg(),u):l}}}
A.oF.prototype={}
var z=a.updateTypes(["t(bu)","z<bu>(cy,z<bu>)","z<bu>?(cy,z<bu>)","t(q0)","i(bu)","i(ek)","z<bu>(l,z<bu>)","t(z<bu>)","z<bu>?(l,l,z<bu>[l?])","z<bu>(e0,l,z<bu>{start:ae?})","z<bu>?(i,z<bu>[l])","l(bu,bu)","z<bu>?(bu,ae)","oF?()","t(DC)","bu?(cy,z<bu>,i?{own!t})","x(z<bu>,z<bu>)","x(z<bu>)","x(z<bu>,l,l)","f3(bu)","z<bu>?(t(aK))","bu(bu,l)","l(bu)","i?(i)","eh(eh,q0)","x(bu)","l(l,bu)","bu(l)","bF<i,oF>()","oF()","i(i)","t(i)"])
A.cvp.prototype={
$1(d){var w=this.a
return C.e.a8(B.jl(B.T(w),B.X(w),B.ak(w),0,0,0,0,0).dv(B.jl(B.T(d),B.X(d),B.ak(d),0,0,0,0,0)).a,864e8)},
$S:97}
A.cvQ.prototype={
$2(d,e){return B.c([new A.bu(D.dW,new B.as(e,new A.cvR(),B.y(e).i("as<1,i>")).aa(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+6}
A.cvR.prototype={
$1(d){return d.b},
$S:z+4}
A.cvq.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cvr.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cvs.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cvD.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aX(t,null)
w=t==null?D.W5.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.b.ab(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.qX(B.T(u),B.X(u)-w,B.ak(u))),e)}u=u
u.toString
u=C.b.ab(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cvG.prototype={
$2(d,e){var w,v,u=d.b,t=D.kB.h(0,u[2])
t.toString
w=C.e.S(B.d8(this.a)-t,7)
u=u[1]
u.toString
v=B.ar(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cvH.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zx(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.qX(B.T(v),B.X(v)-1,w)),e)}return v},
$S:z+2}
A.cvI.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kB.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.d8(this.b)-w+7,e)},
$S:z+1}
A.cvJ.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cvK.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cvL.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cvM.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kB.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.d8(this.b)-w-7,e)},
$S:z+1}
A.cvt.prototype={
$2(d,e){var w,v=D.kB.h(0,d.b[1])
v.toString
w=C.e.S(v-B.d8(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cvu.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cvv.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cvw.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cvP.prototype={
$1(d){var w=this.a,v=C.c.bA(w.a,C.c.gE(d))
return v<1||!D.eBL.j(0,w.a[v-1].c)},
$S:z+7}
A.cvx.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.qX(B.T(w),B.X(w)-1,B.ak(w))),e)}else w=null
return w},
$S:z+2}
A.cvy.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.hb.h(0,q[2])
p.toString
w=r.a
v=p>B.X(w)?1:0
u=B.T(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.av(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.av(u,p+1,0,0,0,0,0)
break A}q=B.av(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cvz.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aX(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.b.ab(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cvA.prototype={
$2(d,e){var w,v=D.kB.h(0,d.b[1])
v.toString
w=C.e.S(B.d8(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cvN.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cvO(w)
u=g==null
t=A.qX(u?B.T(r.b):g,e,d)
if(u){u=r.b
s=A.qX(B.T(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.qX(B.T(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+8}
A.cvO.prototype={
$1(d){return J.cON(this.a.$1(d))},
$S:97}
A.cvB.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zx(u)
if(w==null)v=null
else{u=D.hb.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aX(v==null?"":v,null))}return v},
$S:z+2}
A.cvC.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zx(u)
if(w==null)v=null
else{u=D.hb.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aX(v==null?"":v,null))}return v},
$S:z+2}
A.cvE.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.ar(v,null)
w=D.hb.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cvF.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zx(u)
if(w==null)return null
u=this.a
v=A.qX(B.T(u),B.X(u),w)
if(v.eP(u))v=A.qX(B.T(u),B.X(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cq5.prototype={
$4$start(d,e,f,g){var w=new B.as(f,new A.cqa(),B.y(f).i("as<1,i>")).aa(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bu(D.iP,w,"",0,null,!1,!1,0,new B.f3(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+9}
A.cqa.prototype={
$1(d){return d.b},
$S:z+4}
A.cqf.prototype={
$1(d){var w=this.a,v=D.kB.h(0,C.b.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fJ(B.cE(C.e.S(v-B.d8(w),7),0,0,0,0,0).a)},
$S:150}
A.cql.prototype={
$2(d,e){var w=this.a,v=A.qX(B.T(w),d,e)
return v.eF(w)?A.qX(B.T(w)+1,d,e):v},
$S:463}
A.cor.prototype={
$2(d,e){return B.c([new A.bu(D.iP,new B.as(e,new A.coe(),B.y(e).i("as<1,i>")).aa(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.coe.prototype={
$1(d){return d.b},
$S:z+4}
A.cpX.prototype={
$3(d,e,f){var w=A.zx(d)
return w==null?null:this.a.$4$start(C.aW,f,e,A.cUl(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+10}
A.cos.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cot.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.coE.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.coP.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cp_.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ar(w,null))},
$S:z+2}
A.cpa.prototype={
$2(d,e){var w=d.b,v=D.hb.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zx(w)
if(w==null)w=1}return this.a.$4$start(C.bP,1,e,this.b.$2(v,w))},
$S:z+1}
A.cpl.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hb.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zx(v)
if(v==null)v=1
return this.a.$4$start(C.bP,1,e,this.b.$2(u,v))},
$S:z+1}
A.cpw.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.aX(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aN,w,e,this.b.$1(u))},
$S:z+1}
A.cpH.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aN,1,e,this.b.$1(w))},
$S:z+1}
A.cqe.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.e5
break
case"w":w=C.aN
break
case"m":w=C.aW
break
default:w=C.bP
break}return w},
$S:1227}
A.cpR.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aX(w,null)
if(w==null){v=D.W5.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cou.prototype={
$2(d,e){this.a.bR(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cod(this.c,e))},
$S:129}
A.cod.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cov.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zx(t)
v=C.c.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bu(D.iP,C.c.gE(e).b,"",0,u,!1,!1,0,new B.f3(v.a,v.b,A.cUl(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cow.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.q)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.c.gE(e)],t)
C.c.cE(s,new A.coc())
return B.c([C.c.gE(s)],t)},
$S:z+1}
A.coc.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+11}
A.cpS.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bu(D.iP,d.b,"",0,null,!1,!1,0,new B.f3(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+12}
A.cox.prototype={
$2(d,e){var w,v=d.b,u=D.hb.h(0,v[1])
u.toString
v=v[2]
w=B.aX(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.X(v)?B.T(v)+1:B.T(v)}return this.b.$2(C.c.gE(e),B.av(w,u+1,0,0,0,0,0))},
$S:z+2}
A.coy.prototype={
$2(d,e){var w=C.c.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.av(B.ar(v,null),12,31,0,0,0,0))},
$S:z+2}
A.coz.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ar(t,null)
t=C.c.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.c.gE(e)
switch(u[2]){case"weeks":u=v.fJ(B.cE(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.av(B.T(v)+w,B.X(v),B.ak(v)-1,0,0,0,0)
break
default:u=B.av(B.T(v),B.X(v)+w,B.ak(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cvT.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.cvU.prototype={
$1(d){return d.c},
$S:z+4}
A.cvV.prototype={
$1(d){return d.b},
$S:z+4}
A.cjo.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dI5(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.q)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.d8O(q,u))return r.b}return null},
$S:z+13}
A.aFm.prototype={
$1(d){return!d.f},
$S:6}
A.aFw.prototype={
$1(d){return A.x5(d)===this.a},
$S:3}
A.aFx.prototype={
$1(d){return A.x5(d)===this.a},
$S:3}
A.aFy.prototype={
$1(d){return d.length>3&&C.b.j(this.a," "+A.x5(d)+" ")},
$S:3}
A.aFp.prototype={
$1(d){return this.a.gDX().h(0,d.a)===A.x5(this.b.c)},
$S:6}
A.aFq.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+14}
A.aFr.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aFs.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aFu.prototype={
$1(d){return J.p(B.a1(d.e.a),"eat")},
$S:z+3}
A.aFv.prototype={
$1(d){return J.p(B.a1(d.e.a),"food")},
$S:z+3}
A.aFt.prototype={
$1(d){return d.a===D.ak&&$.dPl().j(0,d.c)},
$S:z+0}
A.aFn.prototype={
$1(d){return J.p(B.a1(d.e.a),"gifts")},
$S:z+3}
A.aFo.prototype={
$1(d){var w=d.c
return!D.eBx.j(0,w)&&!D.eAt.j(0,w)},
$S:z+3}
A.cvX.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga3P();++w)v.push(w)
return new B.hV(d.a3Q(v),x.X).hh(0)},
$S:0}
A.cvY.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cvZ.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cw_.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cw0.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aFA.prototype={
$2(d,e){return e.length-d.length},
$S:61}
A.aFH.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.awc().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.Lv(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d0Q(d.h(0,3))
u=d.h(0,5)==null?0:A.d0Q(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qg.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.b.bT(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aFI.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aFO.prototype={
$3(d,e,f){var w,v,u=$.awd().h(0,f.toLowerCase())
u.toString
w=A.d0O(e)
this.a.push(new B.d(w,u))
v=$.dcs()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d0P(w,u)
return u},
$S:1229}
A.aFJ.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aFK.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aFL.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cPN(t)
s.toString
if(!E.Lv(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.b.ab(t,"pound")){w=$.dct()
v=C.b.a5(this.a.a,d.gbp())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d0O(w)
v=d.h(0,3)
v=B.aX(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.awc().ac(t)||d.h(0,3)!=null)s=A.d0P(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aFM.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.ar(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aFN.prototype={
$1(d){var w=E.Et(d.b),v=$.rv
if(v.length===0)v=$.ho
return w.a===v},
$S:108}
A.aFE.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aFF.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:108}
A.aFG.prototype={
$1(d){return d.b},
$S:1230}
A.aFB.prototype={
$1(d){return d.a===this.a},
$S:108}
A.aFC.prototype={
$1(d){return d.ch==null},
$S:2}
A.aFD.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.c1O.prototype={
$1(d){var w=this.a
return A.zi(w.a,w.b,d,w.d).iL()},
$S:1231}
A.c1M.prototype={
$1(d){return this.a.fa(C.c.j6(A.df(d).a,new A.c1N()),D.ci)},
$S:75}
A.c1N.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c1P.prototype={
$1(d){return C.h.ar(d/100,2)},
$S:38}
A.c1I.prototype={
$1(d){var w,v=A.df(d)
A.a1q(v,this.a.d,!1)
w=v.a
w=B.a1(new B.n(w,new A.c1J(),B.y(w).i("n<1>")))
return w==null?null:w.w},
$S:251}
A.c1J.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.c1H.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gqV()
u=d.d
t=C.e.a8(v.dv(B.av(B.T(u),B.X(u),B.ak(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aS()
v.db=null
v.oB(s,w.d)
f.push(v)},
$S:1232}
A.c1F.prototype={
$1(d){return d.e},
$S:2}
A.c1K.prototype={
$1(d){return A.dG(A.df(d).a).length!==0},
$S:3}
A.c1L.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.a_(A.zi(w.a,B.c([],x.R),d,w.d).iL().b);w.k();)v.push(w.gu().c)
return v},
$S:230}
A.c1G.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:108}
A.c2A.prototype={
$1(d){return this.a.fa(C.c.j6(A.df(d).a,new A.c2B()),D.ci)},
$S:75}
A.c2B.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c2p.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c2q.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c2u.prototype={
$1(d){return J.bH(d,new A.c2w()).cw(0,0,new A.c2x(),x.S)},
$S:110}
A.c2w.prototype={
$1(d){return d.e},
$S:2}
A.c2x.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.c0u.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c0v.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c2D.prototype={
$1(d){return d.e},
$S:2}
A.c2E.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c2F.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c2G.prototype={
$1(d){return d.e},
$S:2}
A.c2H.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c_l.prototype={
$1(d){return d.e},
$S:2}
A.c_m.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c0E.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c0F.prototype={
$2(d,e){return B.c([C.c.kH(e,new A.c0C())],x.U)},
$S:z+1}
A.c0C.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c0G.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c0I.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.b.W(C.b.O(this.a.gc_(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c0J.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c0K.prototype={
$2(d,e){var w
if(!C.c.gG(e).f){w=d.b[1]
w.toString
w=B.ar(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c0L.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c0x(),B.y(r).i("n<1>")).gt(0)<=1||C.c.gG(e).f||C.c.gG(e).a!==D.Z)return t
r=s.a
if(!B.bi(r,C.c.bA(r,C.c.gG(e))+1,t,B.y(r).c).B(0,new A.c0y())){r=C.c.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.c.gE(e).c==="bus"||C.c.gE(e).c==="flight"){r=s.a
r=B.bi(r,C.c.bA(r,C.c.gG(e))+1,t,B.y(r).c).a58(0,new A.c0z())
w=B.v(r,r.$ti.i("u.E"))
if(C.c.B(w,new A.c0A())||A.dG(w).length!==0)return t
v=C.c.bA(s.a,C.c.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.Z||s===D.bU||u.c==="and"}else s=!1
if(s)return t}s=new B.as(e,new A.c0B(),B.y(e).i("as<1,i>")).aa(0," ")
if(A.Lo(C.c.gE(e).c)!=null||C.c.gE(e).c==="iphone"||C.c.gE(e).c==="ps"||C.c.gE(e).c==="galaxy"||C.c.gE(e).c==="ipad")r=C.c.gE(e).c==="ps"?"playstation":C.c.gE(e).c
else r="number_name"
return B.c([A.oE(s,r)],x.U)},
$S:z+2}
A.c0x.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c0y.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c0z.prototype={
$1(d){return d.a!==D.Z},
$S:z+0}
A.c0A.prototype={
$1(d){return d.a===D.bU||d.c==="and"},
$S:z+0}
A.c0B.prototype={
$1(d){return d.b},
$S:z+4}
A.c1b.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.iT().j(0,t)||!this.b.j(0,t))return null
if(!(J.dt(this.a.b,new A.c19(t))||A.Lo(t)!=null))return null
t=this.c
w=C.b.W(C.b.a5(t.gc_(),d.gbp()))
v=C.b.W(C.b.O(t.gc_(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.akH)
return t},
$S:z+2}
A.c19.prototype={
$1(d){return d.e&&A.L8(d).j(0,this.a)},
$S:2}
A.c1A.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.ar(p,q)
v=C.c.kH(e,new A.c1y())
if(w<2||w>30)return q
p=B.y(e).i("n<1>")
p=B.v(new B.n(e,new A.c1z(),p),p.i("u.E"))
p=B.c([new A.bu(D.Z,v.b,"",this.a.fa(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.q)(e),++t){s=e[t]
if(s.a===D.ak){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c1y.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c1z.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c1B.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.c1C.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.ar(t,u)
v=C.c.kH(e,new A.c1x())
return B.c([new A.bu(D.Z,v.b,"",this.a.fa(v,D.ci)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c1x.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c1D.prototype={
$1(d){var w,v
if(d.a===D.ak){w=d.c
v=$.iT().j(0,w)
w=!v&&C.b.bM(w,"s")}else w=!1
return w},
$S:z+0}
A.c1E.prototype={
$1(d){return J.p(B.a1(d.e.a),"eat")},
$S:z+3}
A.c0X.prototype={
$1(d){return d.e},
$S:2}
A.c0Y.prototype={
$2(d,e){var w=null,v=d.b,u=B.bi(e,e.length-v[1].split(" ").length,w,B.y(e).c),t=new B.as(u,new A.c0Q(),u.$ti.i("as<aN.E,i>")).aa(0," ")
if($.iT().j(0,v[1])||C.c.B(e,new A.c0R()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bu(D.dX,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c0Q.prototype={
$1(d){return d.b},
$S:z+4}
A.c0R.prototype={
$1(d){return d.a!==D.ak},
$S:z+0}
A.c0Z.prototype={
$2(d,e){return B.c([D.akE],x.U)},
$S:z+1}
A.c15.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.b.F(C.b.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.as(e,new A.c17(),B.y(e).i("as<1,i>")).aa(0," ")
s=t.length
if(s!==0){v=C.b.ng(w.toLowerCase(),t)
if(v>=0)t=C.b.O(w,v,v+s)}return new A.bu(D.dX,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c17.prototype={
$1(d){return d.b},
$S:z+4}
A.c0T.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.b.ov(C.b.O(e,0,t.index)),r=C.b.a5(e,d.gbp()),q=B.b("\\d",!0,!1),p=q.b.test(s)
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
$S:466}
A.c0V.prototype={
$2(d,e){var w=this.a
return w.bR(d,new A.c0W(w,e,this.b,this.c))},
$S:1234}
A.c0W.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc_(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.b.W(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbp()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.b.ov(q)
p.toString
if(C.b.bM(q,C.b.W(p)))if(A.Lo(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.b.O(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.b.a5(r,d.gbp())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bu(D.dX,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.c.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c1_.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c10.prototype={
$2(d,e){return B.c([new A.bu(D.dX,C.c.gE(e).b,C.c.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c11.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c0m.prototype={
$2(d,e){return C.c.b0(e,0,e.length-1)},
$S:z+1}
A.c0n.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.y(e).c
v=B.bi(e,0,B.d6(t,"count",x.S),w)
v=B.c([new A.bu(D.fn,new B.as(v,new A.c0l(),v.$ti.i("as<aN.E,i>")).aa(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.c.C(v,B.bi(e,t,u,w))
return v},
$S:z+2}
A.c0l.prototype={
$1(d){return d.b},
$S:z+4}
A.c0o.prototype={
$2(d,e){return B.c([new A.bu(D.fn,new B.as(e,new A.c0k(),B.y(e).i("as<1,i>")).aa(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c0k.prototype={
$1(d){return d.b},
$S:z+4}
A.c0p.prototype={
$2(d,e){return B.c([new A.bu(D.fn,"",C.c.B(e,new A.c0j())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c0j.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c_D.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c_E.prototype={
$1(d){var w=d.a
return w===D.ak||w===D.fn},
$S:z+0}
A.c_F.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c_Q.prototype={
$1(d){return d.gls()},
$S:z+4}
A.c_R.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dX)if(w!==D.bU)w=w===D.ak&&$.iT().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c_S.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c_T.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c_V.prototype={
$1(d){var w=d.a
if(w!==D.dW)w=w===D.y4&&!C.c.B(this.a,new A.c_C())
else w=!0
return w},
$S:z+0}
A.c_C.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c_U.prototype={
$1(d){return d.a===D.bU},
$S:z+0}
A.c_W.prototype={
$1(d){return!d.e},
$S:2}
A.c1m.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c1n.prototype={
$1(d){var w=$.cOa()
return!w.b.test(d.c)},
$S:z+0}
A.c1o.prototype={
$1(d){return d.z!=null||d.a===D.dX},
$S:z+0}
A.c1p.prototype={
$1(d){var w
if(d.a!==D.bU){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c_p.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:z+0}
A.c_q.prototype={
$1(d){return d.a===D.dX},
$S:z+0}
A.c_r.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dW)if(w!==D.bU)w=w===D.ak&&$.iT().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c_t.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.c_u.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c0w.prototype={
$1(d){return d==="and"||d==="&"?d:A.l7(d)},
$S:24}
A.c21.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.c22.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c23.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c1R.prototype={
$1(d){return C.c.B(this.a,new A.c1S(d))},
$S:17}
A.c1S.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c1T.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c2_(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.c.B(d,new A.c1U())||C.c.B(e,new A.c1V())?2.5:4)
else w=0
v=A.dG(d)
u=A.dG(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a28()
s=C.c.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.c.B(v,new A.c1W())
s=C.c.B(u,new A.c1X())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a28()
s=C.c.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.c.aW(t[q],new A.c1Y()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bU){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.c.b0(p,0,o))>0&&k.$1(C.c.dB(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aC(new B.n(d,new A.c1Z(),B.y(d).i("n<1>")))
if(l!=null){t=$.cOg()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c2_.prototype={
$1(d){var w=A.uy(d).length
return w+(J.dt(d,new A.c20())?1:0)},
$S:z+17}
A.c20.prototype={
$1(d){return d.z!=null||d.a===D.dX},
$S:z+0}
A.c1U.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.c1V.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.c1W.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c1X.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c1Y.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c1Z.prototype={
$1(d){return d.a!==D.bU},
$S:z+0}
A.c1Q.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bU){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dX)w=(q==null?null:q.a)!==D.bU
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bU||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a28()
u=C.c.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a28()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.ak){w=B.b("^(?:a|an|the|my|some)$",!0,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a28()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dW&&q.a!==D.bU)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cOg()
w=C.c.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cOg()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c_B.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:176}
A.c04.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c05.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.c06.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c0b.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c0c.prototype={
$1(d){return d.e},
$S:467}
A.c0d.prototype={
$1(d){return d.a===D.dX},
$S:z+0}
A.c0e.prototype={
$1(d){var w,v
if(!d.f){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.b.W(v)
w=v}else w=!1
return w},
$S:6}
A.c0f.prototype={
$1(d){return d.y},
$S:z+0}
A.c27.prototype={
$1(d){return d.a!==D.bU},
$S:z+0}
A.c28.prototype={
$1(d){return d.b},
$S:z+4}
A.c1k.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c2k.prototype={
$1(d){return C.b.b8("@",C.b.O(this.a,0,d)).gt(0)},
$S:27}
A.c2l.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).p(this.a)
return w==null?null:this.b[this.c.$1(w.gbp()-1)].a},
$S:74}
A.c2n.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).p(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.l7(w)}return w},
$S:74}
A.c29.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.c2a.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c2b.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c2c.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c2d.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bCS.prototype={
$1(d){return d.e},
$S:2}
A.bCf.prototype={
$2(d,e){return C.e.bL(Math.abs(d.a),Math.abs(e.a))},
$S:148}
A.bCg.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a8(w,100)===v},
$S:2}
A.bCh.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bCi.prototype={
$2(d,e){return C.e.bL(e.length,d.length)},
$S:61}
A.bCj.prototype={
$1(d){return d.a===this.a.b&&!d.f},
$S:6}
A.bCk.prototype={
$2(d,e){return C.e.bL(d.a,e.a)},
$S:1236}
A.bCw.prototype={
$1(d){return d.Q},
$S:z+0}
A.bCx.prototype={
$1(d){return d.dy},
$S:2}
A.bCy.prototype={
$1(d){return d.db!=null},
$S:2}
A.bCJ.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bCK.prototype={
$1(d){return d.b},
$S:z+4}
A.bCL.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bCM.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bCN.prototype={
$1(d){return d!==this.a},
$S:2}
A.bCO.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:2}
A.bCP.prototype={
$1(d){return!C.c.j(this.a.a,d)},
$S:2}
A.bCQ.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bCz.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bCe.prototype={
$1(d){var w=$.cOa()
return!w.b.test(d.c)},
$S:z+0}
A.bBT.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bBU.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.bBV.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bC4.prototype={
$1(d){return d.a===D.iP},
$S:z+0}
A.bC5.prototype={
$1(d){return d.a===D.iP},
$S:z+0}
A.bC6.prototype={
$1(d){return d.a===D.dX},
$S:z+0}
A.bC7.prototype={
$1(d){return d.at},
$S:2}
A.bC8.prototype={
$1(d){return d.c},
$S:z+4}
A.bC9.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bCa.prototype={
$1(d){return A.l7(d.c)},
$S:z+4}
A.bCs.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bCt.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bEE.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oE(w,w))}return v},
$S:z+1}
A.bEF.prototype={
$1(d){return!d.e&&A.L8(d).j(0,this.a.b[1])},
$S:2}
A.bEG.prototype={
$1(d){return d.e},
$S:2}
A.bER.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bEZ.prototype={
$1(d){return d.dy},
$S:2}
A.bF6.prototype={
$1(d){var w=this.a.rC(d)
return w==null?null:B.aC(w.a)},
$S:144}
A.bF8.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.b.W(d)
return w.b.test(v)},
$S:3}
A.bF5.prototype={
$2(d,e){this.a.oO(d)
J.r7(d,e)
this.b.r.C(0,d)
return!0},
$S:1237}
A.bF_.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bF0.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bF7.prototype={
$1(d){return this.a.fa(this.b,this.c.mb(d))},
$S:1238}
A.bF1.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bF2.prototype={
$1(d){var w=this
if(w.a)d.fr=w.b-w.c
d.bo(w.b)},
$S:9}
A.bF3.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bF4.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bEH.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bEI.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bEJ.prototype={
$1(d){return d.bo(Math.abs(d.a)+this.a)},
$S:9}
A.bEK.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bEL.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bo(Math.abs(w)*v)},
$S:9}
A.bEM.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a.fa(this.b,D.ci))},
$S:9}
A.bEN.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a7(w*this.a/100),u=this.b
if(u&&C.b.j(this.c,"tip"))d.fr=v
d.bo(w+(u?v:-v))},
$S:9}
A.bEO.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bEP.prototype={
$1(d){return d.bo(Math.abs(d.a)*this.a)},
$S:9}
A.bEQ.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bES.prototype={
$1(d){var w=this.a
d.fr=w-Math.abs(d.a)
d.bo(w)},
$S:9}
A.bET.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bEU.prototype={
$1(d){return Math.abs(d.a)===this.a.fa(this.b[0],this.c.mb(d))},
$S:2}
A.bEV.prototype={
$1(d){return d.bo(this.a.fa(this.b[1],this.c.mb(d)))},
$S:9}
A.bEW.prototype={
$1(d){return C.e.a8(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bEX.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bo(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bEY.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bo(this.a.fa(w,this.c.mb(d)))},
$S:9}
A.bFA.prototype={
$1(d){var w,v=C.c.hM(this.a,d)
if(v<0||v>3)return null
w=D.O9[v]
return B.c([D.uK,A.oE(w,w),D.Ff],x.U)},
$S:z+20}
A.bFs.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.df(u)
u=this.a
A.a1q(w,u.d,!1)
t=w.a
t=B.a1(new B.n(t,new A.bFq(),B.y(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bFr(u,v))},
$S:z+2}
A.bFq.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.bFr.prototype={
$1(d){var w=this.a.gqV(),v=d.d
return C.e.a8(w.dv(B.av(B.T(v),B.X(v),B.ak(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bFt.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qL(v)
return w==null?null:this.b.$1(new A.bFp(w))},
$S:z+2}
A.bFp.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bFu.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bFv.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bFw.prototype={
$2(d,e){return this.a.length===2?D.daS:D.cGh},
$S:z+1}
A.bFx.prototype={
$2(d,e){return B.c([e[0],e[1],D.Fe],x.U)},
$S:z+1}
A.bFy.prototype={
$2(d,e){var w=this.a,v=C.c.hM(w,new A.bFo(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.O9[u]
return B.c([D.uK,A.oE(w,w),D.Ff],x.U)},
$S:z+2}
A.bFo.prototype={
$1(d){return A.L8(d).j(0,this.a.b[2])},
$S:2}
A.bFz.prototype={
$2(d,e){var w=C.c.hM(e,new A.bFn()),v=B.c([C.c.gE(e)],x.U)
C.c.C(v,C.c.dB(e,w))
v.push(D.Fg)
C.c.C(v,C.c.b0(e,2,w))
return v},
$S:z+1}
A.bFn.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bED.prototype={
$1(d){var w,v=d==null?null:this.a.rC(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.c.gT(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.c.gT(v.a):null},
$S:1239}
A.bEm.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEn.prototype={
$1(d){return d.bo(C.h.eH(Math.abs(d.a)/100)*100)},
$S:9}
A.bEo.prototype={
$1(d){return d.e=!1},
$S:9}
A.bEv.prototype={
$1(d){return d.bo(d===this.a?this.b:this.c)},
$S:9}
A.bEw.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fa(this.b[0],this.c.mb(d))
else w=!1
return w},
$S:2}
A.bEx.prototype={
$1(d){return d.bo(this.a.fa(this.b[1],this.c.mb(d)))},
$S:9}
A.bEy.prototype={
$1(d){return d.bo(this.a.fa(this.b,this.c.mb(d)))},
$S:9}
A.bEz.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bEA.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bEB.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bEC.prototype={
$1(d){return d.bo(Math.abs(d.a)*this.a)},
$S:9}
A.bEp.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bEq.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bo(Math.abs(w)+v)},
$S:9}
A.bEr.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/this.a))},
$S:9}
A.bEs.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/this.a))},
$S:9}
A.bEt.prototype={
$1(d){var w=this.a
d.fr=w-this.b
d.bo(w)},
$S:9}
A.bEu.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.fr=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bo(Math.abs(u)+w)},
$S:9}
A.bF9.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bFa.prototype={
$1(d){d.fw(this.a.a)
d.y=null
return d},
$S:9}
A.bFb.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bFf.prototype={
$1(d){return d.a===D.dW},
$S:z+0}
A.bFg.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFh.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bFi.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFj.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFk.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFl.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bFm.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bFc.prototype={
$2(d,e){return d+e.a},
$S:33}
A.bFd.prototype={
$1(d){var w
if(d!==C.c.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.l7(w)}},
$S:9}
A.bFe.prototype={
$1(d){return d.bo(d===this.a?this.b:this.c)},
$S:9}
A.bFS.prototype={
$2(d,e){return new A.bu(D.Z,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bFT.prototype={
$1(d){var w=this.b.a,v=B.y(w).i("n<1>")
w=B.v(new B.n(w,new A.bFU(),v),v.i("u.E"))
return this.a.fa(d,w)},
$S:z+22}
A.bFU.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.bFG.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bFH.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bFI.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1&&!C.c.gG(e).f?B.c([this.a.$2(C.c.gE(e),this.b.$1(C.c.gE(e))*w)],x.U):null},
$S:z+2}
A.bFK.prototype={
$2(d,e){var w,v=this.a.$1(C.c.gE(e)),u=d.b,t=u[3]
t.toString
w=B.ar(t,null)
t=C.c.gE(e)
return B.c([this.b.$2(t,C.h.a7(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bFL.prototype={
$2(d,e){var w=B.y(e).i("n<1>"),v=B.v(new B.n(e,new A.bFF(),w),w.i("u.E")),u=this.a.$1(C.c.gE(v))-this.b.fa(C.c.gG(v),D.ci)
return u>0?B.c([this.c.$2(C.c.gE(v),u)],x.U):null},
$S:z+2}
A.bFF.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFM.prototype={
$2(d,e){var w,v=B.y(e).i("n<1>"),u=B.v(new B.n(e,new A.bFE(),v),v.i("u.E"))
v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1?B.c([this.a.$2(C.c.gE(u),this.b.$1(C.c.gE(u))*w)],x.U):null},
$S:z+2}
A.bFE.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFN.prototype={
$2(d,e){var w=C.c.kH(e,new A.bFD()),v=C.c.gE(e),u=this.b.fa(C.c.gE(e),D.ci),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.ar(t,null))],x.U)
if(w===C.c.gE(e))t.push(w)
return t},
$S:z+1}
A.bFD.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFO.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.ar(p,null)
p=!0
if(w>=2)if(!C.c.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.c.kH(e,new A.bFC())
if(u!==C.c.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.c.b0(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.q)(p),++t){s=p[t]
if(s.a===D.ak){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bFC.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFP.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFQ.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.c.kH(e,new A.bFB())
return B.c([],x.U)},
$S:z+2}
A.bFB.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bFR.prototype={
$2(d,e){var w=this,v=w.a.$1(C.c.gE(e))-w.b.fa(w.c,D.ci)
return v>0?B.c([w.d.$2(C.c.gE(e),v)],x.U):null},
$S:z+2}
A.bFJ.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aGy.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aGz.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aGF.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aGs.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aGt(B.I(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.q)(w),++u){t=w[u]
s=C.b.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.b.bM(s," account"))j.$2(C.b.O(s,0,s.length-8),t)
r=C.c.gE(s.split(" "))
if(B.ep(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.ep(s," ",0)&&s.length>6)j.$2(C.b.O(s,0,3)+" "+C.b.a5(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cyg[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.q)(w),++m){t=w[m]
l=C.b.c6(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.c.B(l,new A.aGq(q))){for(o=J.a_(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.c.cE(k,new A.aGr())
return k},
$S:468}
A.aGt.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:275}
A.aGq.prototype={
$1(d){return J.dt(this.a.a,new A.aGp(d))},
$S:3}
A.aGp.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.b.ab(w,d)},
$S:3}
A.aGr.prototype={
$2(d,e){return C.e.bL(e.a.length,d.a.length)},
$S:469}
A.aGA.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aGB.prototype={
$1(d){return d.d},
$S:12}
A.aGu.prototype={
$1(d){return d.a==="cash"},
$S:470}
A.aGG.prototype={
$1(d){return d.a==="savings"},
$S:470}
A.aGH.prototype={
$1(d){return!d.d},
$S:12}
A.aGD.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aGE.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.Lo(u.b)!=null&&!D.eBE.j(0,u.b),s=this.b,r=C.b.ov(C.b.O(s.gc_(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.b.a5(s.gc_(),d.gbp())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bu(D.y4,new B.as(e,new A.aGC(),B.y(e).i("as<1,i>")).aa(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aGC.prototype={
$1(d){return d.b},
$S:z+4}
A.aGv.prototype={
$1(d){return d.a===D.ak},
$S:z+0}
A.aGw.prototype={
$1(d){return d.c},
$S:z+4}
A.aGx.prototype={
$1(d){return!d.f&&A.x5(d.b)===A.x5(this.a.c)},
$S:6}
A.aGn.prototype={
$1(d){var w=$.dcw()
return!w.b.test(d.c)},
$S:z+0}
A.aGo.prototype={
$1(d){return d.b},
$S:z+4}
A.bRA.prototype={
$1(d){return d.length!==0},
$S:3}
A.bUH.prototype={
$1(d){return!C.b.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bUp.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bVB.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.b.W(B.D(d,w," "))},
$S:24}
A.bVA.prototype={
$1(d){return this.a.$1(C.b.F(A.DM(d),$.cYn(),""))},
$S:24}
A.bVz.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bC(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ar(w,2)
else{v=v[0]
v.toString}return v},
$S:1243}
A.bUI.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bUJ.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bUK.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bUL.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bUM.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bUN.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bUY.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bV8.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bVj.prototype={
$1(d){var w=$.cYb(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bVu.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bVv.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bVw.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bVx.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bVy.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bUO.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bUP.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bUQ.prototype={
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
A.bUR.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bUS.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bUT.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bC(u)
w=v[2]
w.toString
if(u>A.iA(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bUU.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u<A.bC(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bUV.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u<A.bC(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bUW.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bUX.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bUZ.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bV_.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dG(A.df(v).a).length!==0){v=w[2]
v.toString
v=A.dG(A.df(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bV0.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bV1.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bV2.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bV3.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bV4.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bV5.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bV6.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bV7.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bV9.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bVa.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u>A.bC(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bVb.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bVc.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bVd.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bVe.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bVf.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bVg.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bVh.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bVi.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bVk.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bVl.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bVm.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bVn.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ar(A.bC(w)/2,2)},
$S:0}
A.bVo.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bVp.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bVq.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bVr.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bVs.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bVt.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ar(A.bC(w)/2,2)},
$S:0}
A.bUG.prototype={
$2(d,e){return d+" "+C.h.ar(e,2)},
$S:1244}
A.bUF.prototype={
$1(d){var w=this.a
return w.gRN().j(0,d)?w.iW(d):null},
$S:74}
A.bUq.prototype={
$1(d){return C.b.W(d).length!==0},
$S:3}
A.bUE.prototype={
$2(d,e){var w
d.db=null
d.db=d.aS()
d.bo(e)
w=this.a
w.bk=w.aZ=w.bh=""
return new B.H(this.b,C.j,B.aI([d],x.a))},
$S:1245}
A.bUr.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bUs.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bUu.prototype={
$1(d){return!d.e},
$S:2}
A.bUv.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bUw.prototype={
$1(d){return d.b===C.c.gE(this.a)+d.a},
$S:459}
A.bUx.prototype={
$1(d){return d.b.test(this.a)},
$S:78}
A.bUC.prototype={
$1(d){var w=this.a
return B.aC(new B.n(w,new A.bUD(C.b.W(d).toLowerCase()),B.y(w).i("n<1>")))},
$S:144}
A.bUD.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.c.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bUy.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bUz.prototype={
$1(d){return d.y!=null},
$S:2}
A.bUA.prototype={
$1(d){return d.y},
$S:1246}
A.bUB.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bUt.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bWg.prototype={
$1(d){return d.b.test(this.a)},
$S:78}
A.bWp.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.bWq.prototype={
$1(d){return d.a},
$S:1247}
A.bWr.prototype={
$2(d,e){return e},
$S:22}
A.bVG.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bW1.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.d9(B.D(d,w,""))
return w==null?0:w},
$S:71}
A.bVJ.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bVK.prototype={
$1(d){return d<J.aE(this.a)},
$S:17}
A.bVL.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bVU.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bVH.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.a_(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1248}
A.bVI.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.q)(d),++v){u=d[v]
u.db=null
u.db=u.aS()
e.$1(u)}w=this.a
w.bk=w.aZ=w.bh=""
return new B.H(this.b,C.j,B.bv(d,x.a))},
$S:1249}
A.bVV.prototype={
$1(d){return d.d=this.a},
$S:9}
A.bVW.prototype={
$1(d){return d.e},
$S:2}
A.bVX.prototype={
$1(d){return d.fw(this.a)},
$S:9}
A.bVY.prototype={
$1(d){return d.e=!1},
$S:9}
A.bVZ.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/2))},
$S:9}
A.bW_.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bW2.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.c.fW(w)
return C.c.hh(w)},
$S:38}
A.bW0.prototype={
$1(d){var w=this.a
return d.bo((C.e.S(w,10)*10+C.e.a8(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.bVM.prototype={
$1(d){return d.bo(C.h.a7(Math.abs(d.a)/2))},
$S:9}
A.bVN.prototype={
$1(d){return d.fw(this.a)},
$S:9}
A.bVO.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.l7(w)},
$S:9}
A.bVP.prototype={
$1(d){return d.e=!1},
$S:9}
A.bVQ.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.bVR.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.DN(d,w)===Math.abs(d.a)}return w},
$S:2}
A.bVS.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bVT.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bWu.prototype={
$1(d){return C.c.B(this.a,new A.bWv(d))},
$S:3}
A.bWv.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.bWs.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bWt.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bWl.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.bWm.prototype={
$1(d){return d.e},
$S:2}
A.bWn.prototype={
$1(d){return d.a===0},
$S:z+3}
A.bWo.prototype={
$1(d){return d.e},
$S:2}
A.bW3.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bl(this.a,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bX(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aY())
r=s.a
q=s.b
p.push(A.AK(q,t.mq[r])?q:t.mq[r])}return p},
$S:205}
A.bW4.prototype={
$1(d){return A.Od(d,this.a)},
$S:2}
A.bW5.prototype={
$1(d){return d.e},
$S:2}
A.bW6.prototype={
$1(d){return A.Od(d,this.a)},
$S:2}
A.bWh.prototype={
$1(d){return d.length>2},
$S:3}
A.bWi.prototype={
$1(d){var w=this.a
return C.c.B(C.b.c6(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gbb(w))},
$S:2}
A.bWj.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.bWk.prototype={
$1(d){return d.e},
$S:2}
A.bWe.prototype={
$1(d){return C.b.W(C.b.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:24}
A.bWf.prototype={
$1(d){return d.length!==0},
$S:3}
A.bWd.prototype={
$1(d){return C.c.B(this.a,new A.bWc(d))},
$S:3}
A.bWc.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.bW8.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.av(B.T(v),B.X(v),B.ak(v),0,0,0,0)}d.bo(C.h.a7(e/f))
v=B.av(B.T(u),B.X(u)+f,B.ak(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f3(C.aW,1,u,v,w===!0)},
$S:1250}
A.bW7.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bWb.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aS()
v.bo(Math.abs(v.a)*d)
w=this.b
w.bk=w.aZ=w.bh=""
return new B.H(this.c,C.j,B.aI([v],x.a))},
$S:438}
A.bW9.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bWa.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.c4l.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c4m.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.b.W(u))
return" "},
$S:0}
A.c3o.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3p.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3q.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c3B.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3M.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c3X.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c47.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.b.bM(v,"off")){v=B.b("\\d",!1,!1)
w=C.b.O(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c4g.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c4h.prototype={
$1(d){var w=this.a,v=w.y,u=D.kw.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c4i.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c4j.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3r.prototype={
$1(d){},
$S:10}
A.c3s.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3t.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3u.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3v.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bC(C.b.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3w.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3x.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3y.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3z.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3A.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3C.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3D.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kw.h(0,u[1])
u.toString
u=1/u}else{u=D.kw.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c3E.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c3F.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c3G.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3H.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iA(C.b.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c3I.prototype={
$1(d){},
$S:10}
A.c3J.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3K.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3L.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3N.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iA(C.b.W(q))}if(r[2]==="each"){q=r[3]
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
A.c3O.prototype={
$1(d){},
$S:10}
A.c3P.prototype={
$1(d){},
$S:10}
A.c3Q.prototype={
$1(d){},
$S:10}
A.c3R.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3S.prototype={
$1(d){},
$S:10}
A.c3T.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3U.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3V.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3W.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c3Y.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bC(C.b.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c3Z.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4_.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kw.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c40.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iA(C.b.W(v))+1
w.Q=!0},
$S:10}
A.c41.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c42.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.b.c6(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c3n(),B.y(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c3n.prototype={
$1(d){return!D.eyZ.j(0,d)},
$S:3}
A.c43.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c44.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iA(C.b.W(w))},
$S:10}
A.c45.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c46.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iA(C.b.W(w))}},
$S:10}
A.c48.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iA(C.b.W(w))}},
$S:10}
A.c49.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iA(C.b.W(v))+1}return w.z=v},
$S:10}
A.c4a.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c4b.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iA(C.b.W(v))+1}return w.z=v},
$S:10}
A.c4c.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c4d.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c4e.prototype={
$1(d){},
$S:10}
A.c4f.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c4k.prototype={
$1(d){return A.jf(this.a,C.h.ar(d,d===C.h.jB(d)?0:2))},
$S:4}
A.aGK.prototype={
$1(d){var w=d.a
if(w!==D.bU)w=w===D.ak&&$.iT().j(0,d.c)&&w!==D.Z
else w=!0
return w},
$S:z+0}
A.aGV.prototype={
$1(d){return d.b},
$S:z+4}
A.aGW.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGX.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aHH.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHI.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aHJ.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aHj.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.aHk.prototype={
$1(d){return d===C.c.gG(this.a)&&!d.e},
$S:2}
A.aHm.prototype={
$1(d){return d.b.test(this.a)},
$S:78}
A.aHn.prototype={
$1(d){return J.dt(this.a.a,new A.aHl(d))},
$S:2}
A.aHl.prototype={
$1(d){return A.AK(this.a,d)},
$S:2}
A.aHo.prototype={
$1(d){var w=this.a
return C.c.B(B.c(d.c.toLowerCase().split(" "),x.s),w.gbb(w))},
$S:2}
A.aGY.prototype={
$1(d){return A.AK(d,this.a)},
$S:2}
A.aGZ.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:78}
A.aH_.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.df(t).a
if(w.length!==1||C.c.gT(w).a!==D.Z){u=u[0]
u.toString
return u}v=C.c.gT(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ar(v.d/100,2):v.e)},
$S:0}
A.aH0.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aH1.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aHq.prototype={
$1(d){return d>=this.a||!J.ck(this.b,d).e},
$S:17}
A.aHD.prototype={
$1(d){var w=this.a
w.bk=w.aZ=""
return new B.H(this.b,C.j,d)},
$S:1252}
A.aHr.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHs.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aHE.prototype={
$1(d){var w=A.df(d).a,v=B.y(w)
return B.a1(new B.ee(new B.n(w,new A.aHF(),v.i("n<1>")),new A.aHG(),v.i("ee<1,x>")))},
$S:248}
A.aHF.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aHG.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aHv.prototype={
$1(d){return J.ck(this.a,d)},
$S:1253}
A.aHw.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aHx.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aHy.prototype={
$2(d,e){return d-Math.abs(J.ck(this.a,e).a)},
$S:22}
A.aHz.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aHp.prototype={
$1(d){return Math.abs(J.ck(this.a.a,d).a)},
$S:27}
A.aHA.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aHB.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHC.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:22}
A.aHt.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:22}
A.aHu.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:22}
A.aGL.prototype={
$1(d){return A.AK(d.b,this.a.d5[d.a])},
$S:28}
A.aGM.prototype={
$1(d){return A.AK(d,this.a)},
$S:2}
A.aGN.prototype={
$1(d){return A.AK(d.b,this.a.cY[d.a])},
$S:28}
A.aGO.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aGP.prototype={
$1(d){return d.dy},
$S:2}
A.aGQ.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aGR.prototype={
$1(d){return d.dy},
$S:2}
A.aGS.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aGT.prototype={
$1(d){return A.Od(d,this.a)},
$S:2}
A.aGU.prototype={
$1(d){return A.AK(d,this.a)},
$S:2}
A.aGJ.prototype={
$1(d){var w
if(d.a===D.ak){w=$.iT().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aH3.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aH4.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.Z)if(w!==D.bU)w=w===D.ak&&$.iT().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aH5.prototype={
$1(d){return d.e},
$S:2}
A.aHb.prototype={
$1(d){return d.e},
$S:2}
A.aHc.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aHd.prototype={
$1(d){return d.e},
$S:2}
A.aHe.prototype={
$1(d){return d.e},
$S:2}
A.aHf.prototype={
$1(d){return d.dy},
$S:2}
A.aH2.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bl(d,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bX(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aY())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:113}
A.aHg.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aHh.prototype={
$1(d){return d.e},
$S:2}
A.aHi.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.Od(d,w.a)||A.Od(d,w.b)}else w=!1
return w},
$S:2}
A.aH6.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aH7.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aH8.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aH9.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.Z)if(w!==D.bU)w=w===D.ak&&$.iT().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aHa.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.cw1.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.aEh.prototype={
$1(d){return d.gls()},
$S:z+4}
A.aEf.prototype={
$1(d){return d>=this.a.b.index},
$S:17}
A.aEg.prototype={
$2(d,e){return d+e.gls().length+1},
$S:z+26}
A.csa.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.z8.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fv.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fv.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:472}
A.cs9.prototype={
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
$S:472}
A.cw5.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.D(v,d,e)},
$S:186}
A.cw6.prototype={
$1(d){return D.fv.ac(d)||D.z8.ac(d)||d==="hundred"},
$S:3}
A.cto.prototype={
$1(d){return new A.bu(D.Z,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.ct9.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:38}
A.cti.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.Z}else w=!1
return w},
$S:17}
A.ct8.prototype={
$1(d){return d.a===D.Z},
$S:z+0}
A.cw3.prototype={
$0(){var w=B.E(x.N,x.e),v=new A.cw4(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cw4.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.b.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.q)(w),++s){r=w[s]
q=C.b.bA(r,":")
p=C.b.O(r,0,q).split("=")
o=B.c([],t)
for(n=C.b.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oF(o,B.cB(C.b.W(p[1])),e)
for(o=C.b.a5(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.b.W(o[l])
if(m.length!==0)u.cH(m,new A.cw2(j))}}},
$S:411}
A.cw2.prototype={
$0(){return this.a},
$S:z+29}
A.cvW.prototype={
$2(d,e){return C.b.b8(" ",e).gt(0)+1>d?C.b.b8(" ",e).gt(0)+1:d},
$S:169};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"da4","dTb",30)
w(A,"e9c","e6B",5)
v(A.FZ.prototype,"gGK","cR",23)
w(A,"e9e","e0a",5)
w(A,"e9d","e08",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iX,[A.cvp,A.cvR,A.cvw,A.cvP,A.cvN,A.cvO,A.cq5,A.cqa,A.cqf,A.coe,A.cpX,A.cqe,A.cvT,A.cvU,A.cvV,A.aFm,A.aFw,A.aFx,A.aFy,A.aFp,A.aFq,A.aFr,A.aFs,A.aFu,A.aFv,A.aFt,A.aFn,A.aFo,A.cvX,A.cvY,A.cvZ,A.cw_,A.cw0,A.aFH,A.aFI,A.aFO,A.aFJ,A.aFK,A.aFL,A.aFM,A.aFN,A.aFE,A.aFF,A.aFG,A.aFB,A.aFC,A.c1O,A.c1M,A.c1N,A.c1P,A.c1I,A.c1J,A.c1H,A.c1F,A.c1K,A.c1L,A.c1G,A.c2A,A.c2B,A.c2p,A.c2q,A.c2u,A.c2w,A.c0u,A.c0v,A.c2D,A.c2E,A.c2F,A.c2G,A.c2H,A.c_l,A.c_m,A.c0C,A.c0x,A.c0y,A.c0z,A.c0A,A.c0B,A.c19,A.c1y,A.c1z,A.c1x,A.c1D,A.c1E,A.c0X,A.c0Q,A.c0R,A.c15,A.c17,A.c0l,A.c0k,A.c0j,A.c_D,A.c_E,A.c_F,A.c_Q,A.c_R,A.c_S,A.c_T,A.c_V,A.c_C,A.c_U,A.c_W,A.c1m,A.c1n,A.c1o,A.c1p,A.c_p,A.c_q,A.c_r,A.c_t,A.c_u,A.c0w,A.c21,A.c22,A.c23,A.c1R,A.c1S,A.c2_,A.c20,A.c1U,A.c1V,A.c1W,A.c1X,A.c1Y,A.c1Z,A.c1Q,A.c_B,A.c04,A.c05,A.c06,A.c0b,A.c0c,A.c0d,A.c0e,A.c0f,A.c27,A.c28,A.c1k,A.c2k,A.c2l,A.c2n,A.c29,A.c2a,A.c2b,A.c2c,A.c2d,A.bCS,A.bCg,A.bCh,A.bCj,A.bCw,A.bCx,A.bCy,A.bCJ,A.bCK,A.bCL,A.bCM,A.bCN,A.bCO,A.bCP,A.bCQ,A.bCz,A.bCe,A.bBT,A.bBU,A.bBV,A.bC4,A.bC5,A.bC6,A.bC7,A.bC8,A.bC9,A.bCa,A.bCs,A.bCt,A.bEF,A.bEG,A.bER,A.bEZ,A.bF6,A.bF8,A.bF_,A.bF0,A.bF7,A.bF1,A.bF2,A.bF3,A.bF4,A.bEH,A.bEI,A.bEJ,A.bEK,A.bEL,A.bEM,A.bEN,A.bEO,A.bEP,A.bEQ,A.bES,A.bET,A.bEU,A.bEV,A.bEW,A.bEX,A.bEY,A.bFA,A.bFq,A.bFr,A.bFp,A.bFu,A.bFv,A.bFo,A.bFn,A.bED,A.bEm,A.bEn,A.bEo,A.bEv,A.bEw,A.bEx,A.bEy,A.bEz,A.bEB,A.bEC,A.bEp,A.bEq,A.bEr,A.bEs,A.bEt,A.bEu,A.bF9,A.bFa,A.bFb,A.bFf,A.bFg,A.bFh,A.bFi,A.bFj,A.bFk,A.bFl,A.bFm,A.bFd,A.bFe,A.bFT,A.bFU,A.bFF,A.bFE,A.bFD,A.bFC,A.bFP,A.bFB,A.aGy,A.aGz,A.aGF,A.aGq,A.aGp,A.aGA,A.aGB,A.aGu,A.aGG,A.aGH,A.aGD,A.aGC,A.aGv,A.aGw,A.aGx,A.aGn,A.aGo,A.bRA,A.bUH,A.bUp,A.bVB,A.bVA,A.bUI,A.bUJ,A.bUK,A.bUL,A.bUM,A.bUN,A.bUY,A.bV8,A.bVj,A.bVu,A.bVv,A.bVw,A.bVx,A.bVy,A.bUO,A.bUP,A.bUQ,A.bUR,A.bUS,A.bUT,A.bUU,A.bUV,A.bUW,A.bUX,A.bUZ,A.bV_,A.bV0,A.bV1,A.bV2,A.bV3,A.bV4,A.bV5,A.bV6,A.bV7,A.bV9,A.bVa,A.bVb,A.bVc,A.bVd,A.bVe,A.bVf,A.bVg,A.bVh,A.bVi,A.bVk,A.bVl,A.bVm,A.bVn,A.bVo,A.bVp,A.bVq,A.bVr,A.bVs,A.bVt,A.bUF,A.bUq,A.bUr,A.bUs,A.bUu,A.bUv,A.bUw,A.bUx,A.bUC,A.bUD,A.bUy,A.bUz,A.bUA,A.bUB,A.bWg,A.bWp,A.bWq,A.bVG,A.bW1,A.bVJ,A.bVK,A.bVU,A.bVH,A.bVV,A.bVW,A.bVX,A.bVY,A.bVZ,A.bW_,A.bW2,A.bW0,A.bVM,A.bVN,A.bVO,A.bVP,A.bVQ,A.bVR,A.bVS,A.bVT,A.bWu,A.bWv,A.bWs,A.bWt,A.bWl,A.bWm,A.bWn,A.bWo,A.bW4,A.bW5,A.bW6,A.bWh,A.bWi,A.bWj,A.bWk,A.bWe,A.bWf,A.bWd,A.bWc,A.bW8,A.bW7,A.bWb,A.bW9,A.bWa,A.c4l,A.c4m,A.c3o,A.c3p,A.c3q,A.c3B,A.c3M,A.c3X,A.c47,A.c4g,A.c4h,A.c4i,A.c4j,A.c3r,A.c3s,A.c3t,A.c3u,A.c3v,A.c3w,A.c3x,A.c3y,A.c3z,A.c3A,A.c3C,A.c3D,A.c3E,A.c3F,A.c3G,A.c3H,A.c3I,A.c3J,A.c3K,A.c3L,A.c3N,A.c3O,A.c3P,A.c3Q,A.c3R,A.c3S,A.c3T,A.c3U,A.c3V,A.c3W,A.c3Y,A.c3Z,A.c4_,A.c40,A.c41,A.c42,A.c3n,A.c43,A.c44,A.c45,A.c46,A.c48,A.c49,A.c4a,A.c4b,A.c4c,A.c4d,A.c4e,A.c4f,A.c4k,A.aGK,A.aGV,A.aGW,A.aHH,A.aHI,A.aHJ,A.aHk,A.aHm,A.aHn,A.aHl,A.aHo,A.aGY,A.aGZ,A.aH_,A.aH0,A.aH1,A.aHq,A.aHD,A.aHr,A.aHs,A.aHE,A.aHF,A.aHG,A.aHv,A.aHw,A.aHx,A.aHz,A.aHp,A.aHA,A.aHB,A.aGL,A.aGM,A.aGN,A.aGO,A.aGP,A.aGQ,A.aGR,A.aGS,A.aGT,A.aGU,A.aGJ,A.aH3,A.aH4,A.aH5,A.aHb,A.aHc,A.aHd,A.aHe,A.aHf,A.aH2,A.aHg,A.aHh,A.aHi,A.aH6,A.aH7,A.aH8,A.aH9,A.aHa,A.cw1,A.aEh,A.aEf,A.cw6,A.cto,A.ct9,A.cti,A.ct8])
w(B.lN,[A.cvQ,A.cvq,A.cvr,A.cvs,A.cvD,A.cvG,A.cvH,A.cvI,A.cvJ,A.cvK,A.cvL,A.cvM,A.cvt,A.cvu,A.cvv,A.cvx,A.cvy,A.cvz,A.cvA,A.cvB,A.cvC,A.cvE,A.cvF,A.cql,A.cor,A.cos,A.cot,A.coE,A.coP,A.cp_,A.cpa,A.cpl,A.cpw,A.cpH,A.cpR,A.cou,A.cod,A.cov,A.cow,A.coc,A.cpS,A.cox,A.coy,A.coz,A.aFA,A.aFD,A.c2x,A.c0E,A.c0F,A.c0G,A.c0I,A.c0J,A.c0K,A.c0L,A.c1b,A.c1A,A.c1B,A.c1C,A.c0Y,A.c0Z,A.c0T,A.c0V,A.c0W,A.c1_,A.c10,A.c11,A.c0m,A.c0n,A.c0o,A.c0p,A.c1T,A.bCf,A.bCi,A.bCk,A.bEE,A.bF5,A.bFs,A.bFt,A.bFw,A.bFx,A.bFy,A.bFz,A.bEA,A.bFc,A.bFS,A.bFG,A.bFH,A.bFI,A.bFK,A.bFL,A.bFM,A.bFN,A.bFO,A.bFQ,A.bFR,A.bFJ,A.aGt,A.aGr,A.aGE,A.bVz,A.bUG,A.bUE,A.bUt,A.bWr,A.bVL,A.bVI,A.aGX,A.aHj,A.aHy,A.aHC,A.aHt,A.aHu,A.aEg,A.cw5,A.cw4,A.cvW])
w(B.at,[A.q0,A.DC,A.aFl,A.aFz,A.apR,A.kp,A.yW,A.c3m,A.bu,A.pZ,A.oF])
w(B.nD,[A.cjo,A.aGs,A.bW3,A.csa,A.cs9,A.cw3,A.cw2])
v(A.FZ,E.qb)
v(A.Oc,E.pb)
v(A.rT,B.yY)})()
B.wh(b.typeUniverse,JSON.parse('{"FZ":{"qb":[]},"Oc":{"pb":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))"}
var x=(function rtii(){var w=B.a4
return{w:w("W<i,i>"),I:w("W<i,l>"),M:w("aa<i>"),F:w("bu"),e:w("oF"),U:w("G<bu>"),k:w("G<q0>"),g:w("G<z<bu>>"),R:w("G<aK>"),O:w("G<ct>"),l:w("G<+(d4,i)>"),o:w("G<+(i,ct)>"),m:w("G<+(i,l)>"),c:w("G<+(x,z<l>)>"),f:w("G<+(l,i)>"),A:w("G<+(l,l,aK)>"),s:w("G<i>"),u:w("G<t>"),t:w("G<l>"),q:w("G<i?>"),B:w("qb"),v:w("bF<i,w3>"),C:w("as<i,i>"),X:w("hV<i>"),a:w("aK"),d:w("cy"),N:w("i"),i:w("n<aK>"),p:w("n<ct>"),D:w("ic<i>"),V:w("x"),S:w("l"),T:w("i?"),H:w("eh")}})();(function constants(){var w=a.makeConstList
D.ak=new A.rT(0,"word")
D.akE=new A.bu(D.ak,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bU=new A.rT(2,"sep")
D.Fd=new A.bu(D.bU,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uK=new A.bu(D.ak,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.Fe=new A.bu(D.ak,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.akG=new A.bu(D.ak,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fn=new A.rT(3,"fix")
D.akH=new A.bu(D.fn,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.Ff=new A.bu(D.ak,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.akI=new A.bu(D.ak,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.Fg=new A.bu(D.ak,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.akJ=new A.bu(D.ak,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.Z=new A.rT(1,"num")
D.dW=new A.rT(4,"date")
D.iP=new A.rT(5,"rhythm")
D.y4=new A.rT(6,"pot")
D.dX=new A.rT(7,"cat")
D.cLS=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cJl=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.etc=new B.aP("account_balance_rounded",D.cLS,D.cJl)
D.cY9=w(["bargeld","bar","cash","wallet"],x.s)
D.cAN=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eu3=new B.aP("mdi_cash",D.cY9,D.cAN)
D.d_l=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cR8=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.etD=new B.aP("",D.d_l,D.cR8)
D.cXP=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.et5=new B.aP("",K.mh,D.cXP)
D.cy1=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.ctt=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.etz=new B.aP("",D.cy1,D.ctt)
D.dbh=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cSR=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.etL=new B.aP("",D.dbh,D.cSR)
D.cyg=w([D.etc,D.eu3,D.etD,D.et5,D.etz,D.etL],B.a4("G<+(i,z<i>,z<i>)>"))
D.akF=new A.bu(D.ak,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cGh=w([D.uK,D.akF,D.Fe],x.U)
D.ci=w([],x.U)
D.NR=w([],x.u)
D.O9=w(["first","second","third","fourth"],x.s)
D.akK=new A.bu(D.ak,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.daS=w([D.akK],x.U)
D.dIK={half:0,third:1,quarter:2,fifth:3}
D.kw=new B.W(D.dIK,[2,3,4,5],x.I)
D.dLv={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dAT=new B.W(D.dLv,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.w)
D.dHY={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fv=new B.W(D.dHY,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dJK={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dBG=new B.W(D.dJK,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.w)
D.dLY={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hb=new B.W(D.dLY,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dHT={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.z8=new B.W(D.dHT,[20,30,40,40,50,60,70,80,90],x.I)
D.dLj={two:0,three:1}
D.dBP=new B.W(D.dLj,[2,3],x.I)
D.dHO={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dDj=new B.W(D.dHO,[10,15,20,30,40,50,10,5,100],x.I)
D.dKe={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.W5=new B.W(D.dKe,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dGZ={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dDI=new B.W(D.dGZ,["Lidl","Target","Shell","Subway","Asda"],x.w)
D.dKq={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.Wc=new B.W(D.dKq,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dIb={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zd=new B.W(D.dIb,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.w)
D.dGs={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kB=new B.W(D.dGs,[1,2,3,4,5,6,7],x.I)
D.dGU={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qg=new B.W(D.dGU,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dKU={h:0,t:1,q:2,fo:3,fi:4}
D.Wi=new B.W(D.dKU,[2,3,4,4,5],x.I)
D.dIr={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dEc=new B.W(D.dIr,[G.kV,G.kW,G.kU,G.f3,G.kT,G.kS,G.kX,G.f3],B.a4("W<i,+(e0,l)>"))
D.dHU={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.Wl=new B.W(D.dHU,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dJu={two:0,three:1,four:2}
D.dEn=new B.W(D.dJu,[2,3,4],x.I)
D.dXD=new B.d("every month","")
D.dXK=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e2y=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.e4t=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.e4B=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.e5Y=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.e6G=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.e73=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.ea_=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.ebf=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.ee0=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.ee5=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.eeZ=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.ef2=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.egF=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eh_=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.ehH=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.eim=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.elU=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.er1=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.es1=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dJV={"":0,and:1,my:2,the:3}
D.eyZ=new B.aa(D.dJV,4,x.M)
D.dL2={it:0,that:1,this:2,one:3,first:4,second:5}
D.ez1=new B.aa(D.dL2,6,x.M)
D.dK9={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.ez7=new B.aa(D.dK9,14,B.a4("aa<at?>"))
D.dL8={savings:0,gov:1}
D.ezr=new B.aa(D.dL8,2,x.M)
D.dIa={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.ezA=new B.aa(D.dIa,11,x.M)
D.dIm={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eAi=new B.aa(D.dIm,7,x.M)
D.dHK={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eAt=new B.aa(D.dHK,35,x.M)
D.eAP=new B.eD([5,10,20,50,100,200],B.a4("eD<l>"))
D.dHr={says:0,said:1,thinks:2,remembers:3}
D.eBq=new B.aa(D.dHr,4,x.M)
D.dH3={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eBx=new B.aa(D.dH3,30,x.M)
D.dLC={cash:0,paypal:1,savings:2}
D.eBE=new B.aa(D.dLC,3,x.M)
D.dL6={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eBL=new B.aa(D.dL6,11,x.M)})();(function staticFields(){$.e5g=B.E(x.N,B.a4("oF?"))
$.da2=!1
$.w7=!1
$.cSU=!1
$.d6y=B.E(x.N,B.a4("d4"))
$.dTs=B.aI(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eRf","awR",()=>{var v=D.hb.gcj()
return"(?:"+v.aa(v,"|")+")"})
w($,"eQQ","dI5",()=>{var v,u,t,s=B.c([],B.a4("G<bP<i,oF>>"))
for(v=$.EI().gdq(),v=v.gH(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.b.j(t," "))s.push(u)}return s})
w($,"eNS","dFC",()=>{var v=B.a4("G<DC>")
return B.bp(["pets",B.c([A.oc("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.oc("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.oc("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.oc("Birds","birds?|v\xf6gel","bird"),A.oc("Fish","fish|aquarium|fische","fish|aquarium")],v),"car",B.c([A.oc("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.oc("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.oc("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.oc("Parking","parking|parken","park")],v),"transit",B.c([A.oc("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.oc("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.oc("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.oc("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.oc("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a4("z<DC>"))})
w($,"eKC","dCJ",()=>{var v,u,t=B.c([],x.l)
for(v=D.dAT.gdq(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"eTS","dKK",()=>{var v,u,t=B.c([],x.l)
for(v=D.dDI.gdq(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"eVv","dMb",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"eXd","dNL",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"eLq","dDt",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eOJ","dGl",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"eRS","dIT",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"eSq","dJo",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"eeL","awc",()=>{var v,u,t,s="CHF",r=x.N
r=B.E(r,r)
for(v=$.cZI().gdq().gH(0);v.k();){u=v.gu()
t=u.a
if(!$.awd().ac(t)&&!D.zd.ac(t)&&t!=="bucks")r.q(0,t,u.b)}r.q(0,"franc",s)
r.q(0,"swiss franc",s)
r.q(0,"swiss franks",s)
r.q(0,"franken",s)
r.q(0,"zlotties","PLN")
r.q(0,"z\u0142","PLN")
r.q(0,"korunas","CZK")
r.q(0,"koruny","CZK")
r.q(0,"k\u010d","CZK")
r.q(0,"norwegian kroner","NOK")
r.q(0,"swedish kroner","SEK")
r.q(0,"kronor","SEK")
r.q(0,"krona","SEK")
r.q(0,"crowns","kr")
r.q(0,"kr","kr")
return r})
w($,"eeP","awd",()=>{var v,u,t,s=x.N
s=B.E(s,s)
for(v=$.cZI().gdq().gH(0);v.k();){u=v.gu()
t=u.a
if(C.b.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.q(0,t,u.b)}return s})
w($,"eeH","awb",()=>{var v=B.d2e(D.zd.gcj(),!0,x.N)
C.c.C(v,$.awc().gcj())
return A.cPM(v)})
w($,"eeO","cVz",()=>A.x6("(?<![a-z])("+A.cPM($.awd().gcj())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eeG","dcn",()=>A.x6("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cPM($.awd().gcj())+")(?!\\d)"))
w($,"eeN","dcs",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"eeQ","cVA",()=>{var v=$.awb()
return A.x6("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"eeJ","dcp",()=>A.x6("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eeK","dcq",()=>A.x6("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"eeR","dct",()=>A.x6("^\\s+(?:of\\s)"))
w($,"eeI","dco",()=>A.x6("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.awb()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"eeM","dcr",()=>A.x6("^\\W*("+$.awb()+")\\s(\\d\\d)\\W*$"))
w($,"eeT","dcv",()=>{var v=D.qg.gcj()
return v.aa(v,"|")})
w($,"eeS","dcu",()=>{var v=$.dcv()
return A.x6("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.awb()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eJr","dBM",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eJv","dBP",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eJt","dBO",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eJl","dBH",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eJw","dBQ",()=>A.zj("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eJs","dBN",()=>A.zj("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eJd","dBB",()=>A.zj("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eJn","dBJ",()=>A.zj("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eJq","dBL",()=>A.zj("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eJi","dBE",()=>A.zj("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eJk","dBG",()=>A.zj("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eJo","dBK",()=>A.zj("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eJg","dBD",()=>A.zj("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eJm","dBI",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eJp","a28",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eJh","cOg",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eJx","dBR",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eJf","cYs",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eJu","cYt",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eJj","dBF",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eJe","dBC",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eCB","dvC",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eCC","awG",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eCD","cOa",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eCK","cXZ",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eCL","dvJ",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"eeX","dcw",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eD9","dvX",()=>C.c.aW(C.b.c6("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bRA()).io(0))
w($,"eD5","dvT",()=>A.A("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eD4","dvS",()=>A.A("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eDb","dvZ",()=>A.A("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eD8","dvW",()=>A.A("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eD7","dvV",()=>A.A("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eD6","dvU",()=>A.A("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eDa","dvY",()=>A.A("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eDM","dwz",()=>A.A("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eFV","dyz",()=>A.A("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eDx","dwk",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEh","dx2",()=>A.A("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eGJ","dzl",()=>A.A("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eDJ","dww",()=>A.A("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eEE","dxn",()=>A.A("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eFc","dxT",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eG6","dyK",()=>A.A("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eG5","dyJ",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eDs","dwf",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eEs","dxc",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eGR","dzt",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eGy","dzb",()=>A.A("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eDX","dwJ",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eDN","dwA",()=>A.A("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eET","cYc",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eFS","dyw",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGU","dzw",()=>A.A("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eFW","dyA",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eF_","dxH",()=>A.A("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eH4","dzH",()=>A.A("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eGL","dzn",()=>A.A("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFr","dy5",()=>A.A("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eDR","dwE",()=>A.A("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eDU","dwH",()=>A.A("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eEi","dx3",()=>A.A("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eGu","dz7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eG3","dyH",()=>A.A("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eG4","dyI",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eE4","dwR",()=>A.A("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eFa","dxS",()=>A.A("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eEI","dxr",()=>A.A("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eEa","dwX",()=>A.A("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eG9","dyN",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eFJ","dyn",()=>A.A("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eH5","dzI",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eH3","dzG",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eE_","dwM",()=>A.A("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eEL","dxu",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eGG","dzi",()=>A.A("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eF6","dxO",()=>A.A("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eE2","dwP",()=>A.A("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eDl","dw8",()=>A.A("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDK","dwx",()=>A.A("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEu","dxe",()=>A.A("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eGl","dyZ",()=>A.A(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eGg","dyU",()=>A.A("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eE6","dwT",()=>A.A("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eEV","dxC",()=>A.A("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eH1","dzE",()=>A.A("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eDp","dwc",()=>A.A("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eFT","dyx",()=>A.A("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eFi","dxY",()=>A.A("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eEP","dxy",()=>A.A("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eDA","dwn",()=>A.A("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eGm","dz_",()=>A.A("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eFl","dy0",()=>A.A("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eGX","dzz",()=>A.A("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eF1","dxJ",()=>A.A("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEZ","dxG",()=>A.A("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eGC","dzf",()=>A.A("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eH8","dzL",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eFR","dyv",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eER","dxz",()=>A.A("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eDS","dwF",()=>A.A("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eEG","dxp",()=>A.A("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eFG","dyk",()=>A.A("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eFN","dyr",()=>A.A("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eGe","dyS",()=>A.A("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eEd","dwZ",()=>A.A("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eFg","dxX",()=>A.A("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eED","dxm",()=>A.A("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eGB","dze",()=>A.A("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eH0","dzD",()=>A.A("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eH_","dzC",()=>A.A("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eDy","dwl",()=>A.A("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eEM","dxv",()=>A.A("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eEU","dxB",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.A("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.A("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.l)})
w($,"eEJ","dxs",()=>A.A("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eEH","dxq",()=>A.A("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eFb","cYd",()=>B.c([A.A("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.A("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.A("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.A("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.A("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.A("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.A("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.A("\\b\\d (?:nil|to nothing|all)\\W*$"),A.A("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.A("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.A("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.A("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.A("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.A("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.A("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.A("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.A("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.A("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.A("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.A("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.A("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.A("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.A("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.A("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.A("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.A("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.A("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.A("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.A("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.A("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.A("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.A("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a4("G<d4>")))
w($,"eDF","dws",()=>B.c([A.A("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.A("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.A("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.A("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.A("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.A("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.A("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.A("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.A("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.A("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a4("G<d4>")))
w($,"eEF","dxo",()=>A.A("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eFv","dy9",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFQ","dyu",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eGZ","dzB",()=>A.A("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eFI","dym",()=>A.A("\\b(?:each|per|a head|apiece)\\b"))
w($,"eEn","dx7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eF9","dxR",()=>A.A("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eDh","dw4",()=>A.A("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eEW","dxD",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eGH","dzj",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eFX","dyB",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eGS","dzu",()=>A.A("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHa","dzN",()=>A.A("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eH9","dzM",()=>A.A("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eH2","dzF",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eH6","dzJ",()=>A.A("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGh","dyV",()=>A.A("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eGr","dz4",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eEz","dxi",()=>A.A("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eGi","dyW",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eEl","cY9",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eEg","dx1",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eDQ","dwD",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eF4","dxM",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGt","dz6",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGT","dzv",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGE","dzg",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eGW","dzy",()=>A.A("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eDY","dwK",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eDV","dwI",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGY","dzA",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eDe","dw1",()=>A.A("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eF2","dxK",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eF3","dxL",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eGv","dz8",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eF0","dxI",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eDi","dw5",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eGq","dz3",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eFx","dyb",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eG_","cYg",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFY","dyC",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eGj","dyX",()=>A.A("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eFO","dys",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eFU","dyy",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eGz","dzc",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eF8","dxQ",()=>A.A("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eFt","dy7",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eFq","dy4",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eG0","dyE",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE9","dwW",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eFH","dyl",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDc","dw_",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eDk","dw7",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEK","dxt",()=>A.A("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eDL","dwy",()=>A.A("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eDo","dwb",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eEo","dx8",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eGa","dyO",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEy","cYa",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGD","cYh",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eDt","dwg",()=>A.A("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eDq","dwd",()=>A.A("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eEN","dxw",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eEb","cY8",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eGQ","dzs",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eGA","dzd",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGP","dzr",()=>A.A("^(?:electric|gas|heating|power|energy)"))
w($,"eDj","dw6",()=>A.A("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEe","dx_",()=>A.A("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eFh","cYe",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDu","dwh",()=>A.A("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eFd","dxU",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eE8","dwV",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eEc","dwY",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eGV","dzx",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eFf","dxW",()=>A.A("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eEA","dxj",()=>A.A("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eG7","dyL",()=>A.A("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eDZ","dwL",()=>A.A("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eFL","dyp",()=>A.A("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eFo","cYf",()=>A.A("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eES","dxA",()=>A.A("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eDg","dw3",()=>A.A("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eDn","dwa",()=>A.A("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eFy","dyc",()=>A.A("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eEC","dxl",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eDm","dw9",()=>A.A("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eDW","cY7",()=>A.A("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eGw","dz9",()=>A.A("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eDB","dwo",()=>A.A("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eDO","dwB",()=>A.A("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eDP","dwC",()=>A.A("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eFP","dyt",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eFD","dyh",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eFB","dyf",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFs","dy6",()=>A.A("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eEk","dx5",()=>A.A("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEm","dx6",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eH7","dzK",()=>A.A("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eFe","dxV",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eGp","dz2",()=>A.A("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eDd","dw0",()=>A.A("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eFp","dy3",()=>A.A("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eDI","dwv",()=>A.A("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eDT","dwG",()=>A.A("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eGk","dyY",()=>A.A("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eFw","dya",()=>A.A("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eDf","dw2",()=>A.A("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eEY","dxF",()=>A.A("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eGs","dz5",()=>A.A("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eGO","dzq",()=>A.A("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eFz","dyd",()=>A.A("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eEp","dx9",()=>A.A("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eGn","dz0",()=>A.A("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eDD","dwq",()=>A.A("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eE1","dwO",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eE3","dwQ",()=>A.A("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eF5","dxN",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eGc","dyQ",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eEt","dxd",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eDG","dwt",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eE7","dwU",()=>A.A("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eDH","dwu",()=>A.A("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eGb","dyP",()=>A.A("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eG1","dyF",()=>A.A("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eGK","dzm",()=>A.A("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eGN","dzp",()=>A.A("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eF7","dxP",()=>A.A("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eEQ","cYb",()=>A.A("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eFZ","dyD",()=>A.A("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eGF","dzh",()=>A.A("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eG2","dyG",()=>A.A("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eDz","dwm",()=>A.A("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEj","dx4",()=>A.A("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEr","dxb",()=>A.A("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eFE","dyi",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eFu","dy8",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eE0","dwN",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eGf","dyT",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eFK","dyo",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eFM","dyq",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eDC","dwp",()=>A.A("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eEx","dxh",()=>A.A("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eFC","dyg",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eGd","dyR",()=>A.A("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEq","dxa",()=>A.A("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eDE","dwr",()=>A.A("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eG8","dyM",()=>A.A("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eEv","dxf",()=>A.A("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eFF","dyj",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.l)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.e4t,D.elU,D.ef2,D.e73,D.e2y,D.e4B,D.ea_,D.er1,D.eeZ,D.ehH,D.es1,D.eh_,D.ee0,D.e6G,D.egF,D.ee5,D.ebf,D.dXK,D.e5Y,D.eim],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.d(A.A(q+o.a+"\\W*$"),o.b))}m.push(new B.d(A.A("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.A("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.A("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.d(A.A("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.A("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.A("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.A("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.A("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.d(A.A("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eGo","dz1",()=>A.A("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eEf","dx0",()=>A.A("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eEw","dxg",()=>A.A("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eFA","dye",()=>A.A("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eFm","dy1",()=>A.A("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eFn","dy2",()=>A.A("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eFj","dxZ",()=>A.A("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eEB","dxk",()=>A.A("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eGM","dzo",()=>A.A("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eGx","dza",()=>A.A("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eDw","dwj",()=>A.A("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eEO","dxx",()=>A.A("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eE5","dwS",()=>A.A("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eGI","dzk",()=>A.A("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eEX","dxE",()=>A.A("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eDr","dwe",()=>A.A("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eDv","dwi",()=>A.A("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eFk","dy_",()=>A.A("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eHl","dzX",()=>A.A("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eIS","cYq",()=>A.A("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eHW","dAu",()=>A.A("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eIc","cYl",()=>A.A("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eI2","cYk",()=>A.A("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eHF","cOc",()=>A.A("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eIY","dBn",()=>A.A("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eHC","dAc",()=>A.A("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eIg","dAN",()=>A.A("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eIH","dBa",()=>A.A("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eJ_","dBp",()=>A.A("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eHM","cYj",()=>A.A("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eHc","dzP",()=>A.A("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eIs","dAX",()=>A.A("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eHT","dAr",()=>A.A("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eHD","dAd",()=>A.A("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eI3","dAB",()=>A.A("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eIF","dB8",()=>A.A("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eHY","dAw",()=>A.A("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eIi","cYm",()=>A.A("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eIT","dBj",()=>A.A("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eHp","dA0",()=>A.A("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eHR","dAp",()=>A.A("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eIy","dB2",()=>A.A("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eHA","dAa",()=>A.A("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eJ2","dBs",()=>A.A("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eHn","dzZ",()=>A.A("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eI5","dAD",()=>A.A("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eHt","dA4",()=>A.A("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eJ4","dBu",()=>A.A("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eHL","dAk",()=>A.A("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eHB","dAb",()=>A.A("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eI_","dAy",()=>A.A("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eJ8","dBy",()=>A.A("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eJ7","dBx",()=>A.A("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eIa","dAI",()=>A.A("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eHS","dAq",()=>A.A("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eHN","dAl",()=>A.A("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eIR","cYp",()=>A.A("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eIv","dB_",()=>A.A("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eIh","dAO",()=>A.A("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eHU","dAs",()=>A.A("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eID","dB6",()=>A.A("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eHG","dAf",()=>A.A("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eJ3","dBt",()=>A.A("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eIj","dAP",()=>A.A("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eHh","dzU",()=>A.A("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eI1","dAA",()=>A.A("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eHJ","dAi",()=>A.A("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eHr","dA2",()=>A.A("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eIk","dAQ",()=>A.A("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eHb","dzO",()=>A.A("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eIZ","dBo",()=>A.A("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eIu","dAZ",()=>A.A("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eId","dAK",()=>A.A("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eI6","dAE",()=>A.A("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eIL","dBe",()=>A.A("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eJ0","dBq",()=>A.A("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eIP","cYo",()=>A.A("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eI9","dAH",()=>A.A("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eHo","dA_",()=>A.A("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eHq","dA1",()=>A.A("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eIE","dB7",()=>A.A("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eIq","dAV",()=>A.A("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eIp","dAU",()=>A.A("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eHK","dAj",()=>A.A("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eII","dBb",()=>B.c([A.A("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.A("\\d # (?:a|per) head\\W*$"),A.A("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.A("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.A("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.A("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.A("\\bfound .* in # my "),A.A("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.A("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.A("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.A("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.A("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.A("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.A("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bice # cream\\b|^\\W*paid # with \\d"),A.A("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\b(?:first|second|third) class # ticket\\b"),A.A("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.A("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.A("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.A("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.A("\\bless than # (?:usual|normal|before)\\W*$"),A.A("\\bblack # friday\\b"),A.A("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.A("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.A("^\\W*size \\d+ # [a-z]"),A.A("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.A("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.A("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.A("\\blast (?:night|week|weekend)'?s # [a-z]"),A.A("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.A("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.A("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.A("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.A("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.A("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bthe day after # tomorrow\\b"),A.A("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\bnew category for # (?:it|that|this|them)\\W*$"),A.A("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.A("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.A("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.A("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.A("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.A("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.A("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.A("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.A("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.A("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.A("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.A("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.A("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.A("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.A("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.A("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.A("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.A("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.A("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.A("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.A("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.A("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.A("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.A("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.A("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.A("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.A("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.A("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.A("^\\W*half (?:of )?(?:the )?# "),A.A("\\bcategory for # (?:it|that)\\W*$"),A.A("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.A("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.A("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.A("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a4("G<d4>")))
w($,"eIo","dAT",()=>A.A("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eHI","dAh",()=>A.A("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eIO","dBh",()=>A.A("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eHQ","dAo",()=>A.A("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eIJ","dBc",()=>A.A("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eIb","dAJ",()=>A.A("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eJ1","dBr",()=>A.A("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eHz","dA9",()=>A.A("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eHm","dzY",()=>A.A("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eHH","dAg",()=>A.A("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eIl","dAR",()=>A.A("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eIQ","dBi",()=>A.A("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eHO","dAm",()=>A.A("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eHP","dAn",()=>A.A("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eHs","dA3",()=>A.A("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eHV","dAt",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eIr","dAW",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eIf","dAM",()=>A.A("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eI0","dAz",()=>A.A("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eHZ","dAx",()=>A.A("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eI4","dAC",()=>A.A("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eIV","dBl",()=>A.A("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eIK","dBd",()=>A.A("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eHg","dzT",()=>A.A("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eIB","cYn",()=>A.A("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eIG","dB9",()=>A.A("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eHj","dzV",()=>A.A("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eIz","dB3",()=>A.A("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eHy","a27",()=>B.b("\\d",!0,!1))
w($,"eIW","dBm",()=>A.A("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eHu","dA5",()=>A.A("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eHi","cYi",()=>A.A("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eI8","dAG",()=>A.A("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eIX","cYr",()=>A.A("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eHf","dzS",()=>A.A("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eIN","dBg",()=>A.A("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eIM","dBf",()=>A.A("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eHk","dzW",()=>A.A("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eIt","dAY",()=>A.A("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eIn","cOd",()=>A.A("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eHx","dA8",()=>A.A("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eIA","dB4",()=>A.A("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eHe","dzR",()=>A.A("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eHd","dzQ",()=>A.A("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eIC","dB5",()=>A.A("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eIU","dBk",()=>A.A("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eIm","dAS",()=>A.A("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eI7","dAF",()=>A.A("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eHE","dAe",()=>A.A("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eJ6","dBw",()=>A.A("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eJ5","dBv",()=>A.A("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eHv","dA6",()=>A.A("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eHw","dA7",()=>A.A("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eIx","dB1",()=>A.A("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eHX","dAv",()=>A.A("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eIe","dAL",()=>A.A("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eIw","dB0",()=>A.A("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eJE","awH",()=>A.A("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eJQ","dC5",()=>A.A("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eJI","dBZ",()=>A.A("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eJD","dBV",()=>A.A("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eJG","dBX",()=>A.A("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eJJ","dC_",()=>A.A("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eJK","dC0",()=>A.A("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eJP","dC4",()=>A.A("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eJO","dC3",()=>A.A("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eJL","dC1",()=>A.A("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eJH","dBY",()=>A.A("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eJR","dC6",()=>A.A("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eJM","cYu",()=>A.A("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eJN","dC2",()=>A.A("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eJF","dBW",()=>A.A("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"ef0","pH",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"efZ","cNs",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"efS","ddc",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"efo","dcP",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"eg_","ddh",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"efN","dd7",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"efd","dcF",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"efR","ddb",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"efb","cVE",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"efE","dd1",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"efI","dd4",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"efq","dcR",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"efl","dcM",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"efr","dcS",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"ef8","dcD",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"efa","dcE",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"efD","dd0",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"efg","dcI",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"efs","cVG",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"efQ","dda",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"efG","a1K",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"efU","ddd",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"efB","dcZ",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"efK","dd5",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"efH","dd3",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"ef9","cVD",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"efh","dcJ",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"efe","dcG",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"ef1","cNo",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"efW","ddf",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"eeZ","dcx",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"efk","dcL",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"efY","ddg",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"efn","dcO",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"efm","dcN",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"efV","dde",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"eeY","cVB",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"efy","cNp",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"efx","dcX",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cNp().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"efw","dcW",()=>B.b($.cNp().a+"\\W*$",!1,!1))
w($,"efO","dd8",()=>A.A("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"efj","dcK",()=>A.A("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"efT","cVJ",()=>A.A("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"eft","dcT",()=>A.A("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"ef2","dcz",()=>A.A("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"efJ","cVH",()=>A.A("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"efX","cNr",()=>A.A("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"efP","dd9",()=>A.A("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"efL","dd6",()=>A.A("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"efC","dd_",()=>A.A("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"eff","dcH",()=>A.A("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"ef_","dcy",()=>A.A("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"efu","dcU",()=>A.A("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"efA","dcY",()=>A.A("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"efz","cNq",()=>A.A("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"efi","cVF",()=>A.A("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"efv","dcV",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"ef3","dcA",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"efF","dd2",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"ef6","cVC",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"ef5","dcB",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"efc","lA",()=>B.b("\\d",!0,!1))
w($,"ef4","awe",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"ef7","dcC",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"efp","dcQ",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"efM","cVI",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"eRe","a2b",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eM5","cOi",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"eTJ","dKB",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"eZj","EI",()=>new A.cw3().$0())
w($,"eZg","dPn",()=>{var v=$.EI().gcj()
return v.cw(v,0,new A.cvW(),x.S)})
w($,"eZh","dPo",()=>{var v,u,t=B.E(B.a4("d4"),x.N)
for(v=D.dBG.gdq(),v=v.gH(v);v.k();){u=v.gu()
t.q(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"eZd","dPl",()=>H.cU5("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"eZe","iT",()=>H.cU5("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"eZf","dPm",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received|receive|income|incoming|earnings|won|winnings|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"eZi","dPp",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"eZl","cZI",()=>{var v,u="kr",t=x.N
t=B.iJ($.cZm(),t,t)
t.q(0,"us$","USD")
t.q(0,"bucks","dollar")
t.q(0,"us dollars","USD")
t.q(0,"francs","CHF")
t.q(0,"swiss francs","CHF")
t.q(0,"kroner",u)
t.q(0,"kronor",u)
t.q(0,"krona",u)
t.q(0,"krone",u)
t.q(0,"koruna","CZK")
t.q(0,"rupee","INR")
t.q(0,"rupees","INR")
t.q(0,"shekels","ILS")
t.q(0,"liras","TRY")
t.q(0,"quid","GBP")
t.q(0,"british pounds","GBP")
t.q(0,"pounds sterling","GBP")
v=x.s
t.C(0,E.dq("USD",B.c(["american"],v),F.ee,C.bk))
t.C(0,E.dq("AUD",B.c(["australian","aussie"],v),F.ee,C.bk))
t.C(0,E.dq("CAD",B.c(["canadian"],v),F.ee,C.bk))
t.C(0,E.dq("HKD",B.c(["hong kong"],v),F.ee,C.bk))
t.C(0,E.dq("NZD",B.c(["new zealand","kiwi"],v),F.ee,C.bk))
t.C(0,E.dq("SGD",B.c(["singapore"],v),F.ee,C.bk))
t.C(0,E.dq("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bk))
t.C(0,E.dq("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bk))
t.C(0,E.dq("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bk))
t.C(0,E.dq("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bk))
t.C(0,E.dq("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bk))
t.C(0,E.dq("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bk))
t.C(0,E.dq("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bk))
t.C(0,E.dq("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bk))
t.C(0,E.dq("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bk))
t.C(0,E.dq("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bk))
t.C(0,E.dq("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bk))
t.C(0,E.dq("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bk))
t.C(0,E.dq("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bk))
t.C(0,E.dq("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bk))
t.C(0,E.dq("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bk))
t.C(0,E.dq("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bk))
t.C(0,E.dq("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bk))
t.C(0,E.dq("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bk))
t.C(0,E.dq("THB",B.c(["thai"],v),B.c(["baht"],v),C.bk))
t.C(0,E.dq("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bk))
t.C(0,E.dq("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bk))
t.q(0,"euro","EUR")
t.q(0,"euros","EUR")
t.q(0,"\u20ac","EUR")
return t})})()};
(a=>{a["6zno4CghkCJEk13oALtfLcJqBkQ="]=a.current})($__dart_deferred_initializers__);