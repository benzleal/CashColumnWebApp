((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
Ag(d){var w,v,u,t=B.b("^\\d+",!0,!1,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.aq(s[0],null)
v=D.Xp.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.Xp.h(0,d)
else{w=t.b[0]
w.toString
u=B.aq(w,null)}return u!=null&&u>=1&&u<=31?u:null},
rq(d,e,f){var w=B.ab(B.al(d,e+1,0,0,0,0,0))
return B.al(d,e,f>w?w:f,0,0,0,0)},
d4L(d,e){var w=B.al(B.L(d),B.U(d),B.ab(d),0,0,0,0),v=A.rq(B.L(d),B.U(d),e)
return v.dH(w)?A.rq(B.L(d),B.U(d)+1,e):v},
enl(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.az_()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.al(B.aq(w,null),12,31,0,0,0,0)}v=D.hj.h(0,w[1])
v.toString
w=w[2]
u=B.b_(w==null?"":w,null)
if(u==null)u=v<B.U(e)?B.L(e)+1:B.L(e)
return B.al(u,v+1,0,0,0,0,0)},
a2Z(d,e,f){var w,v,u,t,s=B.al(B.L(e),B.U(e),B.ab(e),0,0,0,0)
A.ek8(d,s)
w=new A.cFz(s)
v=new A.cG_()
d.bX(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1,!1),new A.cFA(v))
d.bX(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1,!1),new A.cFB(v))
d.bX(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1,!1),new A.cFC(v))
d.bX(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1,!1),new A.cFN(v,w,s))
d.bX(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1,!1),new A.cFQ(s,v))
d.bX(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1,!1),new A.cFR(v,w,s))
d.bX(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1,!1),new A.cFS(v,s))
d.bX(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1,!1),new A.cFT(v))
d.bX(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1,!1),new A.cFU(v))
d.bX(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1,!1),new A.cFV(v))
d.bX(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1,!1),new A.cFW(v,s))
d.bX(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1,!1),new A.cFD(s,v))
d.bX(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1,!1),new A.cFE(v))
d.bX(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1,!1),new A.cFF(v))
if(!C.b.B(d.a,new A.cFG())){u=new A.cFZ(d)
d.bX(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1,!1),new A.cFH(u,v,w,s))
d.bX(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.az_()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1,!1),new A.cFI(s,w,u,v))}d.bX(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1,!1),new A.cFJ(v))
d.bX(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1,!1),new A.cFK(s,v))
u=new A.cFX(w,s,v)
t=$.az_()
d.bX(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cFL(u))
d.bX(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cFM(u))
d.bX(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1,!1),new A.cFO(u))
d.bX(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1,!1),new A.cFP(s,v,w))},
ek8(d,e){var w,v=new A.cA_(e),u=new A.cA9(e),t=new A.cAf(e)
d.bX(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1,!1),new A.cyl())
w=new A.czR(v,e)
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cym(w))
d.bX(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cyn(w))
d.bX(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cyy(w))
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1,!1),new A.cyJ(w))
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1),new A.cyU(w))
w=$.az_()
d.bX(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1,!1),new A.cz4(v,t))
d.bX(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1,!1),new A.czf(v,t))
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1,!1),new A.czq(v,u))
d.bX(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1,!1),new A.czB(v,u))
d.bX(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.czL(v,new A.cA8()))
D.dNG.aL(0,new A.cyo(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bX(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cyp(e))
d.bX(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1,!1),new A.cyq())
v=new A.czM()
d.bX(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cyr(e,v))
d.bX(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1,!1),new A.cys(v))
d.bX(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1,!1),new A.cyt(e,v))},
cFz:function cFz(d){this.a=d},
cG_:function cG_(){},
cG0:function cG0(){},
cFA:function cFA(d){this.a=d},
cFB:function cFB(d){this.a=d},
cFC:function cFC(d){this.a=d},
cFN:function cFN(d,e,f){this.a=d
this.b=e
this.c=f},
cFQ:function cFQ(d,e){this.a=d
this.b=e},
cFR:function cFR(d,e,f){this.a=d
this.b=e
this.c=f},
cFS:function cFS(d,e){this.a=d
this.b=e},
cFT:function cFT(d){this.a=d},
cFU:function cFU(d){this.a=d},
cFV:function cFV(d){this.a=d},
cFW:function cFW(d,e){this.a=d
this.b=e},
cFD:function cFD(d,e){this.a=d
this.b=e},
cFE:function cFE(d){this.a=d},
cFF:function cFF(d){this.a=d},
cFG:function cFG(){},
cFZ:function cFZ(d){this.a=d},
cFH:function cFH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cFI:function cFI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cFJ:function cFJ(d){this.a=d},
cFK:function cFK(d,e){this.a=d
this.b=e},
cFX:function cFX(d,e,f){this.a=d
this.b=e
this.c=f},
cFY:function cFY(d){this.a=d},
cFL:function cFL(d){this.a=d},
cFM:function cFM(d){this.a=d},
cFO:function cFO(d){this.a=d},
cFP:function cFP(d,e,f){this.a=d
this.b=e
this.c=f},
cA_:function cA_(d){this.a=d},
cA4:function cA4(){},
cA9:function cA9(d){this.a=d},
cAf:function cAf(d){this.a=d},
cyl:function cyl(){},
cy8:function cy8(){},
czR:function czR(d,e){this.a=d
this.b=e},
cym:function cym(d){this.a=d},
cyn:function cyn(d){this.a=d},
cyy:function cyy(d){this.a=d},
cyJ:function cyJ(d){this.a=d},
cyU:function cyU(d){this.a=d},
cz4:function cz4(d,e){this.a=d
this.b=e},
czf:function czf(d,e){this.a=d
this.b=e},
czq:function czq(d,e){this.a=d
this.b=e},
czB:function czB(d,e){this.a=d
this.b=e},
cA8:function cA8(){},
czL:function czL(d,e){this.a=d
this.b=e},
cyo:function cyo(d,e,f){this.a=d
this.b=e
this.c=f},
cy7:function cy7(d,e){this.a=d
this.b=e},
cyp:function cyp(d){this.a=d},
cyq:function cyq(){},
cy6:function cy6(){},
czM:function czM(){},
cyr:function cyr(d,e){this.a=d
this.b=e},
cys:function cys(d){this.a=d},
cyt:function cyt(d,e){this.a=d
this.b=e},
dk6(d){return new B.ix(A.ehV(d),x.D)},
ehV(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dk6(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.c.bG(w,"'s")?3:4
break
case 3:v=5
return e.b=C.c.R(w,0,w.length-2),1
case 5:case 4:v=C.c.bG(w,"s'")?6:7
break
case 6:v=8
return e.b=C.c.R(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.c.bG(w,"s")&&!C.c.bG(w,"ss")?9:11
break
case 9:v=12
return e.b=C.c.R(w,0,s-1),1
case 12:v=C.c.bG(w,"es")?13:14
break
case 13:v=15
return e.b=C.c.R(w,0,s-2),1
case 15:case 14:v=C.c.bG(w,"ies")?16:17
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
MB(d){var w,v,u
for(w=new B.mD(A.dk6(d).a());w.k();){v=w.b
u=$.FC().h(0,v)
if(u!=null)return u}return null},
di(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.am){++w
continue}u=Math.min($.e1K(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.b.b1(a0,w,w+u)
if(C.b.B(m,new A.cG2()))break A
l=B.A(m).i("ar<1,j>")
k=new B.ar(m,new A.cG3(),l).a9(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a2))i=s&&a0.length===1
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
i=$.FC().h(0,"birthday card")
i.toString
n=new A.qp(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.b.gE(m)
i=$.FC().h(0,"superdrug")
i.toString
n=new A.qp(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.MB(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.MB(k)
if(f==null)break A
e=new B.ar(m,new A.cG4(),l).a9(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1,!1)
n=new A.qp(w,u,k,B.h9(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.ejc(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
ejc(d,e){var w,v
if(d.a===D.am&&$.jd().j(0,d.c))return null
w=d.c
v=$.ejk.cK(w,new A.ctd(w))
return v==null?null:new A.qp(e,1,w,d.b,v)},
dkQ(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dkQ(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.a8(d,v)===C.c.a8(e,v):C.c.a8(d,v)===C.c.a8(e,w)},
nA(d,e,f){return new A.Ep(d,B.b("^(?:"+e+")$",!0,!1,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1,!1))},
d_T(d){var w=B.C(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
return C.c.T(B.C(w,v," "))},
e5L(d){var w=d.length
return w>3&&C.c.bG(d,"s")&&!C.c.bG(d,"ss")?C.c.R(d,0,w-1):d},
xT(d){var w=C.c.bZ(A.d_T(d),B.b("\\s+",!0,!1,!1))
return new B.ar(w,A.dm8(),B.A(w).i("ar<1,j>")).a9(0," ")},
GQ(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.A(d).i("n<1>")
v=w.i("w.E")
u=B.x(new B.n(d,new A.aI6(),w),v)
t=B.x(new B.n(d,new A.aI7(),w),v)
w=new A.aI9()
v=new A.aIa()
if(t.length!==0){s=C.b.gE(t)
if(u.length===0)return s
r=A.dcv(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.b.gE(w)===B.a3(r.e.a)&&D.eOY.j(0,C.b.gE(w))||D.eO4.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.dcv(u)
if(v.$1(r))v=C.b.B(u,w)||C.b.B(e,new A.aI8())
else v=!1
if(v){w=B.a3(new B.n(u,w,B.A(u).i("n<1>")))
return w==null?r:w}return r},
dcv(d){var w=B.A(d).i("n<1>"),v=new B.n(d,new A.aI0(),w)
if(!v.ga3(0))return v.gE(0)
w=B.a3(new B.n(d,new A.aI1(),w))
return w==null?C.b.gE(d):w},
qp:function qp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cG2:function cG2(){},
cG3:function cG3(){},
cG4:function cG4(){},
ctd:function ctd(d){this.a=d},
Ep:function Ep(d,e,f){this.a=d
this.b=e
this.c=f},
aHZ:function aHZ(d){this.a=d
this.b=$},
aI_:function aI_(){},
aIb:function aIb(d){this.a=d},
aIc:function aIc(d){this.a=d},
aId:function aId(d){this.a=d},
aI2:function aI2(d,e){this.a=d
this.b=e},
aI3:function aI3(d){this.a=d},
aI4:function aI4(d){this.a=d},
aI5:function aI5(d){this.a=d},
aI6:function aI6(){},
aI7:function aI7(){},
aI9:function aI9(){},
aIa:function aIa(){},
aI8:function aI8(){},
aI0:function aI0(){},
aI1:function aI1(){},
ekG(d){var w,v,u,t,s,r,q,p=d.h(0,2)
p.toString
w=B.aq(p,null)
p=d.h(0,3)
p.toString
v=B.aq(p,null)
u=d.h(0,1)
if(w===50&&v===50)return"in half"
if(u==null&&d.h(0,4)==null){if(w===7&&v===11)return"7-Eleven"
if(w===1&&v===2)return"half"
if(w<v&&v<=4){p=d.h(0,0)
p.toString
return p}}if(w<=12)t=$.dm6&&v<=12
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
dm7(d){var w,v,u,t=null,s=B.ap(B.ap(d,$.dZs(),A.enm(),t),$.e06(),new A.cG6(),t),r=$.dQv(),q=B.ap(B.ap(B.ap(B.C(s,r,"a hundred"),$.dTv(),new A.cG7(),t),$.dW6(),new A.cG8(),t),$.dWC(),new A.cG9(),t)
for(s=$.dPJ(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.C(q,v.a,v.b)}for(s=$.dY_(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ap(q,u.a,new A.cGa(v),t)}return q},
cG6:function cG6(){},
cG7:function cG7(){},
cG8:function cG8(){},
cG9:function cG9(){},
cGa:function cGa(d){this.a=d},
d_U(d){var w=J.Nb(d)
C.b.ce(w,new A.aIf())
return new B.ar(w,B.axB(),B.A(w).i("ar<1,j>")).a9(0,"|")},
xU(d){return B.b(d,!1,!1,!1)},
d_V(d){var w=B.b("\\s+",!0,!1,!1),v=B.C(d.toLowerCase(),w," ")
w=D.zM.h(0,v)
return w==null?$.ayi().h(0,v):w},
dcy(d){var w,v,u
if(d==null)return null
w=C.c.bZ(d.toLowerCase(),B.b("[\\s-]",!0,!1,!1))
v=D.qE.h(0,C.b.gE(w))
v.toString
if(w.length<2)return v
u=D.qE.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
dcw(d){var w=B.dm(C.c.F(B.C(d,",","")," ","."))
return C.h.a4((w==null?0:w)*100)},
e5N(d){var w,v,u,t=$.doO().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.Fp(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.d_V(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1,!1)
w=w[1]
w.toString
return new B.Zu(u.b.test(w),v)},
dcx(d,e){var w=C.e.S(d,100)===0&&!E.d4D(E.xc(e).a)?0:2
return C.h.ap(d/100,w)+" dollars"},
e5O(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.ap(d,$.doU(),new A.aIm(),t)
s.a=q
q=B.ap(q,$.doP(),new A.aIn(),t)
s.a=q
w=new A.aIt(r)
q=B.ap(B.ap(q,$.d61(),new A.aIo(w),t),$.doN(),new A.aIp(w),t)
s.a=q
q=B.ap(q,$.d62(),new A.aIq(s,r),t)
s.a=q
q=B.ap(q,$.doQ(),new A.aIr(r),t)
s.a=q
v=$.doR().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.Fp(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.d_V(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.b.aN(r,new A.aIs()))return t
return new A.aIe(s.a,r)},
e5M(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bj(w,0,v),t=J.a0(u.a),u=u.b,s=new B.bR(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a5(B.aW())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bj(d,0,v),t=J.a0(v.a),v=v.b,s=new B.bR(t,v),r=J.am(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a5(B.aW())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bO(e.b,new A.aIh())
m=B.x(w,w.$ti.i("w.E"))
if(C.b.cc(m,0,new A.aIi(),x.S)===C.b.gW(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.b.gW(u).a},
aIe:function aIe(d,e){this.a=d
this.b=e},
aIf:function aIf(){},
aIm:function aIm(){},
aIn:function aIn(){},
aIt:function aIt(d){this.a=d},
aIo:function aIo(d){this.a=d},
aIp:function aIp(d){this.a=d},
aIq:function aIq(d,e){this.a=d
this.b=e},
aIr:function aIr(d){this.a=d},
aIs:function aIs(){},
aIj:function aIj(d){this.a=d},
aIk:function aIk(d){this.a=d},
aIl:function aIl(){},
aIg:function aIg(d){this.a=d},
aIh:function aIh(){},
aIi:function aIi(){},
A1(d,e,f,g){return new A.arW(d,e,f,g,B.c([],x.R),B.H(x.a))},
A2(d){return B.b(d,!1,!1,!1)},
eeC(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a2||u===D.c0||v.c==="and")return!1
if(u===D.am){v=$.jd().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
d3a(d){return C.c.T(new B.ar(B.c(d.b.split(" "),x.s),new A.c7r(),x.C).a9(0," "))},
Mj(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.jd().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
edl(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bX(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1,!1),new A.bJs())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1,!1).q(c5.gc5())
if(w!=null){v=B.aD(J.bO(c4.b,new A.bJt(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bO(u,new A.bJu())
s=B.x(t,t.$ti.i("w.E"))
if(s.length===0)return!1
A.edn(c4,c5,s)
t=c5.gc5()
r=B.b(" [.,](?= |$)",!0,!1,!1)
q=C.c.T(C.c.F(B.C(t,r,""),$.d8w(),""))
t=c5.a
r=B.A(t).i("n<1>")
p=B.x(new B.n(t,new A.bJF(),r),r.i("w.E"))
t=B.A(s).i("n<1>")
o=B.aD(new B.n(s,new A.bJN(),t))
if(o==null)o=C.b.gG(s)
r=c5.a
n=new A.zJ(c4,u,r,"!!",!1)
m=new A.bJV(n)
l=new A.bJU(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.b.gG(r).a===D.am){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.am)r.push(g)}f=c4.a.pt(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.di(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.A(u))
e.pop()
C.b.cM(e,new A.bJO())
c4.a9t(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1,!1)
r=r.b.test(q)}if(r){d=c4.fj(p[p.length-2],n.mr(o))
a0=c4.fj(C.b.gG(p),n.mr(o))
if(d+a0===Math.abs(o.a)){v=o.aT()
v.db=null
v.bu(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bJP(d))}}if(A.edk(c4,c5.gc5(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.edm(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.b.gW(p)
a2=new A.bJW(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bJQ(a2))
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
return l.$2(B.c([o],x.R),new A.bJR(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fj(a1,D.cs)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bJS(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fj(a1,D.cs)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bJT(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.b.kS(c5.a,new A.bJv())
a7=n.ZJ("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.c.a8(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.b.C(c4.f,u)
return!0}}a8=c4.fj(a1,D.cs)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bJw(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fj(a1,D.cs)
return l.$2(B.c([o],x.R),new A.bJx(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bJy(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bJz(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1,!1)
if(t.b.test(q)&&c4.fj(a1,D.cs)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bJA(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.aq(u,c3)
u=B.b("minus|less",!0,!1,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bJB(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.aq(t,c3)
u=m.$1(C.c.R(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bJC(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.aq(u,c3)
return l.$2(B.c([o],x.R),new A.bJD(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bJE(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bJG(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bJX().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fj(a1,D.cs)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bJH(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1,!1)
r=n.rV(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.Mj(t)
r=B.c([a1,D.an7,D.an4],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.am){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zJ(c4,u,r,"",!1).ZJ(new A.qn(r).gc5(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.b.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1,!1)
b7=r.b.test(q)
if(b7){v=B.aD(new B.n(s,new A.bJI(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bJJ(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aD(new B.n(s,new A.bJK(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bJL(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.b.bp(c5.a,a1)
t=new A.qn(C.b.b1(c5.a,b9,c0)).gc5()
j=B.b("(?:^| )[.,](?= |$)",!0,!1,!1)
t=B.C(t,j,"")
j=$.d8w()
c1=C.c.T(B.h9(t,j,"",0))
c2=new A.zJ(c4,u,c5.a,"!!",!1).rV(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.n(0,C.b.gW(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("bb<1>")
u=B.x(new B.bb(b8,u),u.i("w.E"))
return l.$2(u,new A.bJM(c4,b8,n))}return!1},
edn(d,e,f){var w,v,u,t,s,r,q,p=new A.bKo(f)
e.bX(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1,!1),new A.bKg(d,p))
e.bX(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1,!1),new A.bKh(d,p))
w=B.A(f).i("n<1>")
v=B.x(new B.n(f,new A.bKi(),w),w.i("w.E"))
w=!1
if(v.length===1)if(C.b.gW(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1,!1)
u=e.gc5()
w=w.b.test(u)}if(w){t=C.b.dm(e.a,new A.bKj())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a2)++t
w=B.c([D.an6],x.U)
C.b.C(w,C.b.dL(e.a,t))
w.push(D.Gi)
for(u=C.b.gW(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.p3(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bX(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1,!1),new A.bKk(f))
e.bX(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1,!1),new A.bKl())
e.bX(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1,!1),new A.bKm(f))
e.bX(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1,!1),new A.bKn())},
edk(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bJr(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bJa())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bJb())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bJc())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1,!1).q(a7)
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
return b1.$2(B.c([p,o],x.R),new A.bJj(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1,!1)
if(a4.b.test(a7)){for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1,!1)
if(!a4.b.test(a7))return!1
v=B.aD(J.bO(a5.b,new A.bJk(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bJl(a5,a8,b0))}if(a4!==1)return!1
n=C.b.gW(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bJm(a5,n,b0))}a4=$.dIp()
if(a4.b.test(a7)&&a5.fj(n,D.cs)<Math.abs(a9.a))return!0
a4=J.bO(a5.b,new A.bJn())
l=B.x(a4,a4.$ti.i("w.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1,!1)
a4=a4.b.test(a7)&&C.b.cc(l,0,new A.bJo(),x.S)===a5.fj(n,D.cs)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1,!1)
if(a4.b.test(a7)&&a5.fj(n,b0.mr(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fj(n,b0.mr(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bJp(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bJq(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fj(n,D.cs)
if(i&&C.b.B(l,new A.bJd(k)))return!1
return b1.$2(l,new A.bJe(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bJf(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bJg(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fj(n,b0.mr(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bJh(k,f))}k=a5.fj(n,D.cs)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a3(new B.i9(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bJi(a7,k,e))},
edm(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gj9()
u=a0.b[1]
u.toString
w=v.nE(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bJY(),B.A(a4).i("n<1>")),new A.bJZ(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1,!1).q(a2)!=null){t=C.b.hW(a3.a,new A.bK_())
v=B.c([],x.U)
for(u=a3.a,u=B.be(u,t+1,null,B.A(u).c),s=u.$ti,u=new B.b2(u,u.gt(0),s.i("b2<aN.E>")),s=s.i("aN.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.am)v.push(r)}q=a1.a.pt(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aT()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fE(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1,!1)
if(v.b.test(a2)){v=a6.rV(a2)
o=v==null?null:B.aD(v.a)
v=B.x(a3.a,x.F)
n=new A.qn(v)
v=a1.d
A.a2Z(n,v,!1)
u=n.a
m=B.a3(new B.n(u,new A.bK3(),B.A(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aT()
u.db=null
u.p7(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bK4())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1,!1)
v=v.b.test(a2)?new B.n(a4,new A.bK5(),B.A(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bK6())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rV(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bK7())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rV(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bK8())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1,!1)
if(v.b.test(a2)&&h.z!=null&&C.b.gG(a4).z==null)return a7.$2(B.c([C.b.gG(a4)],x.R),new A.bK9(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1,!1).q(a2)
if(g!=null&&C.b.aN(a4,new A.bKa())){f=C.b.cc(a4,0,new A.bK0(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bK1(a4,f,C.c.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.b.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bK2(e,Math.abs(u),Math.abs(v)))}return!1},
edo(d,e){var w,v,u=new A.bKG(),t=new A.bKH(d,e)
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bKu())
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bKv())
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1,!1),new A.bKw(u,t))
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1,!1),new A.bKy(t,u))
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1,!1),new A.bKz(t,d,u))
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1,!1),new A.bKA(u,t))
e.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1,!1),new A.bKB(u,d))
e.bX(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1,!1),new A.bKC(u,t))
w=e.a
if(new B.n(w,new A.bKD(),B.A(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1,!1)
v=e.gc5()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bX(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1,!1),new A.bKE(w))
w=w.a
if(w!=null){e.bX(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1,!1),new A.bKF(t,d,w,u))
e.bX(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1,!1),new A.bKx())}}},
e5X(d,e){var w=x.N,v=x.v
return new A.GW(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
lt(d){return d.length===0?d:d[0].toUpperCase()+C.c.a8(d,1)},
e5Z(d){var w,v,u,t,s,r=A.d_(d)
A.a2Z(r,new B.a_(Date.now(),0,!1),!1)
w=A.GQ(A.di(r.a),r.a)
if(w!=null)return B.c([C.c.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.v7(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.be(v,0,B.d4(3,"count",x.S),x.N).dD(0)},
e6_(d){var w=A.d_(d).a,v=A.GQ(A.di(w),w),u=v==null?null:B.a3(v.e.a)
return u==null?"":$.AG().h(0,u).a},
d_Y(d,e){if(e!=null&&A.xT(e.b)===A.xT(d.c))return""
return A.lt(B.C(d.d,"_"," "))},
v7(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.am){t=u.c
s=$.jd().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e5Y(d){var w=B.A(d).i("n<1>")
w=B.Jo(new B.n(d,new A.aJ2(),w),3,w.i("w.E"))
w=B.is(w,new A.aJ3(),B.G(w).i("w.E"),x.N).a9(0," ")
return A.lt(B.C(w,"_"," "))},
arW:function arW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c8J:function c8J(d){this.a=d},
c8H:function c8H(d){this.a=d},
c8I:function c8I(){},
c8K:function c8K(){},
c8D:function c8D(d){this.a=d},
c8E:function c8E(){},
c8C:function c8C(d,e){this.a=d
this.b=e},
c8A:function c8A(){},
c8F:function c8F(){},
c8G:function c8G(d){this.a=d},
c8B:function c8B(d){this.a=d},
c9v:function c9v(d){this.a=d},
c9w:function c9w(){},
c9k:function c9k(d){this.a=d},
c9l:function c9l(){},
c9p:function c9p(){},
c9r:function c9r(){},
c9s:function c9s(){},
c7p:function c7p(){},
c7q:function c7q(){},
c9y:function c9y(){},
c9z:function c9z(){},
c9A:function c9A(){},
c9B:function c9B(){},
c9C:function c9C(d){this.a=d},
c6g:function c6g(){},
c6h:function c6h(){},
c7z:function c7z(){},
c7A:function c7A(){},
c7x:function c7x(){},
c7B:function c7B(){},
c7D:function c7D(d){this.a=d},
c7E:function c7E(){},
c7F:function c7F(){},
c7G:function c7G(d){this.a=d},
c7s:function c7s(){},
c7t:function c7t(){},
c7u:function c7u(){},
c7v:function c7v(){},
c7w:function c7w(){},
c86:function c86(d,e,f){this.a=d
this.b=e
this.c=f},
c84:function c84(d){this.a=d},
c8v:function c8v(d){this.a=d},
c8t:function c8t(){},
c8u:function c8u(){},
c8w:function c8w(){},
c8x:function c8x(d){this.a=d},
c8s:function c8s(){},
c8y:function c8y(){},
c8z:function c8z(){},
c7S:function c7S(){},
c7T:function c7T(){},
c7L:function c7L(){},
c7M:function c7M(){},
c7U:function c7U(){},
c80:function c80(){},
c82:function c82(){},
c7O:function c7O(){},
c7Q:function c7Q(d,e,f){this.a=d
this.b=e
this.c=f},
c7R:function c7R(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c7V:function c7V(d){this.a=d},
c7W:function c7W(){},
c7X:function c7X(){},
c7h:function c7h(){},
c7i:function c7i(){},
c7g:function c7g(){},
c7j:function c7j(){},
c7f:function c7f(){},
c7k:function c7k(){},
c7e:function c7e(){},
c6y:function c6y(d){this.a=d},
c6z:function c6z(){},
c6A:function c6A(d){this.a=d},
c6L:function c6L(){},
c6M:function c6M(){},
c6N:function c6N(){},
c6O:function c6O(){},
c6Q:function c6Q(d){this.a=d},
c6x:function c6x(){},
c6P:function c6P(){},
c6R:function c6R(){},
c8h:function c8h(){},
c8i:function c8i(){},
c8j:function c8j(){},
c8k:function c8k(){},
c6k:function c6k(d){this.a=d},
c6l:function c6l(){},
c6m:function c6m(){},
c6o:function c6o(){},
c6p:function c6p(d){this.a=d},
c7r:function c7r(){},
c8X:function c8X(){},
c8Y:function c8Y(){},
c8Z:function c8Z(){},
c8M:function c8M(d){this.a=d},
c8N:function c8N(d){this.a=d},
c8O:function c8O(){},
c8V:function c8V(){},
c8W:function c8W(){},
c8P:function c8P(){},
c8Q:function c8Q(){},
c8R:function c8R(){},
c8S:function c8S(){},
c8T:function c8T(){},
c8U:function c8U(){},
c8L:function c8L(d){this.a=d},
c6w:function c6w(d){this.a=d},
c7_:function c7_(){},
c70:function c70(){},
c71:function c71(){},
c76:function c76(){},
c77:function c77(){},
c78:function c78(){},
c79:function c79(d){this.a=d},
c7a:function c7a(){},
c92:function c92(){},
c93:function c93(){},
c8f:function c8f(){},
c9f:function c9f(d){this.a=d},
c9g:function c9g(d,e,f){this.a=d
this.b=e
this.c=f},
c9i:function c9i(d){this.a=d},
c94:function c94(){},
c95:function c95(d){this.a=d},
c96:function c96(d){this.a=d},
c97:function c97(d){this.a=d},
c98:function c98(d){this.a=d},
kD:function kD(d,e){this.a=d
this.b=e},
zJ:function zJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bHa:function bHa(){},
bGy:function bGy(){},
bGz:function bGz(d){this.a=d},
bGA:function bGA(){},
bGB:function bGB(){},
bGC:function bGC(d){this.a=d},
bGD:function bGD(){},
bGP:function bGP(){},
bGQ:function bGQ(){},
bGR:function bGR(){},
bH1:function bH1(){},
bH2:function bH2(){},
bH3:function bH3(){},
bH4:function bH4(){},
bH5:function bH5(d){this.a=d},
bH6:function bH6(d){this.a=d},
bH7:function bH7(d){this.a=d},
bH8:function bH8(){},
bGS:function bGS(){},
bGx:function bGx(){},
bGb:function bGb(){},
bGc:function bGc(){},
bGd:function bGd(){},
bGn:function bGn(){},
bGo:function bGo(){},
bGp:function bGp(){},
bGq:function bGq(){},
bGr:function bGr(){},
bGs:function bGs(){},
bGt:function bGt(){},
bGL:function bGL(){},
bGM:function bGM(){},
bJs:function bJs(){},
bJt:function bJt(d){this.a=d},
bJu:function bJu(){},
bJF:function bJF(){},
bJN:function bJN(){},
bJV:function bJV(d){this.a=d},
bJX:function bJX(){},
bJU:function bJU(d,e){this.a=d
this.b=e},
bJO:function bJO(){},
bJP:function bJP(d){this.a=d},
bJW:function bJW(d,e,f){this.a=d
this.b=e
this.c=f},
bJQ:function bJQ(d){this.a=d},
bJR:function bJR(d,e,f){this.a=d
this.b=e
this.c=f},
bJS:function bJS(d){this.a=d},
bJT:function bJT(d){this.a=d},
bJv:function bJv(){},
bJw:function bJw(d){this.a=d},
bJx:function bJx(d){this.a=d},
bJy:function bJy(d){this.a=d},
bJz:function bJz(d){this.a=d},
bJA:function bJA(d,e){this.a=d
this.b=e},
bJB:function bJB(d,e,f){this.a=d
this.b=e
this.c=f},
bJC:function bJC(d){this.a=d},
bJD:function bJD(d){this.a=d},
bJE:function bJE(d){this.a=d},
bJG:function bJG(d){this.a=d},
bJH:function bJH(d){this.a=d},
bJI:function bJI(d,e,f){this.a=d
this.b=e
this.c=f},
bJJ:function bJJ(d,e,f){this.a=d
this.b=e
this.c=f},
bJK:function bJK(d){this.a=d},
bJL:function bJL(d){this.a=d},
bJM:function bJM(d,e,f){this.a=d
this.b=e
this.c=f},
bKo:function bKo(d){this.a=d},
bKg:function bKg(d,e){this.a=d
this.b=e},
bKe:function bKe(){},
bKf:function bKf(d,e){this.a=d
this.b=e},
bKh:function bKh(d,e){this.a=d
this.b=e},
bKd:function bKd(d){this.a=d},
bKi:function bKi(){},
bKj:function bKj(){},
bKk:function bKk(d){this.a=d},
bKl:function bKl(){},
bKm:function bKm(d){this.a=d},
bKc:function bKc(d){this.a=d},
bKn:function bKn(){},
bKb:function bKb(){},
bJr:function bJr(d){this.a=d},
bJa:function bJa(){},
bJb:function bJb(){},
bJc:function bJc(){},
bJj:function bJj(d,e,f){this.a=d
this.b=e
this.c=f},
bJk:function bJk(d,e,f){this.a=d
this.b=e
this.c=f},
bJl:function bJl(d,e,f){this.a=d
this.b=e
this.c=f},
bJm:function bJm(d,e,f){this.a=d
this.b=e
this.c=f},
bJn:function bJn(){},
bJo:function bJo(){},
bJp:function bJp(d){this.a=d},
bJq:function bJq(d){this.a=d},
bJd:function bJd(d){this.a=d},
bJe:function bJe(d,e){this.a=d
this.b=e},
bJf:function bJf(d){this.a=d},
bJg:function bJg(d){this.a=d},
bJh:function bJh(d,e){this.a=d
this.b=e},
bJi:function bJi(d,e,f){this.a=d
this.b=e
this.c=f},
bJY:function bJY(){},
bJZ:function bJZ(d){this.a=d},
bK_:function bK_(){},
bK3:function bK3(){},
bK4:function bK4(){},
bK5:function bK5(){},
bK6:function bK6(){},
bK7:function bK7(){},
bK8:function bK8(){},
bK9:function bK9(d){this.a=d},
bKa:function bKa(){},
bK0:function bK0(){},
bK1:function bK1(d,e,f){this.a=d
this.b=e
this.c=f},
bK2:function bK2(d,e,f){this.a=d
this.b=e
this.c=f},
bKG:function bKG(){},
bKH:function bKH(d,e){this.a=d
this.b=e},
bKI:function bKI(){},
bKu:function bKu(){},
bKv:function bKv(){},
bKw:function bKw(d,e){this.a=d
this.b=e},
bKy:function bKy(d,e){this.a=d
this.b=e},
bKz:function bKz(d,e,f){this.a=d
this.b=e
this.c=f},
bKt:function bKt(){},
bKA:function bKA(d,e){this.a=d
this.b=e},
bKs:function bKs(){},
bKB:function bKB(d,e){this.a=d
this.b=e},
bKr:function bKr(){},
bKC:function bKC(d,e){this.a=d
this.b=e},
bKq:function bKq(){},
bKD:function bKD(){},
bKE:function bKE(d){this.a=d},
bKp:function bKp(){},
bKF:function bKF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bKx:function bKx(){},
GW:function GW(d,e,f,g,h,i,j){var _=this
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
aJd:function aJd(){},
aJe:function aJe(){},
aJk:function aJk(){},
aJ7:function aJ7(d){this.a=d},
aJ8:function aJ8(d,e){this.a=d
this.b=e},
aJ5:function aJ5(d){this.a=d},
aJ4:function aJ4(d){this.a=d},
aJ6:function aJ6(){},
aJf:function aJf(){},
aJg:function aJg(){},
aJ9:function aJ9(){},
aJl:function aJl(){},
aJm:function aJm(){},
aJi:function aJi(d){this.a=d},
aJj:function aJj(d,e){this.a=d
this.b=e},
aJh:function aJh(){},
aJa:function aJa(){},
aJb:function aJb(){},
aJc:function aJc(d){this.a=d},
aJ2:function aJ2(){},
aJ3:function aJ3(){},
bVQ(d,e){var w,v,u=A.di(A.d_(d).a),t=A.di(A.d_(e).a),s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.H(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.p)(u),++v)s.C(0,u[v].e.a)
if(!C.b.B(t,new A.bVR(s)))s=s.j(0,"home")&&C.b.B(t,new A.bVS())
else s=!0
return s},
edK(d){var w=B.b("\\d",!1,!1,!1)
return w.b.test(d)&&C.b.B(A.di(A.d_(d).a),new A.bVN())},
dhV(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
edM(d,e){var w,v,u,t=B.C(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.b("\\d",!1,!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.d8F()
if(w.b.test(t)){if(e!=null){w=B.b("\\b(?:the|my|a|of)\\W*$",!1,!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dIG()
if(w.b.test(t))return e!=null
w=$.d8E()
if(w.b.test(t)){w=$.ayO()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.d2W(t)
u=A.dhV(e)
w=!1
if(v!=null)if(A.di(A.d_(v).a).length!==0)w=u==null||u.length===0||!A.bVQ(u,v)
return w},
edL(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.d8F()
if(u.b.test(w))return A.edK(v)?null:d+" "+e
u=B.b("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1,!1)
if(!u.b.test(w)){u=B.b("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.b("\\d",!1,!1,!1)
if(u.b.test(v)){u=B.b("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1,!1)
u=A.di(A.d_(B.C(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
dhW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.C(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dID().q(g).b[0]
v=w.length
if(v!==0){u=A.dhW(C.c.a8(g,v))
return u==null?h:w+u}t=$.d2X
if(t==="")t=h
v=!1
if($.dhX){s=$.ayN()
if(s.b.test(g)){v=$.ayO()
v=!v.b.test(g)}}if(v){r=$.dIC().q(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.b("\\d",!1,!1,!1)
if(!v.b.test(g))return h
v=$.dIL()
s=C.c.F(g,v," ")
q=B.b("\\byet\\b(?=.*\\d)",!1,!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dIK(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dIH()
if(B.et(p,n,0))break
p=B.Ay(p,q.a,new A.bWH(s),0)}if(p!==g){v=B.b("\\s+",!1,!1,!1)
return C.c.T(B.C(p,v," "))}v=$.dIB()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dIF().q(p)
if(m!=null){s=m.b
q=s[2]
q.toString
q=A.bv(q)
s=s[3]
s.toString
s=q>A.bv(s)}else s=!1
if(s){v=m.b
s=v[2]
s.toString
s=A.bv(s)
q=v[3]
q.toString
q=A.bv(q)
return B.e(v[1])+C.h.ap(s-q,2)}for(s=$.dIJ(),o=0;o<51;++o){q=s[o]
r=q.a.q(p)
if(r!=null){n=$.ayO()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.bZ(p,B.b("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1,!1))
s=l.length
if(s>1&&s<5&&C.b.aN(l,new A.bWI())){for(k=1;k<l.length;++k){v=B.b("^(?:the|my) ",!1,!1,!1)
s=l[k]
if(v.b.test(s)&&A.aos(l[k])==null&&A.aos(l[k-1])!=null)l[k]="returned "+l[k]}v=B.c([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o)v.push(A.aos(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bVQ(l[s],l[k])}else s=!1
if(s)return h}v=B.c([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o){j=l[o]
q=A.aos(j)
v.push(q==null?j:q)}return C.b.a9(v,", ")===C.b.a9(l,", ")?h:C.b.a9(v,", ")}i=A.aos(p)
if(i!=null&&v&&A.bVQ(t,i))return h
return i},
aos(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.ayO(),h=B.b("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1,!1)
h=B.C(d,h," ")
if(i.b.test(h))return j
i=$.d8E()
w=i.b.test(d)
i=$.dIM()
v=i.b.test(d)
i=$.dIx()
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
d=C.c.A(C.c.F(C.c.F(d,B.b("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1,!1),""),B.b("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1,!1),""),$.dIz(),new A.bVO())
i=new A.bVP()
s=$.dII().q(d)
h=!1
if(s!=null){t=$.ayN()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.aq(t,j))/100
o=C.c.dh(d,h.index,q.gbm()," ")}else{n=$.dIE().q(d)
h=!1
if(n!=null){h=$.ayN()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.dh(d,h.index,q.gbm()," "+B.e(h[2])+" ")}else{h=$.cZg().b5(0,d)
l=B.x(h,B.G(h).i("w.E"))
if(l.length!==1)return j
q=C.b.gW(l)
h=q.b
t=h.index
if(A.di(A.d_(C.c.R(d,0,t)).a).length!==0&&A.di(A.d_(C.c.a8(d,q.gbm())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.dh(d,t,q.gbm()," ")
if(p===C.h.hG(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.d2W(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.d2W(o)
return k==null?j:"refund "+k+" "+C.h.ap(p,2)},
d2W(d){var w,v=$.dIy(),u=v.q(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.C(d,v," ")
u=$.dIN()
v=B.C(v,u," ")
u=B.b("[^a-z&' -]",!1,!1,!1)
v=B.C(v,u," ")
u=B.b("\\s+",!1,!1,!1)
w=C.c.T(B.C(v,u," "))
return w.split(" ").length>5?null:C.c.T(w+" "+t)},
edN(d){var w,v=null,u=$.dIS().b5(0,d),t=B.x(u,B.G(u).i("w.E"))
if(t.length===1){u=$.dIR()
u=u.b.test(d)}else u=!1
if(u)return C.b.gW(t).b[0]
if(t.length===1){u=$.dIQ()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dIP().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.FC().ac(w))return v
u=$.dIT()
if(!u.b.test(d)&&A.di(A.d_(d).a).length!==0)return v
return A.dhZ(C.c.dh(d,C.b.gW(t).b.index,C.b.gW(t).gbm()," "))?C.b.gW(t).b[0]:v},
dhZ(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1,!1).b5(0,d),w=new B.dC(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.C(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eQk.j(0,r[1])?1:0
r=B.be(r,s,null,x.N)
w=$.dIU()
return r.aN(0,w.gb8(w))},
ee0(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.bZ(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1,!1)
t=q[2]
t.toString
t=u.b5(0,t)
t=new B.dC(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.b.a9(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.b.aN(w,A.enn())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bj(w,0,x.N),u=J.a0(p.a),p=p.b,t=new B.bR(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a5(B.aW())
q.push(r.b+" "+v[r.a])}return C.b.a9(q,", ")},
di8(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.Xm.h(0,C.c.R(u,0,2))
if(t==null){w=D.Xm.h(0,u[0])
w.toString
t=w}v=D.dLb.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
ee1(d,e){var w,v=$.dKo().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eNk.j(0,w)&&J.a3V(d,new A.c07(w))},
di6(d,e){return C.b.B(d.a,new A.c_Q(e))},
di7(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bv(v)
break A}return w},
bv(d){var w=B.b("[^\\d.]",!1,!1,!1)
w=B.dm(B.C(d,w,""))
return w==null?0:w},
ee3(d,e){var w=new A.c12(),v=new A.c11(w),u=d+" "+e,t=$.d8M(),s=!1
if(t.b.test(u)){t=$.lk()
if(!t.b.test(u)){t=$.dKD()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lk()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.ee4(d,e,u,w,v)},
ee4(d,e,f,g,h){var w=$.dM4()
if(w.b.test(d)){w=$.dMp()
w=!w.b.test(e)}else w=!1
$.ul=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.ul=!1}},
ee2(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c10(),j=$.dJO().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dJM().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1,!1)
t=u[2]
s=t
s.toString
t=C.c.a8(d,C.c.bp(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iS(v)}v=u[4]
v.toString
v=A.bv(v)
return k.$2(w,v*(r?q:1))}p=$.dKb().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bv(v)/2)}o=$.dKL().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b5(0,B.C(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bv(v)*(q+1))}n=$.dLP().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bv(v))}m=$.dJr().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bv(v))}l=$.dJS().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bv(v)
k=k[2]
k.toString
k=v<A.bv(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
dia(d,e){var w,v,u,t,s=B.aD(d),r=s==null||!s.e?null:$.dLE().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.aq(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.dh(e,0,r.gbm(),B.e(v[1])+B.e(v[2])+".00"):e},
EA(d){var w,v,u,t,s,r,q
d=C.c.A(C.c.A(C.c.A(C.c.A(d,$.dMw(),new A.c08()),$.dJe(),new A.c09()),$.dJ3(),new A.c0a()),$.dJY(),new A.c0b())
w=$.ul?null:A.dhW(d)
if(w!=null)return w
v=$.ul?null:A.ES(d)
u=A.di9(v==null?d:v)
if(u!==d)return u
t=$.d63().q(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.a8(d,s.length)
q=A.di9(r)
return q===r?u:s+q},
di9(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.aug(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(A.dm7(d),$.dJx(),new A.c0c()),$.dJu(),""),$.dJf(),""),$.dJb(),new A.c0d()),$.dKC(),""),$.dMl(),new A.c0e()),$.dMo(),new A.c0p()),$.dK9(),new A.c0A()),$.dKN(),new A.c0L()),$.dLC(),new A.c0W()),$.dMg(),new A.c0X()),$.dLF(),new A.c0Y()),$.dJk(),new A.c0Z()),$.dK2(),new A.c1_()),$.dMj(),new A.c0f()),$.dJQ(),new A.c0g()),$.dKv(),""),$.dJg(),new A.c0h()),$.dM9(),new A.c0i()),$.dMn(),new A.c0j()),$.dKi(),""),$.dMk(),""),$.dK0(),new A.c0k()),$.dKl(),""),$.dLy(),new A.c0l()),$.dMv(),new A.c0m()),$.dKF(),"create it"),$.dJC(),new A.c0n()),$.dLX(),new A.c0o()),$.dL4(),new A.c0q()),$.dMm(),new A.c0r())),j=$.dJt().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.C("make those "+w+" into one","  "," ")}k=C.c.A(k,$.dK4(),new A.c0s())
v=$.dMK().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.di(A.d_(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.di7(u)
t=w[3]
t.toString
s=u-A.bv(t)
if(s>0)k=B.e(w[1])+" "+C.h.ap(s,2)}r=$.dM6().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dLG().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.di(A.d_(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dJF().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.F(A.ee2(C.c.A(k,$.dK1(),new A.c0t())),$.dKW(),""),$.dJX(),"on the 1st"),$.dLR(),new A.c0u()),$.dLq(),new A.c0v()),$.dKn(),new A.c0w()),$.dLj(),new A.c0x()),$.dJD(),new A.c0y()),$.dKx(),new A.c0z()),$.dML(),new A.c0B()),$.dLu(),new A.c0C()),$.dL_(),new A.c0D()),$.dMz(),new A.c0E()),$.dKH(),new A.c0F())
u=$.dKA()
w=C.c.A(C.c.A(C.c.A(B.ap(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(B.ap(C.c.F(C.c.F(C.c.A(B.C(w,u,""),$.dME(),new A.c0G()),$.dJ9(),""),$.dLw(),"gas "),$.dKX(),new A.c0H(),null),$.dKw(),new A.c0I()),$.dLZ(),"split it "),$.dJl(),"between "),$.dLT(),new A.c0J()),$.dJR(),"split it in half"),$.dKk(),new A.c0K()),$.dKM(),A.eno()),$.dJN(),new A.c0M()),$.dJ5(),new A.c0N()),$.dJv(),new A.c0O()),$.dKc(),new A.c0P(),null),$.dLY(),new A.c0Q()),$.dMh(),new A.c0R()),$.dMd(),new A.c0S())
u=$.dMD()
w=B.C(w,u,"last Saturday")
u=$.dMC()
k=C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(B.C(w,u,"weekly shop"),$.dJj(),"refund for bottles"),$.dKt(),"every month on the 31st"),$.dLc(),new A.c0T()),$.dJo(),"cashback"),$.dK7(),new A.c0U()),$.dM_(),new A.c0V())
if(!$.ul)k=A.apo(k)
o=$.dKS().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dJi().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dLJ().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.di(A.d_(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ap(A.bv(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
apo(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.c06(),b3=$.dLh().q(b4)
if(b3==null)b3=$.dL7().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.di(A.d_(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jv(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jv(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dJL().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.di(A.d_(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jv(v,w)/2)}r=$.dLS().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jv(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iS(w))}p=$.dLn().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jv(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.apn(w))/100)}o=$.dLp().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jv(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.apn(w))/100)}n=$.dJn().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bv(v)
u=w[1]
u.toString
t=v-A.bv(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dKf().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bv(v)
u=w[3]
u.toString
t=v-A.bv(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dLf().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bv(v)
v=t>0?t:A.apn(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jv(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jv(v,w))}k=$.dLQ().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dK8().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bv(v)
u=w[2]
u.toString
t=v-A.bv(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dJp().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bv(v)
u=w[3]
u.toString
t=v-A.bv(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dLL().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dKd().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dM0().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jv(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iS(w))}e=$.dJZ().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jv(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jv(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dKe().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jv(v,w)/2)}a0=$.dLd().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jv(v,q)
w=D.kJ.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dL0().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jv(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.apn(w))/100)}a3=$.dL1().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jv(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.apn(w))/100)}a4=$.dKY().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jv(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jv(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dLi(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.c05(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jv(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jv(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.b_(a8,null)
a8=b0==null?D.Xg.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kJ.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.ePA.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dKZ().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.di(A.d_(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jv(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jv(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.ES(b4)
return w==null?b4:w},
Zc(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1,!1).b5(0,d),w=new B.dC(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cH(t))}return s},
c13(d,e){var w,v,u,t,s,r,q=$.dIA()
if(q.b.test(d)){q=$.cZg()
q=q.b.test(e)&&A.di(A.d_(e).a).length!==0}else q=!1
if(q)return!1
w=$.ul
$.d3e=$.ul=!0
q=d+" "+e
v=A.EA(q)
u=A.apo(v)
t=A.apo(A.EA(d))
s=A.apo(A.EA(e))
$.ul=w
$.d3e=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.eeR(d,e))return!0
r=A.Zc(q)
return r.OQ(A.Zc(t))&&r.OQ(A.Zc(s))&&!r.OQ(A.Zc(u))},
apn(d){var w=B.b_(d,null)
if(w==null)w=D.dMH.h(0,d.toLowerCase())
return w==null?0:w},
jv(d,e){var w=A.bv(e),v=A.di(A.d_(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.b.gG(v).e.b*12?w/100:w},
edZ(d){return A.di(A.d_(d).a).length!==0},
ee_(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d8M().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.c.bZ(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
w=B.A(k8).i("n<1>")
v=B.x(new B.n(k8,new A.c_R(),w),w.i("w.E"))
if(v.length>1){u=B.c([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.p)(v),++s,t=q){r=l1.aX(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.b.C(q,p)
C.b.C(u,p)}l0.bj=l0.ba=l0.bB=""
return new B.I(t,u,F.aP)}}k8=B.c([],x.R)
for(w=J.aX(l2),q=w.gI(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.c04(l0,l2)
m=$.dLv().q(l3)
l=m==null?k4:l1.r4("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aZ(l2,new A.c_S())
k=B.aD(new B.n(q,new A.c_T(l),q.$ti.i("n<w.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a4(A.bv(k8)*100))}}q=$.dKp()
if(q.b.test(l3)){j=B.aD(w.aZ(l2,new A.c_V()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.aL([j],x.a))}i=B.aD(l2)
h=B.aD(l0.nq)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.nq.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1,!1)
o=l0.hS
if(!p.b.test(o)){q=$.dJa()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aT()
i.c=h.c
i.b=h.b
l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.aL([i],x.a))}g=B.aD(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dKu().q(l3)
if(f==null)f=$.d8I().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bv(p)*100
q=p}else q=!1
if(q)l0.bH="minus "+B.e(f.b[1])
q=$.dMc().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dMq()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bH="and water bill "+e}q=$.dJ2().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaE(l2))l0.bH="make it "+d
q=$.dM2()
if(q.b.test(l3)){q=B.aD(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bH="monthly"
a0=B.aD(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dJU().q(l3)
q=$.dLk().q(l3)
a2=q==null?k4:q.b[1]
q=$.dIX().q(l3)
a3=q==null?k4:q.b[1]
a4=A.d_(l3).a
if(a4.length===1&&C.b.gW(a4).a===D.a2){q=C.b.gW(a4).e
if((q==null?0:q)>=100){q=C.b.gW(a4).e
q.toString
a5=q}else{q=C.b.gW(a4).d
a5=q}}else a5=0
a6=$.dJ4().q(l3)
q=$.dJw().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dL6()
if(q.b.test(l3))l0.bH="twice"
q=$.dL3()
if(q.b.test(l3))l0.bH=k5
q=$.dLD().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bH="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a4(A.bv(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d8Q().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bv(b0)*100>Math.abs(k.a))l0.bH="make it "+b0
q=$.dLB().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bv(b1)*100<Math.abs(k.a))l0.bH="minus "+b1
q=$.dLW().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iS(b2))
b3=$.dLr().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iS(w)
k8=k8[2]
k8.toString
a9=w*C.h.a4(A.bv(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dLx().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.di6(l1,o)){q=p[2]
q.toString
q=!C.c.aa(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bH="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dMb().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bH="delete "+b6
q=$.dKO().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.di6(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bH="put it under "+B.e(b8)
if(a2!=null&&A.bv(a2)*100<Math.abs(k.a))l0.bH="make it "+a2
if(a3!=null&&A.bv(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a4(A.bv(a3)*100))
l0.bH="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dKr()
p=l0.hS
q=q.b.test(p)&&!l0.lv}if(q){q=a6.b
l0.bH=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a5(a5,100)===C.e.a5(q,100)}else q=!1
if(q)l0.bH="make it "+C.h.ap(a5/100,2)
q=$.dJ8()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.nq.length===0)l0.bH="put it together"
q=$.dLa().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.c.bG(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aT()
k.c=A.lt(b9)
return new B.I(l2,C.j,B.aL([k],x.a))}if(!(a7!=null&&C.b.B(B.c(k.c.toLowerCase().split(" "),x.s),new A.c_W(a7)))){q=$.dK6()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dLN().q(l3)
if(c0!=null)l0.bH="scrap that, "+B.e(c0.b[1])
c1=$.d8K().q(l3)
if(c1!=null){q=c1.b
l0.bH=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.nq.length===0){q=$.d8R().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bH="all "+B.e($.d8R().q(l3).b[1])
if(w.gaE(l2)){q=$.dJd()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dKh().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaE(l2))l0.bH="no "+c2
q=$.dJJ()
if(q.b.test(l3)){q=$.d8H()
p=l0.hS
q=!q.b.test(p)}else q=!1
if(q)l0.bH=k6
q=$.dLo().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d8P()
p=l0.hS
q=q.b.test(p)}else q=!1
if(q)l0.bH=c3+" percent off"
q=$.d8P()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aD(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dL8().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a4(A.bv(c5)*100))
q=$.dLt().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a4(A.bv(c6)*100))}if(k8.length===0)return k4
c7=C.b.gG(k8)
q=$.dJy()
if(q.b.test(l3)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1,!1).b5(0,l3),p=new B.dC(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.aq(c8,k4))}if(B.bj(q,0,x.S).aN(0,new A.c_X(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dMa()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dL9()
p=l0.hS
if(q.b.test(p)){q=$.d68()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dMH().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a4(A.bv(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dLz().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bH="no it was "+d1
q=$.dJc().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bH="put that in a new category "+d2
d3=$.dKa().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bH=k6
d4=$.dMs().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bv(d5)*100<Math.abs(c7.a))l0.bH=d5+" of that was "+d6}q=$.dJH().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bH="minus "+d7
q=$.dJs().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1,!1)
l0.bH=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dKz(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.h9(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bH=B.h9(p,"{2}",q,0)
break}q=$.dKm().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.b.B($.dJq(),new A.c_Y(l3))&&l1.r4(l3)==null))q=e0!=null&&C.h.a4(A.bv(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dKq()
if(!q.b.test(l3)){q=$.dMB()
if(q.b.test(l3)){q=$.dLl()
p=l0.hS
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dKE().q(l3)
e2=$.dMe().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.di8(e1)
else{e2.toString
e3=1-A.di8(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a4(Math.abs(c7.a)*e3))}q=$.dKV().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bH="add a note "+e4
q=$.dLK()
if(q.b.test(l3))l0.bH=k5
e5=new A.c02(k8)
e6=$.dM3().q(l3)
e7=$.dKg().q(l0.hS)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a4(A.bv(q)*100)
p=e7.b[1]
p.toString
p=q*A.iS(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dLV().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a4(A.bv(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d8J().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bH="delete "+B.e(e9.b[1])
f0=$.dK_().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dJB().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aT()
k8=f2.d
f2.d=B.al(B.L(k8),B.U(k8),B.ab(k8)-1,0,0,0,0)
l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.aL([f2],x.a))}}f3=$.dKK().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a4(A.bv(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a4(A.bv(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dM5().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k8,new A.c_Z(C.h.a4(A.bv(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gW(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a4(A.bv(q)*100))}}f6=$.dMu().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.bv(k8)*100))}}f7=$.dMf().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a4(A.bv(q)*100))}}if(k8.length===2){q=$.dMy()
q=q.b.test(l3)}else q=!1
if(q)l0.bH=k7
f8=$.dJI().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bH="delete "+B.e(b5.b[1])
f9=$.dJG().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.di(A.d_(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bH="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dMA().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a4(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a4(g1/A.iS(g0)))
g2=B.a3(new B.n(k8,new A.c0_(),x.i))
if(g2!=null){q=$.dIZ()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.bt(k8,x.a))}g3=$.dKI().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a4(A.bv(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.bv(k8)*100))}}g4=$.dKJ().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a4(A.bv(q)*100))}}g6=$.dM7().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a4(A.bv(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a4(A.bv(q)*100))
return new B.I(l2,C.j,B.aL([g7,g8],x.a))}}g9=$.dKG().q(l3)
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
return new B.I(l2,C.j,B.aL([g7,g8],x.a))}}h0=$.dKR().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bH=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dJh()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dMr().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bH=k6
if(k8.length>1){h2=$.dKT().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bH="delete "+h3
f=$.dJT().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bH="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dJW().q(l3)
if(h4!=null&&C.b.gE(k8).c.length!==0)l0.bH=(C.b.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dMx().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.di(A.d_(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aT()
k8=q[2]
k8.toString
k.c=A.lt(k8)
l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.aL([k],x.a))}}b0=$.dKB().q(l3)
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
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dMi().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dLA().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aT()
k8=h9.b[2]
k8.toString
i0.c=A.lt(k8)
l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.aL([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dMN()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a5(i1,10))
q=$.dMM()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dMF()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dMJ().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dLU().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a4(A.bv(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dMt().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a4(A.bv(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dKP()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aT()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.aL([c7],x.a))}i3=$.dJ1().q(l3)
if(i3!=null){q=x.X
l=B.a3(new B.n(new B.i9(w.jo(l2,new A.c00(),x.T),q),new A.c01(i3),q.i("n<w.E>")))
if(l!=null)l0.bH=B.e(i3.b[1])+" in a new category "+l}q=$.dK5().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a4(A.bv(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dJ6().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d8H()
p=l0.hS
q=q.b.test(p)}else q=!1
if(q)l0.bH="delete "+i5
q=$.dLb()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1,!1)
p=l0.hS
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dKj()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dKy().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a4(A.bv(i6)*100)===C.b.cc(k8,0,new A.c_U(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dJ0().q(l0.hS)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dJ7()
q=q.b.test(l3)}else q=!1
if(q)l0.bH=l3+" "+i7
q=$.dM8()
if(q.b.test(l3)&&k8.length>1)l0.bH=k7
k8=$.dJm().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.c.aa(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aT()
c7.c=A.lt(d6)
l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.aL([c7],x.a))}k8=$.dJz().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bH="that was "+(C.c.aa(i8,"the ")?"on ":"")+i8
k8=$.dJA()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aT()
c7.d=B.al(B.L(i9),B.U(i9),B.ab(i9)-1,0,0,0,0)
l0.bj=l0.ba=l0.bB=""
return new B.I(l2,C.j,B.aL([c7],x.a))}k8=$.dLs().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a4(A.bv(j0)*100))
k8=$.dLg().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iS(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dMG()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dJK()
if(k8.b.test(l3))l0.bH=k6
j2=$.dKs().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bH="minus "+B.e(q==null?k8[2]:q)}k8=$.dLO()
if(k8.b.test(l3))l0.bH="start over"
k8=$.dLe().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a4(A.bv(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dLM().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bH="no it was "+j5
k8=$.dIY()
q=l0.hS
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dM1().q(l3):k4
k8=$.dLm().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iS(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dMI().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a4(A.bv(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dL2().q(l3)
if(j9!=null){k8=j9.b
l0.bH="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dJV()
if(k8.b.test(l3)){a9=l0.i5
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dL5()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bH="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dK3().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a4(A.bv(k0)*100))
k8=$.dKQ()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dJP().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a4(Math.abs(c7.a)/k8))}k8=$.dLH().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.di(A.d_(k2).a).length!==0)l0.bH=k2+" "+C.h.ap(Math.abs(c7.a)/100,2)
k3=$.dLI().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.di(A.d_(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.ap(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.ap(A.bv(a9)/2,2)
l0.bH=B.e(w)+" "+k8}return k4},
v(d){return B.b(d,!1,!1,!1)},
iS(d){var w=B.b_(d,null)
if(w==null)w=D.Xg.h(0,d.toLowerCase())
return w==null?0:w},
d33(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dNh()
if(q.b.test(e)){q=$.dNo()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dOh()
if(q.b.test(e)){w=$.ul
$.ul=!0
v=A.apo(A.EA(d))
$.ul=w
q=!A.Zc(d).OQ(A.Zc(v))}else q=!1
if(q)return!1
q=C.c.T(d)
u=C.c.T(e)
t=q+" # "+u
if(f){s=$.dNj()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.b.B($.dOb(),new A.c1I(t))&&!A.eeg(d,e))return!0
if(A.ee3(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1,!1)
if(!q.b.test(e)&&A.c13(d,e))return!0
q=$.q7()
if(!q.b.test(e))return!1
q=$.dNT().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1,!1)
q=q.b.test(r)&&A.di(A.d_(r).a).length!==0}else q=!1
return q},
eeg(d,e){var w,v,u=$.dOc()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.di(A.d_(d).a)
v=A.di(A.d_(e).a)
return w.length!==0&&v.length!==0&&C.b.gE(C.b.gG(w).e.a)!==C.b.gE(C.b.gG(v).e.a)},
eee(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.b("\\btwice\\b",!1,!1,!1),"2 times"),o=g.b,n=J.am(o)
if(n.gt(o)===1){w=$.d8Y()
w=w.b.test(p)}else w=!1
if(w)d.jH=p
w=g.a
v=J.am(w)
if(v.gt(w)===f.length){u=$.dOk()
u=u.b.test(h)}else u=!1
if(u){u=B.bj(w,0,x.a)
t=B.G(u)
d.mK=new B.ep(new B.n(u,new A.c1R(f),t.i("n<w.E>")),new A.c1S(),t.i("ep<w.E,k>")).cc(0,-1,new A.c1T(),x.S)}u=!1
if(n.ga3(o)){t=g.c
if(t.gt(t)===1){t=$.a3L()
if(t.b.test(h)){u=$.q7()
u=!u.b.test(h)}}}if(u)d.e1=v.bp(w,g.c.gW(0))
if(n.gt(o)===1){o=$.dNa()
o=o.b.test(h)}else o=!1
if(o)d.kp=!0
s=d.ef
d.ef=""
if(s.length!==0){d.nt=s
return}o=!0
if(f.length!==0)if(!d.fH)if(v.gt(w)===f.length){n=$.dOn()
if(!n.b.test(h)){o=$.ayk()
o=o.b.test(h)||!e.eZ(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bj(w,0,x.a),u=J.a0(n.a),n=n.b,t=new B.bR(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a5(B.aW())
q=r.a
if(!A.Bs(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.b.gW(o)].c.length!==0&&v.h(w,C.b.gW(o)).c!==f[C.b.gW(o)].c&&v.h(w,C.b.gW(o)).a===f[C.b.gW(o)].a
d.nu=n
if(o.length!==0&&!n)return
d.nt=h
d.mI=f},
eeb(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.dF.length===0?m:$.dOm().q(f)
if(l!=null){w=l.b
d.bH=B.e(w[1])+"."+B.e(w[2])}w=$.a3L()
if(w.b.test(f))return!1
v=$.dN5().q(f)
u=$.dN4().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.d_Z(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.dF=w
d.bj=d.ba=d.bB=""
return!0}w=$.d8S().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eZ(o))return!1
n=C.c.F(d.bB,". ","")
if(d.dF.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.dF
if(r.length===0)w.push(n)
else C.b.C(w,r)
w.push(o)
s=A.d_Z(e,C.b.a9(w," and "))
if(s.length<2)return!1
d.dF=s
d.bj=d.ba=d.bB=""
return!0},
EB(d,e){var w,v=A.d_(e).a,u=B.a3(new B.n(v,new A.c17(),B.A(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
ee6(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dNi().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.c1t()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bH=B.e(v[5])+" "+C.h.ap(s,2)
return d3}}r=d5.oD
q=d5.mM
p=d5.iW
d5.oD=null
d5.mM=!1
d5.iW=""
w=J.aX(d7)
o=B.aD(w.aZ(d7,new A.c1a()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dNI()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bu(r.b)
d5.bj=d5.ba=d5.bB=""
return new B.I(d7,C.j,B.aL([n],x.a))}v=$.dOx()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dOy().q(d8)
if(m==null)m=$.dOe().q(d8)
l=$.dNy().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.EB(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.oD=new B.d(w.bp(d7,o),j)
o.db=null
o.db=o.aT()
o.bu(s)
d5.bj=d5.ba=d5.bB=""
return new B.I(d7,C.j,B.aL([o],x.a))}}if(q){v=$.dNl()
v=v.b.test(d8)}else v=!1
if(v){d5.mM=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dNq().q(d8)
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
s=A.EB(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.mM=!0
d5.i5=s
d5.bj=d5.ba=d5.bB=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.lu
v=!1
if(f!=null)if(d5.iu.length!==0)if(f<w.gt(d7))if(C.b.aN(d5.iu,new A.c1b(d7))){v=$.d8Z()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.iu,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.bu(C.b.cc(v,Math.abs(n.a),new A.c1c(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.iu=B.c([],x.t)
d5.lu=null
d5.lv=!1
d5.bj=d5.ba=d5.bB=""
w=B.aL([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.e1
a1=d5.bv
a2=d5.dP
d5.e1=-1
d5.bv=!1
d5.dP=""
a3=$.dNE().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.EB(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aT()
o.bu(s)
d5.bj=d5.ba=d5.bB=""
return new B.I(d7,C.j,B.aL([o],x.a))}}a4=d5.iK
d5.iK=""
if(a4.length!==0){s=$.cZi().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.EB(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bj=d5.ba=d5.bB=""
d5.bH=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dOq().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eZ(a5)){d5.iK=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.jH
d5.jH=""
a7=a6.length===0?d3:$.dNH().q(d8)
if(a7!=null){v=$.d8Y().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.c.dh(a6,u,u+v,t)
s=E.pa(d6.aX(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aT()
o.bu(Math.abs(s.a))
d5.jH=a8
d5.bj=d5.ba=d5.bB=""
return new B.I(d7,C.j,B.aL([o],x.a))}}a9=$.dN_().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vu(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.c1l(b1))){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aT()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bj=d5.ba=d5.bB=""
return new B.I(d7,C.j,B.bt(v,x.a))}}v=$.dN2()
if(v.b.test(d8)){d5.bv=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dNQ()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dMO().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.EB(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f7(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dOo().q(d8)
if(b4!=null)d5.bH="rounded up to "+B.e(b4.b[1])
b5=new A.c18(d7)
b6=new A.c19(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dMU().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a3(d6.aX(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.c1m(b8))}b9=$.dNA().q(d8)
if(b9!=null){c0=w.aZ(d7,new A.c1n()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bj=d5.ba=d5.bB=""
return d6.aX(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dO_().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vu(C.c.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.c1o(b0))
u=$.d8T()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.c1p())}u=$.dO6()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.nr
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.dic(v)
u=B.A(v).i("iH<1,aP>")
v=B.x(new B.iH(v,b5,u),u.i("w.E"))
c2=v}}if(J.aE(c2)!==0){d5.nr=""
return b6.$2(c2,new A.c1q())}}v=$.a3L()
u=!1
if(!v.b.test(d8)){v=$.dNg()
if(v.b.test(d8)){v=$.dNR()
if(!v.b.test(d8))if(d6.eZ(d8)){v=$.dOi()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.hc
d5.hc=!1
if(c3){v=$.q7()
v=v.b.test(d8)}else v=!1
if(v){s=$.cZi().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.EB(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.c1r(c0))}}v=$.dOr()
if(v.b.test(d8)){d5.hc=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.c1u()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dN9().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.hc=!0
c0=Math.abs(o.a)
f=C.e.a5(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.c1s(f,c0))}v=$.dMY()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.c1d())
c5=$.dNJ().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vu(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vu(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.c1e(b0))
if(v)return b6.$2(B.c([o],x.R),new A.c1f(c5))}v=$.dNV()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.c1g())}c6=$.dO7().q(d8)
v=B.c([],x.R)
for(u=w.gI(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.b.aN(v,new A.c1h())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.c.dh(d8,c7.index,c6.gbm(),"the "+n.c)
d5.bH=d8}c8=$.dOt().q(d8)
if(c8!=null){n=B.aD(w.aZ(d7,new A.c1i(c8)))
if(n!=null){d8=C.c.dh(d8,c8.b.index,c8.gbm(),"the "+n.c)
d5.bH=d8}}v=$.dNf().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dm(d7,new A.c1j(c9))
v=B.c([],x.s)
u=w.dY(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b2(u,u.gt(0),t.i("b2<aN.E>"))
t=t.i("aN.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.iW=C.b.gW(v).toLowerCase()
if(v.length>1)d5.nr=C.b.a9(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dNP().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.dP=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dNO().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.c1k(d2))){if(a2.length!==0){d5.bH="the "+d2+" "+a2
return d3}d5.iW=d2}return d3},
eef(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dNG()
if(c5.b.test(c9))c6.bH="new category"
w=A.ee_(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aX(c8),t=u.gI(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c1W(v)
if(v.length!==0){p=$.dNn().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dNm().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iS(C.b.gG(o.split(" ")))
m=n===0?v:B.be(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aE(m)>1){for(c5=J.a0(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aT()
u=v.a
t=Math.abs(C.h.a4(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bj=c6.ba=c6.bB=""
return new B.I(c8,C.j,B.bt(m,x.a))}}l=$.dN3().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bH=k+" was "+B.e(l.b[3])
t=$.dNt().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bH="that was "+C.b.gG(j.split(" "))+"'s treat"
i=$.dNM().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bH="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bH="that was "+B.e(t[2])+"'s treat"}}h=$.dNz().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bH="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dNx().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bH="no it was "+g
f=$.dNW().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bH="delete "+e
t=$.dMV().q(c9)
d=t==null?c4:t.b[1]
t=$.dO3().q(c6.hS)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bH=a0+" "+d
a1=C.b.gG(v)
a2=$.dO9().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.EB(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aT()
a1.bu(a3)
c6.bj=c6.ba=c6.bB=""
return new B.I(c8,C.j,B.aL([a1],x.a))}}}a5=B.aD(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dND()
v=v.b.test(c9)}if(v){a1=E.pa(c7.aX(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bj=c6.ba=c6.bB=""
v=B.x(u.fC(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aP)}}if(u.ga3(c8)){v=$.d90()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d90().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.c1U(a6)))c6.bH="delete "+a6
a7=c6.oC
c6.oC=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.q7()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aX(C.j,"lunch "+c9,d0).b
v=J.am(a3)
if(v.gt(a3)===1){a1.bu(Math.abs(v.gW(a3).a))
c6.bj=c6.ba=c6.bB=""
return new B.I(c8,C.j,B.aL([a1],x.a))}}a8=$.dOj().q(c9)
if(a8!=null)c6.bH="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dN0().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dm(t)
b0=C.h.ap((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bH=v}b1=c6.mL
c6.mL=C.pW
v=$.dOs()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gI(c8);t.k();)v.push(t.gu().e)
c6.mL=v}v=$.dMZ().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bj(c8,0,v),s=J.a0(v.a),v=v.b,r=new B.bR(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a5(B.aW())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c4(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bj=c6.ba=c6.bB=""
return new B.I(c8,C.j,t)}}b4=B.aD(u.aZ(c8,new A.c1V()))
v=$.dO4().q(c9)
if(v==null)v=$.dN8().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dNp().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.vu(s,"")
s=t[2]
s.toString
b8=c7.vu(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eZ(b3)){r=t[2]
r.toString
r=c7.eZ(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a5(o,2)
c0=b4.aT()
c0.db=null
c0.bu(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.lt(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fE(b8)
b4.db=null
b4.db=b4.aT()
b4.bu(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.lt(v)}else b4.fE(b7)
c6.bj=c6.ba=c6.bB=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aL([b4],v))}}t=b5==null
if(t){s=$.dMS().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a3(c7.aX(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aT()
a1.db=null
a1.d=c2
c6.bj=c6.ba=c6.bB=""
c6.oC=u.gt(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gI(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.L(t)===B.L(c2)&&B.U(t)===B.U(c2)&&B.ab(t)===B.ab(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aT()
a1.e=!1}c6.bj=c6.ba=c6.bB=""
return new B.I(c8,C.j,B.bt(c5,x.a))},
eed(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bH=C.c.A(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1,!1),new A.c1N())
w=$.dMX()
if(w.b.test(a2)){w=$.d8Z()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dt(a1)){w=$.dMW()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.ayl()
if(w.b.test(a2))return d.dF.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aX(a1)
v=!1
if(w.B(a1,new A.c1O())){u=B.b("[$\xa3\u20ac]",!1,!1,!1)
if(!u.b.test(a2)){u=$.dN1()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1,!1)
v=v.b.test(a2)||!C.b.B(A.di(A.d_(a2).a),new A.c1P())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.ee6(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bH
s=d.oB
d.oB=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bH="of that "+s+" "+a2
return e}r=$.dNb().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.oB=v
w=w[1]
w.toString
d.bH=w
return e}if(A.eeb(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.eef(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.jG
v=$.dNc()
d.jG=v.b.test(a2)
if(p){v=$.dNN()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aZ(a1,new A.c1Q())
o=B.x(v,v.$ti.i("w.E"))
n=B.aD(o)
m=d.nv
v=$.dN7()
d.nv=v.b.test(a2)
l=d.oA
v=$.dMR().q(a2)
v=v==null?e:v.b[1]
d.oA=v==null?"":v
k=d.mK
d.mK=-1
j=$.dNS().q(a2)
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
d.bj=d.ba=d.bB=""
return new B.I(a1,C.j,B.aL([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dMQ().q(a2)
if(g!=null)d.bH="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dOw()
if(!v.b.test(a2)){v=$.dO5()
v=v.b.test(a2)}else v=!0
if(v){d.bj=d.ba=d.bB=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dOv()
if(v.b.test(a2))d.bH="add a note"
f=m?$.dN6().q(a2):e
if(f!=null)d.bH="no, on the "+B.e(f.b[1])}v=A.eea(d,a0,a1,a2,a3)
if(v==null)v=A.ee7(d,a0,a1,a2,a3)
if(v==null)v=A.ee5(d,a0,a1,o,a2,a3)
if(v==null)v=A.ee8(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.ee9(d,a0,a1,n,a2,a3)}else w=v
return w},
ee7(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.jW
d.jW=null
w=d.nt
d.nt=""
v=$.dO2()
if(v.b.test(a1)){d.jW=D.e7z
d.bj=d.ba=d.bB=""
return new B.I(a0,C.j,B.H(x.a))}v=J.am(a0)
if(v.ga3(a0)&&f==null)return g
u=f!=null
if(u){t=$.dOu()
t=t.b.test(a1)}else t=!1
if(t){d.jW=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d8U()
if(v.b.test(a1)){v=e.aX(C.j,w+" "+a1+" "+s,a2).b
if(J.dl(v)){d.bj=d.ba=d.bB=""
u=x.a
t=B.x(a0,u)
C.b.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cZh().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d66()
u=!0
if(!v.b.test("and "+r)){v=$.d8V()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.jW=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d9_().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1,!1),"")
if(e.eZ(q)){d.jW=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a3m()
t=d.bB
if(u.b.test(t)){u=$.d8U()
u=!u.b.test(a1)&&e.eZ(a1)}else u=!1
if(u){d.jW=new B.d(C.c.F(d.bB,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1,!1),""),a1)
d.bj=d.ba=d.bB=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dNu().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.jW=new B.d(v,"")
d.bj=d.ba=d.bB=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.mI.length===v.gt(a0)){u=new A.c1v(a0,d)
o=$.d8V().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.jW=new B.d(v,w)
d.bj=d.ba=d.bB=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cZh().q(a1)
n=t==null?g:t.b[1]
if(d.nu&&n!=null&&e.eZ(n))d.ef=n
t=$.q7()
if(t.b.test(a1))t=d.nu||A.eec(w,a0,a1)
else t=!1
if(t){t=e.aX(C.j,w+" "+a1,a2).b
if(J.dl(t)){d.bj=d.ba=d.bB=""
v=x.a
u=B.x(u.$0(),v)
C.b.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d8S().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.eZ(m)){u=$.ayk()
u=!u.b.test(m)&&!v.B(a0,new A.c1w(m))}if(u){d.jW=new B.d("",m)
d.bj=d.ba=d.bB=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aD(v.aZ(a0,new A.c1x()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dNF().q(a1)
k=u==null?g:u.b[1]
u=$.dNe().q(a1)
j=u==null?g:u.b[1]
i=e.d_("present")
u=!1
if(k!=null)if(e.eZ(k))if(!v.B(a0,new A.c1y(k))){v=$.ayk()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dNk()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.jW=f
d.bj=d.ba=d.bB=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d9_().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eZ(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.jW=new B.d("",v)
d.bj=d.ba=d.bB=""
return new B.I(a0,C.j,B.H(x.a))}return g},
eec(d,e,f){var w,v,u,t=C.c.bZ(d.toLowerCase(),B.b("[^a-z&]+",!1,!1,!1)),s=B.A(t).i("n<1>"),r=B.bt(new B.n(t,new A.c1J(),s),s.i("w.E"))
t=r.pB(D.eNs)
if(!t.gaE(t)){t=B.b("[a-z] and [a-z]",!1,!1,!1)
s=C.c.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1,!1),"")
t=t.b.test(s)||J.dk(e,new A.c1K(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1,!1)
if(t.b.test(f))return!0
t=A.d_(f).a
w=B.a3(new B.n(t,new A.c1L(),B.A(t).i("n<1>")))
t=B.aD(J.bO(e,new A.c1M()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
dic(d){var w=B.b("[^a-z& ,-]",!1,!1,!1)
w=C.c.bZ(B.C(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1,!1))
w=new B.ar(w,new A.c1G(),B.A(w).i("ar<1,j>")).n3(0,new A.c1H())
w=B.x(w,w.$ti.i("w.E"))
return w},
dib(d,e){var w=A.dic(e)
return w.length>1&&C.b.aN(w,new A.c1F(d))},
ee5(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.nr
d.nr=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.b("^all (?:three|four)$",!1,!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1,!1),"except")
v=$.d8T()
if(v.b.test(h)){d.bj=d.ba=d.bB=""
return e.aX(f,"delete "+w,i)}u=C.c.F(h,$.dNs(),"were ")
v=$.dMP()
if(v.b.test(u)){v=$.d8W()
v=!v.b.test(p)}else v=!1
if(v){d.bj=d.ba=d.bB=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1,!1)
return e.aX(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a3L()
if(v.b.test(h)&&A.dib(g,p))d.bH=p+" "+h}if(g.length>1&&A.dib(g,h)){d.nr=C.c.T(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dOa()
s=$.cZh().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d8W().q(h)
if(r!=null){d.nr="the "+B.e(r.b[1])
return q}if(!v){v=$.dOp()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.nr=v
return new B.I(f,C.j,B.H(x.a))},
eea(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dNB().q(g)
if(o!=null){w=o.b[2]
d.lw=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.a0(f);v.k();)w.push(v.gu().aT())
d.ns=w
return p}u=d.lw
if(u.length===0)return p
d.lw=C.p
t=$.dO8().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.r4("move 1 to "+B.e(v[1]))!=null&&e.r4("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.lw=B.c([w,r,v,"fixed"],x.s)
return A.d32(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a3L()
v=!v.b.test(g)&&e.r4("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.c.T(g)
w[3]="fixed"
d.lw=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.d32(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.r4("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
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
d.lw=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.d32(d,e,f,h)},
d32(d,e,f,g){var w,v,u,t=d.lw,s=B.c([],x.R)
for(w=d.ns,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aT())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aX(s,C.b.a9(w," "),g).b
if(J.dt(s))return null
d.bj=d.ba=d.bB=""
w=x.a
v=B.x(J.FD(f,d.ns.length),w)
C.b.C(v,s)
return new B.I(v,s,B.H(w))},
ee8(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.lZ
d.lZ=null
w=Date.now()
w=new A.c1A(new B.a_(w,0,!1))
if(k!=null&&k.a<J.aE(f)){v=J.cm(f,k.a)
u=$.d69().q(C.c.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iS(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.lZ=k
d.bj=d.ba=d.bB=""
return new B.I(f,C.j,B.aL([v],x.a))}s=$.cYt()
if(s.b.test(g)){v.bu(k.b)
v.z=null
d.bj=d.ba=d.bB=""
return new B.I(f,C.j,B.aL([v],x.a))}}r=$.dO1().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iS(s)}if(t<2||t>60)return null
p=C.c.T(C.c.dh(g,r.b.index,r.gbm(),""))
s=B.b("[a-z0-9]",!1,!1,!1)
o=s.b.test(p)?d.N7(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.am(s)
n=o.a
m=q.gaE(s)?J.a3W(n,q.gG(s)):J.e2P(n,new A.c1z())
if(m<0)return null
v=J.cm(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.lZ=new B.d(m,l)}d.bj=d.ba=d.bB=""
w=B.bt(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
ee9(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c1D(a7,a4,a6),a3=a4.kp
a4.kp=!1
if(a3){w=$.dNr().q(a8)
w=w==null?a1:w.b[1]
v=A.iS(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bB.length===0&&a7.c.length!==0){w=$.dNC().q(a8)
w=w==null?a1:w.b[1]
u=A.iS(w==null?"":w)
if(u>1&&a7===J.hV(a6))return a2.$1(u)
a2=$.dNX()
if(a2.b.test(a8)){a4.kp=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.mJ===0){a2=$.dNd()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dOf().q(a8)
if(t!=null){a4.bH=B.e(t.b[1])+" percent off"
return a1}s=$.dOg().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eZ(a2)}}if(a2)s=a1
p=a4.mJ
a4.mJ=0
a2=$.d8J().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dk(a6,new A.c1B(o))){a4.bH="delete "+o
return a1}n=$.dNw().q(a8)
if(n==null)n=s
m=$.dNY().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cZi().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.mJ=!a2?-1:1
a4.bj=a4.ba=a4.bB=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.d_(w).a
j=B.a3(new B.n(w,new A.c1C(),B.A(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a4(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aT()
a7.bu(k?i+h:i-h)
w=a4.bj=a4.ba=a4.bB=""
r=J.a3W(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.jV=new B.aM(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aL([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dNv().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iS(w)
a2=a2[2]
a2.toString
a2=C.c.aa(a2,"y")?12:1
e=u.c
a7.z=new B.fd(u.a,u.b,e,B.al(B.L(e),B.U(e)+w*a2,B.ab(e)-1,0,0,0,0),u.e)
a4.bj=a4.ba=a4.bB=""
return new B.I(a6,C.j,B.aL([a7],x.a))}a2=$.dNL().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.b_(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.az&&d>0&&d<32){w=Date.now()
e=A.d4L(new B.a_(w,0,!1),d)
a7.z=new B.fd(u.a,u.b,e,a2,!0)
a4.bj=a4.ba=a4.bB=""
return new B.I(a6,C.j,B.aL([a7],x.a))}a0=$.dO0().q(a8)
if(a0!=null)a4.bH="until "+B.e(a0.b[1])
return a1},
ES(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.d3e){w=$.dP_()
if(!w.b.test(d)){w=$.ayP()
if(!(!w.b.test(d)&&B.b(m,!1,!1,!1).b5(0,d).gt(0)<2)){k=$.d93()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dP0().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.ES(C.c.a8(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1,!1)
k=B.C(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1,!1)
k=B.C(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1,!1)
t=B.C(k,w,"5")
s=$.dP4().q(t)
r=$.dP3().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.diw(q)){k=$.ayP()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.ES(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.diw(q)){k=$.ayP()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.ES(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dP1()
t=C.c.A(t,k,new A.cbx())
p=$.dOY().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1,!1).b5(0,d).gt(0)===1){l=o.b
return C.c.dh(d,l.index,o.gbm(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ap(t,$.dP6(),new A.cby(l),n)+" "
u=new A.cay(k,k).aKE()
return u==null?n:u+l.a},
eeR(d,e){var w,v=$.d93()
if(!v.b.test(e)){v=B.b("\\d",!1,!1,!1)
v=!v.b.test(d)||A.ES(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dOV()
if(v.b.test(e)){v=$.dP5()
return v.b.test(d)}v=$.dOZ()
w=!1
if(v.b.test(d))if(A.ES(d)==null)if(A.ES(e)==null){v=$.dOX()
v=!v.b.test(e)&&A.di(A.d_(e).a).length===0}else v=w
else v=w
else v=w
return v},
diw(d){var w=$.ayP()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1,!1)
w=!w.b.test(d)&&A.di(A.d_(d).a).length!==0}else w=!1
return w},
a8n(){var w=x.s,v=x.R
return new A.Po(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.p,B.c([],v),B.c([],v),C.pW,B.c([],w),B.c([],v),B.c([],v),C.j,F.q_,C.j,C.p,C.p)},
e60(d){return C.b.aN(d,new A.aJo())},
d_Z(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lk()
if(h.b.test(e))return C.p
w=A.d_(e).a
v=A.di(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.b.b1(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.c0){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.b.b1(w,q,q+s.b)
h.push(new B.ar(q,new A.aJz(),B.A(q).i("ar<1,j>")).a9(0," "))}r=B.H(x.T)
for(q=B.bj(h,0,x.N),p=J.a0(q.a),q=q.b,m=new B.bR(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a5(B.aW())
k=d.d_(l.b)
r.D(0,k==null?B.a3(v[l.a].e.a):k)}j=new B.n(v,new A.aJA(),B.A(v).i("n<1>")).gt(0)
i=w.length>C.b.cc(v,0,new A.aJB(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
dcD(d){var w=A.d_(d).a,v=A.GQ(A.di(w),w)
return $.e61.j(0,v==null?null:B.a3(v.e.a))},
e62(d,e,f){var w,v,u,t=null,s=$.dpD().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eZ(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.r4(v)!=null)return t
w=w[1]
w.toString
u=B.aD(d.aX(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
Pp(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
Bs(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc5()
v=e.z
if(w==(v==null?u:v.gc5())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.L(w)===B.L(v))if(B.U(w)===B.U(v))if(B.ab(w)===B.ab(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e63(d,e){var w,v=B.aD(e)
if(v==null||A.cG1(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
dcC(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aX(w),u=v.gI(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d6a()
q=!q.b.test(p)&&A.di(A.d_(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dp1().q(g)
u=u==null?null:u.b[1]
o=B.b_(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bj(w,0,x.a),r=J.a0(u.a),u=u.b,q=new B.bR(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a5(B.aW())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.lk()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.c.b5(j,n).gt(0)===1}if(m)t+=3}if(J.dt(e.b)){w=e.c
w=w.ga3(w)&&C.b.B(A.d_(f).a,new A.aJn())}else w=!1
if(w)++t
return A.cG1(g)?t+1:t},
enj(d){var w=A.d_(d)
A.a2Z(w,new B.a_(Date.now(),0,!1),!1)
if(!C.b.B(w.a,new A.cGb()))return!0
return A.cG1(d)},
cG1(d){var w=B.b("[\\s.,!?]+$",!0,!1,!1),v=C.c.T(B.C(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1,!1)
return w.b.test(v)},
ene(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1,!1)
return w.b.test(d)},
eni(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1,!1).q(d)
return w==null?null:w.b[1]},
enf(d){var w=$.d64()
return w.b.test(d)},
enh(d){var w=$.q7(),v=!0
if(!w.b.test(d)){w=$.d6b().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
eng(d){var w=$.d61()
if(!w.b.test(d)){w=$.d62()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1,!1)
w=w.b.test(d)}else w=!0
return w},
bVT:function bVT(){},
bVU:function bVU(){},
bVV:function bVV(){},
bW5:function bW5(){},
bWg:function bWg(){},
bWr:function bWr(){},
bWC:function bWC(){},
bWD:function bWD(){},
bWE:function bWE(){},
bWF:function bWF(){},
bWG:function bWG(){},
bVW:function bVW(){},
bVX:function bVX(){},
bVY:function bVY(){},
bVZ:function bVZ(){},
bW_:function bW_(){},
bW0:function bW0(){},
bW1:function bW1(){},
bW2:function bW2(){},
bW3:function bW3(){},
bW4:function bW4(){},
bW6:function bW6(){},
bW7:function bW7(){},
bW8:function bW8(){},
bW9:function bW9(){},
bWa:function bWa(){},
bWb:function bWb(){},
bWc:function bWc(){},
bWd:function bWd(){},
bWe:function bWe(){},
bWf:function bWf(){},
bWh:function bWh(){},
bWi:function bWi(){},
bWj:function bWj(){},
bWk:function bWk(){},
bWl:function bWl(){},
bWm:function bWm(){},
bWn:function bWn(){},
bWo:function bWo(){},
bWp:function bWp(){},
bWq:function bWq(){},
bWs:function bWs(){},
bWt:function bWt(){},
bWu:function bWu(){},
bWv:function bWv(){},
bWw:function bWw(){},
bWx:function bWx(){},
bWy:function bWy(){},
bWz:function bWz(){},
bWA:function bWA(){},
bWB:function bWB(){},
bVR:function bVR(d){this.a=d},
bVS:function bVS(){},
bVN:function bVN(){},
bWH:function bWH(d){this.a=d},
bWI:function bWI(){},
bVO:function bVO(){},
bVP:function bVP(){},
bY0:function bY0(){},
c07:function c07(d){this.a=d},
c_Q:function c_Q(d){this.a=d},
c12:function c12(){},
c11:function c11(d){this.a=d},
c10:function c10(){},
c08:function c08(){},
c09:function c09(){},
c0a:function c0a(){},
c0b:function c0b(){},
c0c:function c0c(){},
c0d:function c0d(){},
c0e:function c0e(){},
c0p:function c0p(){},
c0A:function c0A(){},
c0L:function c0L(){},
c0W:function c0W(){},
c0X:function c0X(){},
c0Y:function c0Y(){},
c0Z:function c0Z(){},
c1_:function c1_(){},
c0f:function c0f(){},
c0g:function c0g(){},
c0h:function c0h(){},
c0i:function c0i(){},
c0j:function c0j(){},
c0k:function c0k(){},
c0l:function c0l(){},
c0m:function c0m(){},
c0n:function c0n(){},
c0o:function c0o(){},
c0q:function c0q(){},
c0r:function c0r(){},
c0s:function c0s(){},
c0t:function c0t(){},
c0u:function c0u(){},
c0v:function c0v(){},
c0w:function c0w(){},
c0x:function c0x(){},
c0y:function c0y(){},
c0z:function c0z(){},
c0B:function c0B(){},
c0C:function c0C(){},
c0D:function c0D(){},
c0E:function c0E(){},
c0F:function c0F(){},
c0G:function c0G(){},
c0H:function c0H(){},
c0I:function c0I(){},
c0J:function c0J(){},
c0K:function c0K(){},
c0M:function c0M(){},
c0N:function c0N(){},
c0O:function c0O(){},
c0P:function c0P(){},
c0Q:function c0Q(){},
c0R:function c0R(){},
c0S:function c0S(){},
c0T:function c0T(){},
c0U:function c0U(){},
c0V:function c0V(){},
c06:function c06(){},
c05:function c05(d){this.a=d},
c_R:function c_R(){},
c04:function c04(d,e){this.a=d
this.b=e},
c_S:function c_S(){},
c_T:function c_T(d){this.a=d},
c_V:function c_V(){},
c_W:function c_W(d){this.a=d},
c_X:function c_X(d){this.a=d},
c_Y:function c_Y(d){this.a=d},
c02:function c02(d){this.a=d},
c03:function c03(d){this.a=d},
c_Z:function c_Z(d){this.a=d},
c0_:function c0_(){},
c00:function c00(){},
c01:function c01(d){this.a=d},
c_U:function c_U(){},
c1I:function c1I(d){this.a=d},
c1R:function c1R(d){this.a=d},
c1S:function c1S(){},
c1T:function c1T(){},
c17:function c17(){},
c1t:function c1t(){},
c1a:function c1a(){},
c1b:function c1b(d){this.a=d},
c1c:function c1c(){},
c1l:function c1l(d){this.a=d},
c18:function c18(d){this.a=d},
c19:function c19(d,e){this.a=d
this.b=e},
c1m:function c1m(d){this.a=d},
c1n:function c1n(){},
c1o:function c1o(d){this.a=d},
c1p:function c1p(){},
c1q:function c1q(){},
c1r:function c1r(d){this.a=d},
c1u:function c1u(){},
c1s:function c1s(d,e){this.a=d
this.b=e},
c1d:function c1d(){},
c1e:function c1e(d){this.a=d},
c1f:function c1f(d){this.a=d},
c1g:function c1g(){},
c1h:function c1h(){},
c1i:function c1i(d){this.a=d},
c1j:function c1j(d){this.a=d},
c1k:function c1k(d){this.a=d},
c1W:function c1W(d){this.a=d},
c1X:function c1X(d){this.a=d},
c1U:function c1U(d){this.a=d},
c1V:function c1V(){},
c1N:function c1N(){},
c1O:function c1O(){},
c1P:function c1P(){},
c1Q:function c1Q(){},
c1v:function c1v(d,e){this.a=d
this.b=e},
c1w:function c1w(d){this.a=d},
c1x:function c1x(){},
c1y:function c1y(d){this.a=d},
c1J:function c1J(){},
c1K:function c1K(d){this.a=d},
c1L:function c1L(){},
c1M:function c1M(){},
c1G:function c1G(){},
c1H:function c1H(){},
c1F:function c1F(d){this.a=d},
c1E:function c1E(d){this.a=d},
c1A:function c1A(d){this.a=d},
c1z:function c1z(){},
c1D:function c1D(d,e,f){this.a=d
this.b=e
this.c=f},
c1B:function c1B(d){this.a=d},
c1C:function c1C(){},
cay:function cay(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
cbx:function cbx(){},
cby:function cby(d){this.a=d},
caA:function caA(d){this.a=d},
caB:function caB(d){this.a=d},
caC:function caC(d){this.a=d},
caN:function caN(d){this.a=d},
caY:function caY(d){this.a=d},
cb8:function cb8(d){this.a=d},
cbj:function cbj(d){this.a=d},
cbs:function cbs(d){this.a=d},
cbt:function cbt(d){this.a=d},
cbu:function cbu(d){this.a=d},
cbv:function cbv(d){this.a=d},
caD:function caD(){},
caE:function caE(d){this.a=d},
caF:function caF(d){this.a=d},
caG:function caG(d){this.a=d},
caH:function caH(d){this.a=d},
caI:function caI(d){this.a=d},
caJ:function caJ(d){this.a=d},
caK:function caK(d){this.a=d},
caL:function caL(d){this.a=d},
caM:function caM(d){this.a=d},
caO:function caO(d){this.a=d},
caP:function caP(d){this.a=d},
caQ:function caQ(d){this.a=d},
caR:function caR(d){this.a=d},
caS:function caS(d){this.a=d},
caT:function caT(d,e){this.a=d
this.b=e},
caU:function caU(){},
caV:function caV(d){this.a=d},
caW:function caW(d){this.a=d},
caX:function caX(d){this.a=d},
caZ:function caZ(d){this.a=d},
cb_:function cb_(){},
cb0:function cb0(){},
cb1:function cb1(){},
cb2:function cb2(d){this.a=d},
cb3:function cb3(){},
cb4:function cb4(d){this.a=d},
cb5:function cb5(d){this.a=d},
cb6:function cb6(d){this.a=d},
cb7:function cb7(d){this.a=d},
cb9:function cb9(d){this.a=d},
cba:function cba(d){this.a=d},
cbb:function cbb(d){this.a=d},
cbc:function cbc(d){this.a=d},
cbd:function cbd(d){this.a=d},
cbe:function cbe(d){this.a=d},
caz:function caz(){},
cbf:function cbf(d){this.a=d},
cbg:function cbg(d){this.a=d},
cbh:function cbh(d){this.a=d},
cbi:function cbi(d){this.a=d},
cbk:function cbk(d){this.a=d},
cbl:function cbl(d){this.a=d},
cbm:function cbm(d){this.a=d},
cbn:function cbn(d){this.a=d},
cbo:function cbo(d){this.a=d},
cbp:function cbp(d){this.a=d},
cbq:function cbq(){},
cbr:function cbr(){},
cbw:function cbw(d){this.a=d},
Po:function Po(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.f4=_.bB=""
_.hQ=null
_.fH=!1
_.dF=d
_.fn=""
_.hq=!1
_.f3=null
_.de=0
_.d9=_.dq=!1
_.ba=""
_.d7=e
_.dU=f
_.bj=""
_.f8=g
_.hS=_.hR=_.eo=""
_.jE=h
_.jF=null
_.oz=""
_.nq=i
_.lu=_.jV=_.j7=null
_.iu=j
_.lv=!1
_.jW=null
_.nr=""
_.lw=k
_.ns=l
_.lZ=null
_.kp=!1
_.nt=""
_.mI=m
_.nu=!1
_.ef=""
_.jG=!1
_.mJ=0
_.nv=!1
_.oA=""
_.mK=-1
_.mL=n
_.oB=""
_.oC=-1
_.oD=null
_.mM=!1
_.i5=0
_.iW=""
_.e1=-1
_.bv=!1
_.jH=_.iK=_.dP=""
_.hc=!1
_.PH=_.bH=""
_.BV=!1
_.BW=null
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
_.aK=""
_.bf=!1
_.ad=_.H=""
_.ae=0
_.ak=""
_.am=!1
_.aP=0
_.aB=_.a6=_.au=null
_.b7=!1
_.aO=null
_.cR=_.cP=_.bd=""
_.ct=!1
_.cJ=_.b4=_.bb=_.cG=""
_.da=!1
_.ei=_.dV=_.eF=_.dz=_.aQ=_.d8=""
_.O=!1
_.P=_.fo=""
_.bQ=_.Y=_.ab=!1
_.d3=_.co=_.bt=""
_.hB=null
_.eG=""
_.e9=!1
_.dO=_.eO=""
_.eg=null
_.hT=""
_.iL=!1
_.eu=""
_.eH=null
_.kq=""
_.dr=u
_.i7=v
_.kr=""},
aJo:function aJo(){},
aJz:function aJz(){},
aJA:function aJA(){},
aJB:function aJB(){},
aKl:function aKl(){},
aKm:function aKm(){},
aKn:function aKn(d){this.a=d},
aJY:function aJY(){},
aJZ:function aJZ(d){this.a=d},
aK0:function aK0(d){this.a=d},
aK1:function aK1(d){this.a=d},
aK_:function aK_(d){this.a=d},
aK2:function aK2(d){this.a=d},
aJC:function aJC(d){this.a=d},
aJD:function aJD(d){this.a=d},
aJE:function aJE(){},
aJF:function aJF(){},
aJG:function aJG(){},
aK4:function aK4(d,e){this.a=d
this.b=e},
aKh:function aKh(d,e){this.a=d
this.b=e},
aK5:function aK5(){},
aK6:function aK6(){},
aKi:function aKi(){},
aKj:function aKj(){},
aKk:function aKk(){},
aK9:function aK9(d){this.a=d},
aKa:function aKa(d){this.a=d},
aKb:function aKb(){},
aKc:function aKc(d){this.a=d},
aKd:function aKd(){},
aK3:function aK3(d){this.a=d},
aKe:function aKe(){},
aKf:function aKf(){},
aKg:function aKg(d){this.a=d},
aK7:function aK7(d){this.a=d},
aK8:function aK8(d){this.a=d},
aJp:function aJp(d){this.a=d},
aJq:function aJq(d){this.a=d},
aJr:function aJr(d){this.a=d},
aJs:function aJs(){},
aJt:function aJt(){},
aJu:function aJu(){},
aJv:function aJv(){},
aJw:function aJw(){},
aJx:function aJx(d){this.a=d},
aJy:function aJy(d){this.a=d},
aJn:function aJn(){},
aJI:function aJI(){},
aJJ:function aJJ(){},
aJK:function aJK(){},
aJQ:function aJQ(){},
aJR:function aJR(){},
aJS:function aJS(){},
aJT:function aJT(){},
aJU:function aJU(){},
aJH:function aJH(d){this.a=d},
aJV:function aJV(){},
aJW:function aJW(){},
aJX:function aJX(d){this.a=d},
aJL:function aJL(){},
aJM:function aJM(){},
aJN:function aJN(){},
aJO:function aJO(){},
aJP:function aJP(){},
cGb:function cGb(){},
p3(d,e){return new A.bB(D.am,d,e,0,null,!1,!1,0,null,!1,null,!1)},
ekL(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cC6(j,d)
j.b=!1
v=new A.cC5(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.ay([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fG.ac(u)||D.zI.ac(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.ay([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fG.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fG.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.ay([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fG.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fG.h(0,d[j.a+1])
u.toString
return new B.ay([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fG.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fG.h(0,d[p]))
p=n}if(o.length>=3)return new B.ay([p-e,0,B.aq(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.b("^(?:hundred|thousand|grand|percent)$",!0,!1,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.ay([t,u,null,!0]):new B.ay([t,0,u,!1])}}j.a=m
return new B.ay([m-e,0,v,l])},
d_(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=A.dm7(B.C(a3,a2,"'"))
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
$.e1L().aL(0,new A.cGf(a1))
t=B.c([],x.U)
for(a2=$.dXR().b5(0,a1.a),a2=new B.dC(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.T(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.p3("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.p3(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1,!1)
k=q.b.test(p)
if(k)j=B.C(p,",","")
else{q=B.b("[,:]",!0,!1,!1)
j=B.C(p,q,".")}i=B.cH(j)
if(m==="k")t.push(new A.bB(D.a2,o,"",C.h.a4(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bB(D.a2,o,"",C.h.a4(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.et(j,".",0)||k)t.push(new A.bB(D.a2,o,"",C.h.a4(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.p3(o,"long_number"))
else{h=B.aq(j,a0)
t.push(new A.bB(D.a2,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bB(D.c0,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.b.aN(f,new A.cGg()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.p3(d,d))}else t.push(A.p3(o,g))}return new A.qn(A.elE(A.elK(t)))},
elK(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.am){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aD(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cDk(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1,!1)
if(s.b.test(t)){s=B.aD(e)
s=s==null?f:s.a===D.a2
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bB(D.a2,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.am))break
q.push(d[p].c);++p}o=A.ekL(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a3P()
if(!t.b.test(j)){t=$.cZn()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.b.a9(t," ")
e.push(l==null?new A.bB(D.a2,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bB(D.a2,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
elE(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.cD5(a2),a1=new A.cDe(a2)
for(w=B.A(a2),v=w.c,w=w.i("cl<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.am
q=!1
if(r){p=$.a3P()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aD(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bB(D.a2,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a3P()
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
d.push(new A.bB(D.a2,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a2){d.push(t)
continue}else{s=$.a3P()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.d__(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.et(t.b,"\xa3",0)){s=u+3
r=new B.cl(a2,s,e,w)
r.eh(a2,s,e,v)
r=r.B(0,new A.cD4())
s=r}if(s){u=n
continue}t=new A.bB(D.a2,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cZn()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bB(D.a2,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cZn()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.ejh(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a2){o=B.b("^[a-z]",!0,!1,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a3P()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.ekZ(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.am){p=$.jd().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bB(D.a2,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
ekZ(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.c0))break
if(d[v].a===D.a2)return!0;++v}return!1},
ejh(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a2||u===D.c0)return!1
if(u===D.am){v=$.jd().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
tp:function tp(d,e){this.a=d
this.b=e},
bB:function bB(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aGV:function aGV(){},
aGT:function aGT(d){this.a=d},
aGU:function aGU(){},
cC6:function cC6(d,e){this.a=d
this.b=e},
cC5:function cC5(d,e,f){this.a=d
this.b=e
this.c=f},
cGf:function cGf(d){this.a=d},
cGg:function cGg(){},
cDk:function cDk(d){this.a=d},
cD5:function cD5(d){this.a=d},
cDe:function cDe(d){this.a=d},
cD4:function cD4(){},
p4:function p4(d,e,f){this.a=d
this.b=e
this.c=f},
cGd:function cGd(){},
cGe:function cGe(d){this.a=d},
cGc:function cGc(d){this.a=d},
cG5:function cG5(){},
eqM(d){return $.dm6=d},
enk(d){return d instanceof A.Po&&d.bB.length!==0}},D,E,F,G,I,H,K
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
A.Ep.prototype={}
A.aHZ.prototype={
gEc(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.C(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
r=C.c.bZ(C.c.T(B.C(r,q," ")),B.b("\\s+",!0,!1,!1))
w.n(0,s.a,new B.ar(r,A.dm8(),B.A(r).i("ar<1,j>")).a9(0," "))}p.b!==$&&B.aB()
p.b=w
o=w}return o},
guG(){var w=this.a
return new B.n(w,new A.aI_(),B.A(w).i("n<1>"))},
nE(d){var w,v,u,t,s,r,q,p=this,o=A.xT(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gEc().h(0,t.a)===o)return t}if(n>=4)for(n=p.guG(),w=J.a0(n.a),n=new B.cp(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gEc().h(0,s.a).split(" "),v)
if(r.length>1&&C.b.j(r,o)&&!$.jd().j(0,o))return s}for(n=$.AG(),n=new B.cC(n,B.G(n).i("cC<1,2>")).gI(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aIb(o))){t=p.w_(q.a)
if(t!=null)return t}}return null},
w_(d){var w,v,u,t,s,r=this,q=$.AG().h(0,d)
q.toString
for(w=r.guG(),v=J.a0(w.a),w=new B.cp(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gEc().h(0,t.a)
s.toString
if(u.B(0,new A.aIc(s)))return t}for(w=r.guG(),v=J.a0(w.a),w=new B.cp(v,w.b);w.k();){t=v.gu()
if(u.B(0,new A.aId(" "+B.e(r.gEc().h(0,t.a))+" ")))return t}for(w=r.guG(),v=J.a0(w.a),w=new B.cp(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
HA(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.d_T(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.w,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.C(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
l=C.c.T(B.C(l,k," "))
l=B.et(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a1R(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guG(),a5=B.a3(new B.n(a4,new A.aI2(a1,a6),a4.$ti.i("n<w.E>")))
if(a5!=null)return new B.d(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.w_(s)
t=r!=null
if(t&&s==="pets"){q=$.cZq().h(0,s)
q.toString
p=new A.aI3(a6)
o=new B.n(q,p,B.A(q).i("n<1>"))
for(q=C.b.gI(q),p=new B.cp(q,p);p.k();){n=q.gu()
for(m=a1.guG(),l=J.a0(m.a),m=new B.cp(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.C(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1,!1)
j=C.c.T(B.C(j,i," "))
if(n.b.test(j))return new B.d(k,a2)}}q=$.cZq().h(0,s)
q.toString
if(C.b.B(q,new A.aI4(r))&&!o.ga3(0)){h=o.gI(0)
if(!h.k())B.a5(B.aW())
return new B.d(r,h.gu().a)}}if(t)return new B.d(r,s==="fuel"&&C.b.gE(a4)!=="fuel"?"Car":a2)
g=$.cZq().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.guG(),p=J.a0(q.a),q=new B.cp(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.C(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1,!1)
k=C.c.T(B.C(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.d(l,a2)
if(f==null)f=new B.d(l,d)}}if(f!=null){a0=B.a3(new B.n(g,new A.aI5(a6),B.A(g).i("n<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.d(a4,w==null?$.AG().h(0,s).a:w)}}if(t===0||!F.a2r.j(0,C.b.gE(a4)))for(a4=a1.guG(),w=J.a0(a4.a),a4=new B.cp(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1,!1)
q=v.b
q=B.C(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1,!1)
q=C.c.T(B.C(q,p," "))
if(t.b.test(q))return new B.d(v,a2)}return F.r6}}
A.aIe.prototype={
QL(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.a0(e),t=B.A(w),s=t.i("n<1>"),t=t.i("ep<1,j>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.b.B(d,new A.aIj(r)))continue
if(this.aEU(Math.abs(r.a)))continue
q=o.a===1?o.gW(0):B.a3(new B.ep(new B.n(w,new A.aIk(r),s),new A.aIl(),t))
if(q!=null){p=E.xc(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aEU(d){var w=!1
if(C.e.S(d,100)===0)if(!C.b.B(this.b,new A.aIg(d))){w=B.b("(?<!\\d)"+C.e.a5(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1,!1)
w=w.b.test(this.a)}return w}}
A.arW.prototype={
grf(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.al(B.L(w),B.U(w),B.ab(w),0,0,0,0)
u.e!==$&&B.aB()
u.e=v
t=v}return t},
gjA(){var w=B.x(this.b,x.a)
C.b.C(w,this.f)
return w},
b0Q(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c8J(j),h=new A.c8H(j),g=new A.c8K(),f=new A.c8C(j,new A.c8D(j)),e=j.c,d=$.dOQ().q(e)
if(d==null)d=$.dON().q(e)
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
return new B.I(s,e,v.c)}d=$.dOB().q(e)
r=B.aD(J.bO(j.b,new A.c8A()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjA(),w,B.H(x.a))}q=new A.c8F()
d=$.dOJ().q(e)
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
return i.$1(C.c.T(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dOL().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dOE().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dOG().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.A1(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).j2()
e=B.x(v.b,x.a)
C.b.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dOK().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dOD().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gj9().w_("gifts")
e=v.b
w=J.am(e)
if(w.gt(e)>1&&l!=null)for(e=w.gI(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1,!1).q(e)
if(d!=null){e=new A.c8G(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.am(k)
if(e.gt(k)>1&&J.aE(m)>=e.gt(k)&&B.bj(k,0,x.N).aN(0,new A.c8B(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b9P(){var w,v,u,t,s,r,q,p,o,n=this,m=n.b0Q()
if(m!=null)return m
w=n.c
v=$.dOO().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.A1(w,n.b,t,s).j2()
q=A.A1(w,r.a,"make it "+B.e(u[2]),s).j2()
s=r.b
u=x.a
w=B.x(s,u)
C.b.C(w,q.b)
u=B.bt(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.dn(J.e3_(s)))}p=$.dOH().q(w)
if(p==null)return null
w=new A.c9v(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.A1(n.a,n.b,B.e(u[1])+C.h.ap(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).j2()},
b8P(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1,!1),q=B.x(s.gjA(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.A(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aD(new B.n(m,new A.c9k(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1,!1)
v=!v.b.test(o)}if(v)continue
if(!C.b.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b9H(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dOP().q(n)
if(m==null)return null
w=m.b
v=C.c.R(n,0,w.index)
w=w[1]
w.toString
w=A.d_(w).a
u=B.a3(new B.n(w,new A.c9l(),B.A(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fj(u,D.cs)
s=new A.c9p()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.a0(r);q.k();)w.push(q.gu().aT())
q=o.d
p=A.A1(n,w,v,q).j2()
w=p.b
if(J.aE(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.A1(n,r,v,q).j2()},
aRK(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dOM().q(j)
if(i==null||!C.c.j(C.c.R(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1,!1)))return null
w=C.c.A(C.c.A(C.c.F(C.c.a8(j,i.gbm()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1,!1),new A.c7p()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1,!1),new A.c7q())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1,!1).q(w)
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
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.arW(o,s,j[m],n,B.c([],u),B.H(t)).j2()
s=l.a
C.b.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.dn(B.ei(r,t)))},
j2(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b9P(),j=k==null?l.b9H():k
if(j==null)j=l.aRK()
if(j!=null)return j
k=l.c
w=C.c.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1,!1).q(w)
if(v!=null)if(!J.dk(l.b,new A.c9y())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.T(t)
s=B.b("[.,;!?\\s]+$",!0,!1,!1)
l.w=A.lt(B.C(t,s,""))
w=C.c.R(w,0,u.index)}r=A.d_(C.c.A(C.c.F(B.ap(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1,!1),new A.c9z(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1,!1),new A.c9A()))
if(A.edl(l,r))return new B.I(l.gjA(),l.f,l.r)
A.edo(l,r)
l.aU9(r)
if(!l.aFi(r))l.a9t(r.a)
if(l.w!=null){u=l.f
q=B.aD(u)
if(q==null)q=B.aD(J.bO(l.b,new A.c9B()))
if(q!=null){if(!C.b.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aX(u),s=t.gI(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.b.B(p,new A.c9C(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.k1=k
q.PU()}if(n!==0){l.b8P()
for(k=t.gI(u);k.k();)k.gu().dy=!1}return new B.I(l.gjA(),p,o)},
aFi(d){var w,v,u,t,s,r,q,p,o,n,m=J.bO(this.b,new A.c6g()),l=B.x(m,m.$ti.i("w.E"))
m=d.a
w=B.A(m).i("n<1>")
v=B.x(new B.n(m,new A.c6h(),w),w.i("w.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1,!1)
w=d.gc5()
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
if(n.length!==0)r.push(A.p3(n,n))}s=Math.abs(this.fj(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aU9(d){var w,v,u,t,s,r,q,p=this
d.bX(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1,!1),new A.c7z())
d.bX(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1,!1),new A.c7A())
d.bX(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1,!1),new A.c7B())
d.bX(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1,!1),new A.c7D(d))
A.a2Z(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a2){s=u[w+1]
if(s.a===D.am){t=$.jd().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.A(u)
r=s.c
s=s.i("cl<1>")
q=new B.cl(u,0,t,s)
q.eh(u,0,t,r)
q=B.x(q,v)
q.push(D.Gf)
s=new B.cl(u,t,null,s)
s.eh(u,t,null,r)
C.b.C(q,s)
d.a=q}}d.bX(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.c7E())
if(A.di(d.a).length===0)d.bX(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1,!1),new A.c7F())
d.bX(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1,!1),new A.c7G(d))
p.b_I(d)
p.aVh(d)
p.a.HK(d)
p.aVD(d)
p.aLY(d)},
aVD(d){var w,v,u,t=B.H(x.N)
for(w=J.a0(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.Mj(v))}for(w=A.v7(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bX(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1,!1),new A.c86(this,t,d))},
b_I(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bX(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1,!1),new A.c8v(this))
d.bX(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1,!1),new A.c8w())
d.bX(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1,!1),new A.c8x(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a2)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a2){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a2}}else s=!0}if(s){o=q.a===D.a2?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.am||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.am)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a2){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.jd().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a2||v.j(0,m))&&w[m].a!==D.c0
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a2||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.b.B(C.b.b1(w,r,Math.min(m,u+4)),new A.c8y())||C.b.B(A.di(C.b.b1(w,r,m)),new A.c8z())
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
i=s}h=A.eeC(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aVh(d){var w,v,u=B.aD(J.bO(this.b,new A.c7S()))
if(u!=null&&u.at&&u.y!=null)d.bX(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1,!1),new A.c7T())
if(!C.c.j(d.gc5(),"categor"))return
d.bX(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1,!1),new A.c7U())
w=new A.c80()
v=new A.c7Q(d,new A.c7O(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),1)
d.bX(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),new A.c7V(w))
d.bX(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1,!1),new A.c7W())
d.bX(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1,!1),new A.c7X())},
aLY(d){d.bX(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1,!1),new A.c7h())
d.bX(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1,!1),new A.c7i())
d.bX(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1,!1),new A.c7j())
d.bX(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1,!1),new A.c7k())},
a9t(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aL([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aX(w),u=v.gI(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.Mj(t))}for(u=a9.$ti,t=u.i("ik<1>"),u=u.c,s=B.A(b0),r=s.c,s=s.i("cl<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fz)a8.D(0,q)
if(o===D.c0&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.b.b1(b0,a8.e5(0,I.hL),q)
k=A.v7(l)
if(!(C.b.B(k,new A.c6y(a9))&&C.b.aN(l,new A.c6z())&&C.b.aN(k,new A.c6A(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.am)if(o===D.a2){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.cl(b0,q,a7,s)
n.eh(b0,q,a7,r)
n=n.fC(0,9)
j=new B.ar(n,new A.c6L(),n.$ti.i("ar<aN.E,j>")).a9(0," ")+" "
n=$.dOI()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fz){h=!1
if(i===D.a2)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.ik(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f8(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.am){o=$.jd().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.b.h4(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.b.b1(b0,n,d<o?f[d]:b0.length)
o=B.a3(a0)
a1=(o==null?a7:o.a)===D.fz?C.b.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.fz)o.push(p)}a3=a6.aZe(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.b.aN(a3,new A.c6M())&&!C.b.B(o,new A.c6N())){a4=a6.abw(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
a5=new A.zJ(a6,n,o,a1,!0).j2()}if(a5!=null){o=B.x(a4,s)
C.b.C(o,a5.b)
C.b.C(t,o)
e=B.c([],a9)
continue}}if(A.di(a3).length===0){n=B.x(w,s)
C.b.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
a5=new A.zJ(a6,n,o,a1,a6.y).j2()}if(a5!=null){C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb8(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.v7(o).length!==0||C.b.B(o,new A.c6O())){n=B.A(a3).i("n<1>")
m=B.x(C.b.b1(e,0,e.length-a3.length),u)
C.b.C(m,B.Jo(new B.n(a3,new A.c6P(),n),1,n.i("w.E")))
C.b.C(m,new B.n(a3,new A.c6Q(o),n))
C.b.C(m,o)
e=m}else{n=B.x(e,u)
C.b.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.abw(e)
n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
if(n.length!==0){a5=new A.zJ(a6,n,o,a1,a6.y).j2()
if(a5!=null){C.b.C(t,a4)
C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gb8(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.Gf)
C.b.C(n,o)
e=n}C.b.C(t,a6.abx(e,!0))
C.b.cM(t,new A.c6R())},
aZe(d){var w,v,u,t=C.b.hW(d,new A.c8h())
if(t<0){w=A.v7(d)
return!new B.n(w,new A.c8i(),B.A(w).i("n<1>")).gI(0).k()&&!C.b.B(d,new A.c8j())?D.cs:d}v=C.b.jZ(d,new A.c8k(),t)
if(v<0)return D.cs
u=C.b.dL(d,v)
return A.v7(u).length===0?D.cs:u},
abx(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.e_&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.A(d).i("n<1>")
r=B.x(new B.n(d,new A.c6k(w),v),v.i("w.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a2)v.push(q)
if(v.length===0)for(v=C.b.gI(r),p=new B.cp(v,new A.c6l()),o=g.b,n=J.am(o);p.k();){m=v.gu()
if(n.ga3(o)||e)w.push(m)}else{l=g.b2M(r,v)
g.x=null
p=B.A(r).i("mo<1>")
k=B.a3(new B.n(new B.mo(r,new A.c6m(),p),new A.c6o(),p.i("n<w.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aKW(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1,!1)
v=new A.qn(C.b.dL(r,C.b.gG(v))).gc5()
v=p.b.test(v)}else v=!1
if(v)s.push(C.b.gG(s).aT())
g.b3K(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.b.B(o.gj9().a,new A.c6p(h)))continue
s.push(E.bcB(A.d3a(h),p))}return s},
abw(d){return this.abx(d,!1)},
b3K(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qn(d).gc5()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1,!1)
if(!v.b.test(w))return
v=B.A(d).i("n<1>")
u=B.aD(new B.n(d,new A.c8X(),v))
t=B.aD(new B.n(d,new A.c8Y(),v))
s=t==null?null:t.z
v=B.aD(new B.n(d,new A.c8Z(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.VV(r,0)}if(q){l=u.w
m.d=l===0?o:B.al(B.L(o),B.U(o),B.ab(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b2M(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c8O()
v=new A.c8L(new A.c8M(A.di(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.b.b1(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.b.b1(a1,0,a2[0]),C.b.b1(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.b.dL(i,f),C.b.b1(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.b.dL(C.b.gG(s),f),C.b.dL(a1,C.b.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.b.b1(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
UW(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.GQ(A.di(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c6w(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fj(d,e){return this.UW(d,e,null)},
aKW(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qn(a9).gc5(),a7=B.b(" ?[.,]",!0,!1,!1),a8=B.C(a6,a7,"")
a7=B.A(a9)
w=a7.i("n<1>")
v=B.x(new B.n(a9,new A.c7_(),w),w.i("w.E"))
u=B.a3(new B.n(a9,new A.c70(),w))
a7=a7.i("ep<1,fd>")
t=new B.ep(new B.n(a9,new A.c71(),w),new A.c76(),a7)
s=B.a3(new B.n(t,new A.c77(),a7.i("n<w.E>")))
if(s==null)s=B.a3(t)
r=B.a3(new B.n(a9,new A.c78(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.VV(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1,!1)
n=C.c.T(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.aKD(a9,b0,a8)
if(m!=null){a7=new E.aP(a4.UW(b0,D.cs,300),a5,"",q,a4.VU(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pt(v)
k=l.a
j=l.b
i=l.c
h=A.di(v)
g=A.GQ(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aSt(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a3(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bu){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.UW(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gj9().w_("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1,!1).q(a8)
if(d!=null){o=o.a
a0=B.a3(new B.n(o,new A.c79(d),B.A(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aP(o,a1,j,q,a4.VU(a9),a5,a5,a5,!1,!1,a4.aZc(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.b.B(a9,new A.c7a()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1,!1)
a3=C.c.T(a8)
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
a2.c=b1.c}if(r!=null)a4.a_3(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
VV(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.al(B.L(w),B.U(w),B.ab(w)-e,12,0,0,0)}return w},
VU(d){var w=B.A(d)
w=new B.ep(new B.n(d,new A.c92(),w.i("n<1>")),new A.c93(),w.i("ep<1,j>")).a9(0," ")
return B.C(w,"_"," ")},
a_3(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gj9().nE(w)
if(v!=null)d.fE(v.a)
else{d.b=null
d.y=A.d3a(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aSt(d,e){var w,v,u,t=$.e1M()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a3(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.e1J()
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
w=A.MB(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1,!1)
return t.b.test(d)&&J.dt(this.b)&&this.f.length===0},
aZc(d,e,f){var w=B.aD(new B.n(d,new A.c8f(),B.A(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
aKD(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga2Y().a
v=a3.gbbH()
r=v==null?d:v.a
v=new A.c9g(a6,w,new A.c9f(a6))
t=new A.c9i(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.A(a4).i("n<1>")
v=B.x(new B.n(a4,new A.c94(),v),v.i("w.E"))
o=A.GQ(A.di(v),a4)
n=!1
if(o!=null)if(!D.eNQ.j(0,B.a3(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dOF()
l=!0
if(!v.b.test(a6)){v=$.d92()
if(!v.b.test(a6)){v=$.d91()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.b.iY(w,new A.c95(q)).a)
if(a2.a!=null)return new B.d(C.b.iY(w,new A.c96(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dOR()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a3(new B.n(w,new A.c97(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.d91().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a3(new B.n(w,new A.c98(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.d92()
if(h.b.test(a6)&&w.length!==0){i=C.b.gE(w).a
if(i===s)a3=d
else a3=new B.d(v?s:q,i)
return a3}if(a2.a!=null){g=t.$1(a0)
if(g!=null)return new B.d(g,a2.a)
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
a3=new B.d(a3,a2.a)}else a3=new B.d(s,a3)
return a3}return d}if(m){g=t.$1(a1)
if(g!=null)return new B.d(q,g)
if(C.b.gE(w).d)if(l){a3=B.b("\\b(?:move|transfer|took|take|pull)",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.d(q,s)
return d}w=$.dOC()
if(w.b.test(a6)&&A.v7(a4).length<3){i=a3.gTd()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kD.prototype={}
A.zJ.prototype={
gw2(){var w,v,u=this,t=u.f
if(t===$){w=J.bO(u.b,new A.bHa())
v=B.x(w,w.$ti.i("w.E"))
u.f!==$&&B.aB()
u.f=v
t=v}return t},
rV(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gw2()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.b.ce(t,new A.bGy())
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
if(!C.c.bG(r," two")){s=s
s.toString
s=C.c.bG(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.A(e).c
q=u==="first"?B.be(e,0,B.d4(2,"count",x.S),t).dD(0):B.be(e,e.length-2,f,t).dD(0)}return new B.d(q,C.c.T(C.c.dh(d,v.index,w.gbm()," ref")))}}v=$.ayM()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aD(new B.n(e,new A.bGz(B.aq(t,f)),B.A(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.T(C.c.dh(d,v.index,p.gbm()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1,!1)
if(v.b.test(d)){o=B.aD(new B.n(e,new A.bGA(),B.A(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.A(e).i("d6<1>"),e=new B.d6(e,v),e=new B.b2(e,e.gt(0),v.i("b2<aN.E>")),t=this.a.a.a,s=B.A(t).i("n<1>"),v=v.i("aN.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.Mj(r)
k=B.x(l,B.G(l).c)
C.b.ce(k,new A.bGB())
j=B.a3(new B.n(t,new A.bGC(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f8(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aM(C.c.bp(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.bkG(" ref ",3)
o=B.fJ(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.b.ce(n,new A.bGD())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1,!1)
return new B.d(e,C.c.T(B.C(m,v," ")))},
pi(d){var w,v,u,t
for(w=J.aX(d),v=w.gI(d);v.k();){u=v.gu()
t=u.aT()
t.db=null
u.db=t}for(v=J.a0(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.qn(u).gc5():null}},
j2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.b.B(b8,new A.bGP()))return b6
w=new A.qn(b8).gc5()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1,!1)
w=B.C(w,v,b7)
v=B.b("\\s+",!0,!1,!1)
u=C.c.F(C.c.F(C.c.T(B.C(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1,!1),"it was")
if(u.length===0)return b6
w=b5.gw2()
v=B.A(w).i("n<1>")
t=B.aD(new B.n(w,new A.bGQ(),v))
if(t==null)t=B.aD(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1,!1)
if(s.b.test(u)){b8=J.bO(b5.b,new A.bGR())
r=B.x(b8,b8.$ti.i("w.E"))
b8=r.length
if(b8===0)return C.c.aa(u,"undo")&&t!=null?b5.uH(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.aby(p,w)}return new A.kD(B.ei(r,B.A(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.jd().j(0,n)){s=$.ayM()
s=!s.b.test(u)&&b5.Ed(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.pi(B.c([t],x.R))
w=B.A(b8).i("n<1>")
k=B.x(new B.n(b8,new A.bH1(),w),w.i("w.E"))
b8=B.be(k,k.length-l,b6,B.A(k).c)
j=new A.bB(D.e_,new B.ar(b8,new A.bH2(),b8.$ti.i("ar<aN.E,j>")).a9(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.d3a(j)
t.Q=!1}else b5.a.a_3(t,j)
return new A.kD(B.aL([t],x.a),C.j)}}i=b5.ZJ(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1,!1)
s=s.b.test(u)}else s=!1
if(s){b5.pi(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kD(B.aL([t],x.a),C.j)}s=$.dIi()
g=s.q(u)
f=b5.rV(u)
e=B.aD(new B.n(w,new A.bH3(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.b.B(b8,new A.bH4())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.A(m).i("n<1>")
a0=B.x(new B.n(m,new A.bH5(e),d),d.i("w.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.pi(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kD(B.ei(a0,B.A(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rV(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.n(w,new A.bH6(a7),v),v.i("w.E"))
w=$.ayM()
if(w.b.test(u))return b5.uH(a0)
return b5.a96(a0,C.c.T(C.c.F(C.c.R(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.n(w,new A.bH7(f),v),v.i("w.E"))
return b5.uH(b8)}v=$.ayM()
if(v.b.test(u)){a2=B.b("\\d",!0,!1,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uH(w)
if(d)return b5.uH(f.a)
return b5.Ed(C.c.F(u,v,b7)).length===0?b5.uH(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1,!1)
if(v.b.test(u))return b5.uH(w)
if(g!=null&&m)return b5.a96(w,C.c.T(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aX(w)
b0=B.aD(v.aZ(w,new A.bH8()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.aby(b0,b8)
b8=B.aL([b0],x.a)
b8.C(0,b5.uH(a0).a)
return new A.kD(b8,C.j)}b1=C.c.aa(a9,"ref")||C.c.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bGS(),B.A(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1,!1)
b8=B.C(a9,b8,b7)
s=B.b("\\s+",!0,!1,!1)
b8=C.c.T(B.C(b8,s,b7))
b4=b5.aGt(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.Ed(B.C(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gI(w);b8.k();)b8.gu().dy=!1
C.b.gG(a0).dy=!0
return new A.kD(B.H(x.a),C.j)}return b6}return b5.aGs(B.c([t],x.R),u,!1)},
aby(d,e){d.a=e.a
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
uH(d){var w,v,u
this.pi(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kD(B.ei(d,B.A(d).c),C.j)},
Ed(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1,!1)
if(s.b.test(t))r.push(A.p3(t,t))}r=A.v7(r)
w=B.A(r).i("n<1>")
r=B.x(new B.n(r,new A.bGx(),w),w.i("w.E"))
return r},
UY(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.A(t).i("n<1>")
r=s.i("w.E")
q=B.x(new B.n(t,new A.bGb(),s),r)
p=B.aD(new B.n(t,new A.bGc(),s))
o=B.x(new B.n(t,new A.bGd(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a3(o)
n=r==null?e1:r.z}m=C.b.gG(e3).z!=null&&!C.b.B(t,new A.bGn())?A.enl(e4,e0.a.grf()):e1
l=B.aD(new B.n(t,new A.bGo(),s))
k=B.a3(new B.n(t,new A.bGp(),s))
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
r=r&&!C.b.B(e3,new A.bGq())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dNR.h(0,f)
if(r==null)r=B.b_(f==null?"":f,e1)
if(r==null){r=B.a3(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.pi(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a4(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kD(B.ei(e3,B.A(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.Ed(i).length===0){a1=C.b.gG(e3).aT()
a1.db=null
if(p!=null)a1.p7(p.w,e0.a.d)
return new A.kD(B.H(x.a),B.c([a1],x.R))}a2=e0.Ed(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.b.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1,!1)
if(j.b.test(e4))e=C.b.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.pi(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fj(q[a6],e0.mr(t)))
t.a=t.a<0?-s:s}return new A.kD(B.ei(e3,B.A(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fj(e,e0.mr(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1,!1)
j=j.b.test(e4)}if(j)return new A.kD(B.H(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.b.gW(a2).c.length>3)if(e4===C.b.gW(a2).c)if(q.length===0)if(A.di(a2).length===0)if(e0.a.a.gj9().nE(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.pi(B.c([h],x.R))
h.c=A.lt(C.b.gW(a2).b)
h.as=h.y=h.b=null
return new A.kD(B.aL([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.am)b1.push(b5)}b6=A.di(b1)
b1=e0.a.a
b4=b1.gj9()
b7=B.A(a2).i("ar<1,j>")
b8=b4.nE(new B.ar(a2,new A.bGr(),b7).a9(0,e2))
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
v=B.c([],b0)
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.am){b0=$.cZe()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pt(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.b.B(b6,new A.bGs()))b2=b8
else if(b6.length!==0||b4.HA(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.pi(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.ar(a2,new A.bGt(),b7).a9(0,e2)
return new A.kD(B.ei(e3,B.A(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.Ag(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.pi(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.fd(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.Ra(B.al(2024,1,c7,0,0,0,0),d2.grf())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.ex(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.al(B.L(d3),B.U(d3),B.ab(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.Ra(d7,d2.grf())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.VV(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.a_3(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.di(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kD(B.ei(e3,B.A(e3).c),C.j)},
a96(d,e,f,g){return this.UY(d,e,f,g,!1)},
aGt(d,e,f,g){return this.UY(d,e,f,!1,g)},
aGs(d,e,f){return this.UY(d,e,f,!1,!1)},
mr(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bu)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.p3(u,u))}return t},
ZJ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.A(w).i("n<1>")
u=B.a3(new B.n(w,new A.bGL(),v))
if(u==null||new B.n(w,new A.bGM(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.am)v.push(r)}w=this.a
q=w.fj(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1,!1)
if(t.b.test(d)){e.go=q
return new A.kD(B.aL([e],x.a),C.j)}p=w.a.pt(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.pi(B.c([e],m))
e.bu(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aP(l,t,n,e.d,w.VU(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kD(B.aL([e],x.a),B.c([k],m))}}
A.GW.prototype={
gj9(){var w=this.ch
return w===$?this.ch=new A.aHZ(this.a):w},
aX(d,e,f){return A.A1(this,d,e,f==null?new B.a_(Date.now(),0,!1):f).j2()},
G7(d,e){return this.aX(d,e,null)},
Cd(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aT())
w=this.G7(w,e).c
return w.gaE(w)},
eZ(d){var w=A.d_(d).a
if(C.b.B(w,new A.aJd())||new B.n(w,new A.aJe(),B.A(w).i("n<1>")).gt(0)>=9)return!1
return A.di(w).length!==0||this.k0(d).a!=null},
d_(d){return this.k0(d).a},
k0(d){var w=this.pt(A.d_(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
vu(d,e){var w=this.gj9().nE(d)
w=w==null?null:w.a
return w==null?this.k0(d+" "+e).a:w},
r4(d){var w,v=A.d_(d)
this.HK(v)
w=v.a
w=B.a3(new B.n(w,new A.aJk(),B.A(w).i("n<1>")))
return w==null?null:w.z.a},
gYD(){var w,v=this,u=v.CW
if(u===$){w=new A.aJ7(v).$0()
v.CW!==$&&B.aB()
v.CW=w
u=w}return u},
ga2Y(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.A(u).i("n<1>")
v=B.a3(new B.n(u,new A.aJf(),w))
w=v==null?B.a3(new B.n(u,new A.aJg(),w)):v
u=w==null?C.b.gE(u):w}return u},
gbbH(){var w=B.a3(J.bO(this.gYD(),new A.aJ9()))
return w==null?null:w.b},
gTd(){var w=B.a3(J.bO(this.gYD(),new A.aJl()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a3(new B.n(w,new A.aJm(),B.A(w).i("n<1>")))}return w},
HK(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a0(this.gYD());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f8(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1,!1)
r=u.b.test(t)||C.b.B(q,new A.aJi(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1,!1)
d.bX(r,new A.aJj(v,d))}},
pt(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.A(d),h=new B.ep(new B.n(d,new A.aJa(),i.i("n<1>")),new A.aJb(),i.i("ep<1,j>")).a9(0," "),g=A.GQ(A.di(d),d),f=A.v7(d),e=A.e5Y(f)
i=this.gj9()
w=i.HA(h)
if(w!=null)return new B.aM(w,g==null?e:A.d_Y(g,w),j)
for(v=f.length,u=this.a,t=B.A(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a3(new B.n(u,new A.aJc(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aM(o,!r||f.length===1?"":A.d_Y(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.r)if(B.et(m," ",0))n=B.et(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.et(m,i,0)}else i=!0
l=i?"":g.d
i=B.C(l,"_"," ")
return new B.aM(o,i.length===0?i:i[0].toUpperCase()+C.c.a8(i,1),j)}}if(s)return new B.aM(j,e,j)
k=i.a1R(g)
o=k.a
return new B.aM(o,A.d_Y(g,o),k.b)}}
A.cay.prototype={
dw(d,e){var w,v,u=this,t=$.div.h(0,d)
if(t==null){t=B.b(d,!1,!1,!1)
$.div.n(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.dh(u.b,w.b.index,w.gbm()," , ")
v=B.b("\\s+",!1,!1,!1)
u.b=B.C(t,v," ");++u.ch
return!0},
aKE(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dw("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.caA(e))
if(e.c==null)e.dw("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.caB(e))
e.dw("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.caC(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.caN(e))
e.dw("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.caY(e))
e.dw("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.cb8(e))
e.dw("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.cbj(e))
e.dw("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.cbs(e))
e.dw("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.cbt(e))
e.dw("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.cbu(e))
w=B.b("\\d.*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.cbv(e))
e.dw("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.caD())
if(!e.dw("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.caE(e)))if(!e.dw("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.caF(e)))e.dw("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.caG(e))
e.dw("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.caH(e))
e.dw("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.caI(e))
if(e.f==null)e.dw("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.caJ(e))
if(e.f!=null)if(!(e.dw("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.caK(e))||e.dw("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.caL(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.caM(e))
w=B.b("^[^\\d]*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.caO(e))
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.caP(e))
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.caQ(e))
e.dw("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.caR(e))
e.dw("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.caS(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1,!1).q(e.b)
if(u!=null){e.dw("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.caT(e,u))
if(e.ax)e.dw("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.caU())}e.dw("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.caV(e))
e.dw("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.caW(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dw("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.caX(e))
for(t=0;t<3;++t)if(!e.dw("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.caZ(e)))break
e.dw("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.cb_())
e.dw("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.cb0())
e.dw("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.cb1())
w=B.b(a0,!1,!1,!1)
v=e.b
if(w.b.test(v))if(e.dw("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.cb2(e)))e.dw(a0,new A.cb3())
e.dw("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cb4(e))
if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cb5(e)))if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.cb6(e)))if(!e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.cb7(e)))e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.cb9(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dw("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.cba(e))
if(e.d==null)e.dw("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.cbb(e))
e.dw(a1,new A.cbc(e))
e.dw("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.cbd(e))
e.dw("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.cbe(e))
e.dw("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.cbf(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dw(w[s],new A.cbg(e)))break
e.dw("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.cbh(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dw("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.cbi(e))
if(e.Q){e.dw("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.cbk(e))
if(!e.dw("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.cbl(e)))if(!e.dw("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.cbm(e)))if(!e.dw(a1,new A.cbn(e)))if(!e.dw("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.cbo(e)))e.dw("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.cbp(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dP2()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dw("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.cbq())
w=B.b(a2,!1,!1,!1).b5(0,e.b)
r=B.x(w,B.G(w).i("w.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1,!1)
w=B.C(w,v," ")
v=$.dOW()
w=B.C(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1,!1)
w=B.C(w,v," ")
v=B.b("\\s+",!1,!1,!1)
q=C.c.T(B.C(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.di(A.d_(q).a)
if(p.length===0||new B.n(p,new A.cbr(),B.A(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.c([],x.s)
for(v=[C.c.R(e.b,0,C.b.gW(r).b.index),C.c.a8(e.b,C.b.gW(r).gbm())],n=v.length,s=0;s<n;++s){m=B.a3(A.di(A.d_(v[s]).a))
m=m==null?d:B.a3(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.cbw(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1,!1)
n=C.b.gW(r).b[0]
n.toString
if(v.b.test(n)){v=C.b.gW(r).b[0]
v.toString
v=C.h.S(A.bv(C.c.F(v,B.b(a3,!1,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.b.gW(r).b[0]
v.toString
v=A.bv(C.c.F(v,B.b(a3,!1,!1,!1),""))
k=v}else{v=C.b.gW(r).b[0]
v.toString
v=w.$1(A.bv(C.c.F(v,B.b(a3,!1,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1,!1).b5(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.b("^(?:pair )?boots$",!1,!1,!1),"pair of boots"):q
return f+" "+C.h.ap(h,2)}}
A.Po.prototype={
b1x(d,e,f,g){var w,v,u,t,s,r=null,q=B.aD(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dpo().q(f)
p=!0
if(w!=null)if(A.dcD(q.c)){p=w.b[2]
p.toString
p=A.dcD(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aX(e,v,g)
v=u.a
t=B.aD(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.M5(d,v,p,g)
p=B.bt(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b7y(d,e,f){var w,v,u,t,s,r,q=this
if(q.d7.length===0){w=$.lk()
v=q.ba
w=w.b.test(v)||J.aE(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1,!1)
if(!w.b.test(f))return!1
u=A.d_(q.ba).a
t=A.d_(f).a
w=!0
if(C.b.B(A.di(u),new A.aKl()))if(C.b.B(A.di(t),new A.aKm())){w=B.x(u,x.F)
C.b.C(w,t)
w=C.b.B(A.di(w),new A.aKn(u))}if(w)return!1
s=d.eZ(q.ba)?d.d_(q.ba):null
r=J.uF(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eT(){var w=this,v=A.a8n()
v.KC(w)
v.eo=w.eo
v.jE=w.jE
v.jF=w.jF
v.oz=w.oz
v.nq=w.nq
v.j7=w.j7
return v},
KC(d){var w,v,u,t,s=this
s.bB=d.bB
s.f4=d.f4
s.PH=d.PH
s.hQ=d.hQ
s.fH=d.fH
s.dq=d.dq
s.jV=d.jV
s.lu=d.lu
w=B.x(d.iu,x.S)
s.iu=w
s.lv=d.lv
s.jW=d.jW
s.nr=d.nr
s.lw=d.lw
s.ns=d.ns
s.lZ=d.lZ
s.kp=d.kp
s.nt=d.nt
s.mI=d.mI
s.nu=d.nu
s.jG=d.jG
s.mJ=d.mJ
s.hc=d.hc
s.iK=d.iK
s.jH=d.jH
s.e1=d.e1
s.bv=d.bv
s.dP=d.dP
s.oD=d.oD
s.mM=d.mM
s.iW=d.iW
s.oC=d.oC
s.oB=d.oB
s.mL=d.mL
s.oA=d.oA
s.mK=d.mK
s.nv=d.nv
s.bj=d.bj
w=B.c([],x.R)
for(v=d.f8,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aT())
s.f8=w
w=B.x(d.dF,x.N)
s.dF=w
s.fn=d.fn
s.hq=d.hq
s.f3=d.f3
s.de=d.de
s.d9=d.d9
s.BV=d.BV
s.BW=d.BW
s.ba=d.ba
s.d7=d.d7
s.dU=d.dU
s.hS=d.hS
s.hR=d.hR
s.i5=d.i5},
alb(d){var w,v,u,t=this
if(t.j7==null||t.oz.length===0||t.eo.length===0)return!1
w=t.oz+" "+t.eo
if(w.length+d.length>160)return!1
if(A.c13(w,d))return!0
v=$.lk()
u=t.oz
v=v.b
if(v.test(u)){u=t.eo
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.d33(w,d,t.nq.length===0)},
dJ(d,e,f,g){var w,v,u,t,s=this.aVs(d,e,f,g),r=C.c.T(this.PH+" "+f),q=B.c([],x.R)
for(w=J.a0(s.a);w.k();){v=w.gu()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga3(q)}else q=!1
this.PH=q?r:""
return s},
HX(d,e,f){return this.dJ(d,e,f,null)},
aVs(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.dpE().q(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.H(x.a)
for(v=J.a0(a2);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c4(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(a2,C.j,a0)}}s=A.e5N(a3)
a0=x.R
v=B.c([],a0)
for(u=J.aX(a2),t=u.gI(a2);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.c([C.b.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.p)(q),++p){o=q[p]
n=E.xc(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.el.ac(u)){u=C.bo.h(0,u)
u=C.bX.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(a2,C.j,B.bt(q,x.a))}if(e.f4.length!==0){v=$.ayl()
if(v.b.test(a3))return new B.I(a2,C.j,B.H(x.a))
l=A.edL(e.f4,a3)
e.f4=""
if(l!=null){v=$.lk()
if(!v.b.test(l)){e.f4=l
return new B.I(a2,C.j,B.H(x.a))}a3=l}}if(A.edM(a3,B.aD(a2))){e.f4=a3
return new B.I(a2,C.j,B.H(x.a))}k=A.e5O(a3)
a0=B.c([],a0)
for(v=u.gI(a2);v.k();)a0.push(v.gu().aT())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dIW().q(j)
t=!1
if(u.gaE(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.c.j(r," ")&&$.FC().ac(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaE(a2)){u=$.dIV()
u=u.b.test(j)}else u=!1
if(u)return new B.I(a2,C.j,B.H(x.a))
h=B.aD(a2)
$.d2X=A.dhV(h)
$.dhX=h!=null&&h.e&&h.a>0
g=A.edN(j)
if(g!=null&&e.aX5(a1,a2,j,g,a4))j="make it "+g
f=e.aj_(a1,a2,j,a4)
if(f==null)f=e.Ee(a1,a2,j,a4)
if(!v)k.QL(a0,f.a)
A.e5M(a0,f)
return f},
aX5(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aD(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.lv){l=$.lk()
w=n.eo
if(!l.b.test(w)){l=n.eo
w=B.b("\\d",!1,!1,!1)
l=!(!w.b.test(l)&&A.dhZ(l))}else l=!1}if(l)return!1
v=A.bv(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aX(e)
t=l.cc(e,0,new A.aJY(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eT()
w=B.c([],x.R)
for(r=l.gI(e);r.k();)w.push(r.gu().aT())
q=s.aj_(d,w,f,h)
if(q==null)q=s.Ee(d,w,f,h)
r=q.b
p=J.am(r)
if(p.ga3(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gW(0)===C.b.gG(w)&&Math.abs(r.gW(0).a)===C.h.a4(v)&&r.gW(0).c!==m.c&&J.aE(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aN(0,new A.aJZ(w))&&J.aE(q.a)===l.gt(e)+1},
aj_(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.GW){w=J.am(e)
if(!w.ga3(e))if(w.gG(e).e)if(!i.lv)if(i.iu.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.b.B($.d8N(),new A.aK0(f))){w=$.d8I()
if(!w.b.test(f)){w=$.d8K()
if(!w.b.test(f)){w=$.d8Q()
if(!w.b.test(f)){w=$.d8O()
if(!w.b.test(f)){w=$.dpt()
if(!w.b.test(f)){w=$.d65()
w=!w.b.test(f)}else w=!1
if(!w){w=$.lk()
v=i.eo
w=w.b
u=!1
if(!w.test(v)){v=$.dpl()
t=i.eo
if(!v.b.test(t)){v=$.dpm()
u=i.eo
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.d33(i.eo,f,i.jE.length===0))if(!i.alb(f)){if(!w.test(f)){w=$.cYr()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dpv()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.EA(f),$.dp5(),""),$.dp8(),""),$.dpG(),""),$.cYq(),"bill "),$.dpc(),""),$.dpF()," "),$.dpd(),""),$.dpa(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eT()
w=x.R
v=B.c([],w)
for(u=J.aX(e),t=u.gI(e);t.k();)v.push(t.gu().aT())
s=g.Ee(d,v,f,a0)
r=u.aN(e,new A.aK1(s))
q=C.c.T(A.EA(f))!==C.c.T(f)
p=J.aE(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a8n()
n=o.Ee(d,C.j,C.c.F(f,$.d63(),""),a0).a
g=J.am(n)
if(g.gt(n)!==1)return h
m=g.gW(n)
l=B.ei(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.d65()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.lk()
g=!g.b.test(f)||A.di(A.d_(f).a).length===0}if(g)return h
if(m.a>0){g=$.dpH()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.d6a()
if(v.b.test(g)){g=$.cYq()
g=!g.b.test(f)}else g=!1
if(!g)if(A.di(A.d_(f).a).length===0){g=$.cYq()
if(!g.b.test(f)){g=$.doX()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aK2(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.KC(o)
i.eo=f
i.jF=null
g=B.x(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aP)},
Ee(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.eo
v=d.jF
u=v!=null
t=!1
if(u)if(A.d33(w,a4,d.jE.length===0)){if(d.j7!=null){s=d.oz
s=s.length!==0&&A.c13(s+" "+w,a4)&&!A.c13(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.alb(a4)
else u=!1
if(u){r=d.jE
if(!t){w=d.oz+" "+w
u=d.j7
u.toString
r=d.nq
v=u}d.j7=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aT())
d.KC(v)
d.jF=null
o=d.Ee(a2,s,w+" "+A.dia(a3,a1.a),a5)
s=B.c([],u)
for(q=J.a0(o.a),n=J.am(a3);q.k();){m=q.gu()
l=B.a3(n.aZ(a3,new A.aJC(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aP)}d.j7=d.jF
d.oz=w
d.nq=d.jE
u=A.a8n()
u.KC(d)
d.jF=u
d.hS=w
d.eo=a4
u=x.R
s=B.c([],u)
for(q=J.aX(a3),n=q.gI(a3);n.k();)s.push(n.gu().aT())
d.jE=s
if(q.gaE(a3)){s=$.dNU()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.b.B($.d8N(),new A.aJD(a1)))s=q.gaE(a3)&&A.ee1(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dpy()
if(s.b.test(w)){s=$.dp9()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.c.A(a1.a,$.d6b(),new A.aJE())
s=!1
if(q.gaE(a3)){n=$.d8L()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dpi()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.c.A(C.c.A(C.c.F(C.c.F(C.c.F(a1.a,$.dNZ(),""),$.dNK(),""),$.dOl(),"two times "),$.dOd(),new A.aJF()),$.dMT(),new A.aJG())
a1.a=a4
s=$.d8O().q(a4)
j=s==null?a0:s.b[1]
s=B.aD(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bv(j)*200>i&&A.bv(j)*100<i)a1.a="make it "+j
a4=A.dia(a3,A.EA(a1.a))
a1.a=a4
h=C.c.F(a4,$.d8X(),"")
if(h.length===0&&q.gaE(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.lk()
if(s.b.test(h))a1.a=h
if(q.ga3(a3)){s=$.dJ_().q(a1.a)
s=s==null?a0:s.b[1]
d.hR=s==null?d.hR:s}else{s=$.dJE()
n=a1.a
if(s.b.test(n))d.hR=""}s=a1.a
g=$.dKU().q(s)
k=B.aD(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.di7(n)
s=s[2]
s.toString
s=C.h.a4((n-A.bv(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.i5
o=A.eed(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gI(a3);s.k();)u.push(s.gu().aT())
o=d.N7(a2,a3,d.bH,a5)
A.eee(d,a2,u,o,d.bH)}if(d.i5===f)d.i5=0
if(d.hR.length!==0&&J.dl(o.b)){u=B.a3(a2.aX(C.j,"lunch 1 on "+d.hR,a5).b)
e=u==null?a0:u.d
for(u=J.a0(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
N7(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.am(b9),b6=b5.gt(b9),b7=b4.jV
b4.jV=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.lu
if(w!=null)w=w>=b6||C.b.B(b4.iu,new A.aK4(b6,b9))
else w=!1
if(w){b4.lu=null
b4.iu=B.c([],x.t)
b4.lv=!1}v=new A.aKh(b4,b9)
if(b6>1){w=$.dpp()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aX(b9,"put them together",c1)
b4.ba=""
return u}t=$.dp6().q(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bu(b5-C.h.a4(b5/w))
b4.jV=b7
return v.$1(B.aL([s],x.a))}r=$.doY().q(c0)
q=!1
if(r!=null){p=$.cYs()
o=b4.bj
if(!p.b.test(o)){p=r.b[2]
if(!C.c.aa(p.toLowerCase(),"and")){q=p
q.toString
q=!C.b.B(A.di(A.d_(q).a),new A.aK5())&&b5.B(b9,new A.aK6())}}}if(q){b5=r.b
n=b4.N7(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.lu!=null){m=b4.N7(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bt(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cYt()
if(w.b.test(c0)){s.bu(k)
s.go=0
return v.$1(B.aL([s],x.a))}i=$.d69().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aKi()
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
p=h.gbm()
q=q[1]
q.toString
e=C.c.dh(j,w.index,p,q)
for(w=b5.gI(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aX(b9,e,c1)
for(w=b5.gI(b9);w.k();)w.gu().dy=!1
if(J.dt(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.jV=new B.aM(l,k,e)
return v.$1(B.aL([s],x.a))}}}}f=b4.lu
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.iu.length!==0){q=$.cYt()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.b.nL(b4.iu))
s.bu(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aT()
t.e=!1
return v.$1(B.aL([s,t],x.a))}d=$.dpw().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.k0(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aT()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.lt(b5)
if(w)s.fE(a1)
else s.b=null
return v.$1(B.aL([s],x.a))}a3=$.dpj().q(c0)
if(a3!=null){q=b4.iu
a4=B.a3(new B.ar(q,new A.aK9(b9),B.A(q).i("ar<1,aP>")).n3(0,new A.aKa(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aT()
a4.e=!1
return v.$1(B.aL([a4],x.a))}}q=$.d67()
if(q.b.test(c0)&&b4.iu.length!==0){q=A.d_(c0).a
p=B.A(q).i("n<1>")
a5=B.x(new B.n(q,new A.aKb(),p),p.i("w.E"))
if(a5.length!==1)a6=0
else{q=b4.iu
if(C.b.gW(a5).f)p=C.b.gW(a5).d
else{p=C.b.gW(a5).e
p=(p==null?0:p)*100}a6=C.b.cc(q,p,new A.aKc(b9),x.S)}if(a6>0){s.db=null
s.db=s.aT()
s.bu(a6)
return v.$1(B.aL([s],x.a))}}q=$.cYs()
if(q.b.test(c0)){q=$.lk()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gI(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hW(b9,new A.aKd())
if(a7>=0){q=$.dpz()
q=q.b.test(c0)}else q=!1
if(q){b4.lu=a7
b4.iu=B.c([],x.t)
b4.lv=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gI(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aR_(b8,b9,c0,c1)
a8=new A.aK3(u)
b5=B.c([],q)
o=u.a
a9=J.am(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.am(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.b.B(A.d_(c0).a,new A.aKe())
if(b4.lv&&w){b2=!1
if(b0.length===1)if(C.b.gW(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.b.gW(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.b.gW(b0))<a8.$1(f)&&!C.b.B(A.di(A.d_(c0).a),new A.aKf())}if(b2){a9.h(o,f).bu(a8.$1(f)-a8.$1(C.b.gW(b0)))
C.b.D(b4.iu,C.b.gW(b0))
b5=B.bt(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.lv=!1}if(w&&b0.length===0&&b5.length===1){l=C.b.gW(b5)
if(C.b.j(b4.iu,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bu(a6)
b5=B.bt(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.d67()
w=w.b.test(c0)}else w=!1
if(w){a6=C.b.cc(b4.iu,a8.$1(l),new A.aKg(a8),x.S)
if(a6>0)a9.h(o,l).bu(a6)
return u}}w=$.cYs()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.b.gW(b5)]-a8.$1(C.b.gW(b5))===C.b.cc(b0,0,new A.aK7(a8),x.S)){if(b4.lu!==C.b.gW(b5))b4.iu=B.c([],q)
b4.lu=C.b.gW(b5)
w=B.x(b4.iu,x.S)
C.b.C(w,b0)
b4.iu=w}else if(b5.length===0&&b0.length>1){b4.lu=C.b.gE(b0)
w=x.S
q=b4.iu=B.be(b0,1,null,w).dD(0)
a6=B.be(q,1,null,B.A(q).c).cc(0,a8.$1(C.b.gE(b0)),new A.aK8(a8),w)
w=$.dpn()
if(w.b.test(c0)&&a6>0)a9.h(o,C.b.gE(b0)).bu(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.b.gW(b5)).e){q=$.doZ()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.jV=new B.aM(C.b.gW(b5),p[C.b.gW(b5)],c0)
return u},
aR_(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d64()
if(!a0.b.test(a3)){a0=!1
if(J.dl(a2)){w=$.lk()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.dp0()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aX(a2),u=v.gI(a2);u.k();)w.push(u.gu().aT())
if(d.bj.length!==0&&v.gaE(a2)&&d.dU.length!==v.gt(a2)&&d.f8.length===v.gt(a2)&&B.bj(a2,0,x.a).aN(0,new A.aJp(d))){d.ba=d.bj
d.dU=d.d7=w}t=$.dpr().q(a3)
if(t!=null&&C.c.T(d.bj).toLowerCase()===t.b[2].toLowerCase()&&d.f8.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bj(a2,0,x.a),w=J.a0(a0.a),a0=a0.b,v=new B.bR(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a5(B.aW())
u.b.d=d.f8[u.a].d}d.ba=d.bj=""
a0=t.b
return d.M5(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dpu()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1,!1)
s=d.bj
u=u.b.test(s)}else u=!1
if(u){r=d.bj+" "+a3
w=B.c([],a0)
for(u=d.f8,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aT())
p=a1.aX(w,r,a4)
w=B.c([],a0)
for(u=J.a0(p.a);u.k();){s=u.gu()
o=B.a3(v.aZ(a2,new A.aJq(s)))
w.push(o==null?s:o)}d.bj=r
d.ba=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bj=a3
d.f8=w
m=d.ba.length!==0&&d.dU.length===v.gt(a2)&&B.bj(a2,0,x.a).aN(0,new A.aJr(d))
l=!0
if(!d.d9)if(!d.BV){if(d.BW==null){u=$.lk()
if(!(u.b.test(a3)&&v.B(a2,new A.aJs())))if(d.hQ==null)if(d.dF.length===0)if(d.fn.length===0)if(!d.hq)if(!d.dq)if(!d.fH){u=$.a3m()
s=d.bB
u=u.b.test(s)||C.c.aa(d.bB,"add ")||v.B(a2,new A.aJt())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.M5(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b7y(a1,p,a3))if(!(d.iu.length!==0&&J.dk(p.b,new A.aJu())))if(d.dF.length===0)if(d.fn.length===0)if(!d.hq)if(!v.B(a2,new A.aJv())){if(v.gaE(a2)){v=$.a3m()
v=v.b.test(a3)}else v=!1
if(!v){v=d.ba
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
if(v){v=B.c([],a0)
for(u=d.d7,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aT())
k=a1.aX(v,d.ba+" "+a3,a4)
j=A.e63(d.ba,w)
i=A.dcC(w,p,a3,d.ba,j)
h=A.dcC(d.d7,k,d.ba+" "+a3,"",!1)
v=p.b
u=J.am(v)
if(u.ga3(v)){s=p.c
g=s.gaE(s)&&C.b.B(A.d_(a3).a,new A.aJw())}else g=!1
if(!j){f=!1
if(!g){s=$.dpf()
s=s.b.test(a3)}else s=!1
if(!s){s=$.lk()
if(!s.b.test(a3))if(u.ga3(v)){v=p.c
if(!v.ga3(v)){v=C.b.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.ayk()
v=!v.b.test(a3)&&!C.b.B(w,new A.aJx(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bB=""
d.ba=d.ba+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aX(u),o=s.gI(u);o.k();)v.push(o.gu().aT())
d.dU=v
v=B.c([],a0)
for(u=s.gI(u),s=x.i;u.k();){o=u.gu()
e=B.a3(new B.n(w,new A.aJy(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.b.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaE(v)&&J.dt(p.b)}else v=!0
if(v){d.ba=w.length===0?a3:""
d.d7=w}else if(d.ba.length===0||J.dl(p.b)){d.ba=a3
d.d7=w}else{w=p.c
v=!1
if(w.ga3(w))if(A.cG1(a3)||a3.split(" ").length<4){w=$.ayl()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.ba=d.ba+" "+a3}a0=B.c([],a0)
for(w=J.a0(p.a);w.k();)a0.push(w.gu().aT())
d.dU=a0
return p},
M5(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b1x(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.de
v=$.dpx()
if(v.b.test(d4))v=2
else{v=$.dp4()
v=v.b.test(d4)?1:0}c9.de=v
if(c9.dF.length!==0){u=A.d_(d4).a
v=x.s
t=B.c([],v)
for(s=$.dpB().b5(0,d4),s=new B.dC(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aJI(),B.A(u).i("n<1>")).gt(0)
o=t.length===c9.dF.length
if((s===1||o)&&C.b.aN(u,new A.aJJ())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.aX(l,C.b.dQ(c9.dF,0)+" "+j,d5)
l=i.a
C.b.C(m,i.b)}c9.de=0
return new B.I(l,m,B.H(x.a))}if(!A.e60(u))c9.dF=B.c([],v)}h=A.d_Z(d2,d4)
if(h.length>1){c9.dF=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.fn
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1,!1)
if(v.b.test(o)){c9.fn=o
return new B.I(d3,C.j,B.H(x.a))}c9.fn=""
return d2.aX(d3,o,d5)}v=J.aX(d3)
if(v.B(d3,new A.aJK())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.fn=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aD(v.aZ(d3,new A.aJQ()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.b.aN(A.di(A.d_(t).a),new A.aJR())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aX(d3,t,d5)
v=v[2]
v.toString
e=d2.aX(f.a,v,d5)
v=B.bt(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.hq){c9.hq=!1
return d2.aX(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aJS())){t=$.dpg()
t=t.b.test(d4)}else t=!1
if(t){c9.hq=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aD(v.aZ(d3,new A.aJT()))
a0=c9.f3
if(a0!=null&&d!=null){t=$.dph()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.f3=null
t=$.dp2()
if(t.b.test(d4)){v=a0.a
i=d2.aX(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dpb().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.f3=new B.d(t,d.c)}a2=B.aD(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aJU()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1,!1).q(d4).b[0]
t.toString
a3=B.aq(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bu(f+a3)
return new B.I(d3,C.j,B.aL([a2],x.a))}}a4=c9.hQ
a5=c9.fH
a6=c9.dq
c9.hQ=null
c9.dq=c9.fH=!1
if(v.gaE(d3)){t=$.dpq()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gI(d3);v.k();)t.push(v.gu().e)
i=d2.aX(d3,d4,d5)
c9.hQ=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.lk()
if(!s.b.test(d4)){t=$.dp7()
t=!t.b.test(d4)}}if(t){a7=new A.aJH(a4)
t=B.c([],x.R)
for(s=v.gI(d3);s.k();)t.push(s.gu().aT())
s="delete "+d4
i=d2.aX(a7.$1(t),s,d5)
t=i.c
if(t.gaE(t)&&J.dt(i.b))return d2.aX(a7.$1(d3),s,d5)}if(a6){t=$.d68()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaE(d3)){t=$.dpA()
t=t.b.test(d4)}else t=!1
c9.dq=t
if(a5||v.B(d3,new A.aJV())){t=$.q7()
t=t.b.test(d4)}else t=!1
if(t)return d2.aX(d3,"no, "+d4,d5)
a8=c9.BV
c9.BV=!1
a9=c9.BW
c9.BW=null
if(v.B(d3,new A.aJW())){t=$.dpk()
if(t.b.test(d4)){c9.BV=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.dp_()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dps().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.BW=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aD(v.aZ(d3,new A.aJX(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.lk()
t=!t.b.test(d4)}if(t){if(A.Pp(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.k0(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aT()
b3.c=A.lt(b6==null?b1:b6)
if(b5!=null)b3.fE(b5)
return new B.I(d3,C.j,B.aL([b3],x.a))}}}if(v.gaE(d3)){t=$.a3m()
t=t.b.test(d4)}else t=!1
if(t){c9.bB=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bB
c9.bB=""
t=b7.length!==0
if(t){s=$.ayl()
s=s.b.test(d4)}else s=!1
if(s){c9.bB=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a3m()
if(s.b.test(b7)){s=$.q7()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aX(C.j,v.gG(d3).c+" "+d4+" "+C.c.F(b7,B.b("and|then",!0,!1,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.b.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.d9
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1,!1)
c9.d9=s.b.test(d4)&&v.gaE(d3)
b9=A.d_(d4)
if(b8){s=$.q7()
s=s.b.test(d4)}else s=!1
if(s)return d2.aX(d3,"no, "+d4,d5)
if(b8&&!C.b.B(b9.a,new A.aJL())&&d2.eZ(d4)){c9.fH=!0
return d2.aX(d3,"no, "+d4,d5)}c0=$.dp3().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aX(d3,t,d5)
v=v[2]
v.toString
c9.bB=v
return i}s=$.d66()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aX(d3,b7+" "+d4,d5)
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
s.d=new B.a_(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aJM())){t=$.q7()
s=!0
if(!t.b.test(d4)){t=$.dpC()
if(!t.b.test(d4))t=C.b.B(b9.a,new A.aJN())&&C.b.aN(b9.a,new A.aJO())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aX(d3,b7+" "+d4,d5)
if(v.gaE(d3)){q=$.dpe().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aX(d3,"no, "+C.c.T(v),d5)}}c5=B.aD(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.q7()
if(r.b.test(d4)){s=E.pa(d2.aX(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.q7()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.pa(d2.aX(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aX(d3,"no, "+d4,d5)}c7=$.dpI().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.M5(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aX(f.a,v,d5)
v=B.bt(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.e62(d2,d4,d5)
i=d2.aX(d3,d4,d5)
if(c8!=null){c9.bB=". "+c8
return i}if(b8){t=i.c
t=t.gaE(t)&&!C.b.B(b9.a,new A.aJP())}else t=!1
if(t)c9.fH=!0
t=!1
if(v.gaE(d3))if(J.dt(i.b)){s=i.c
if(s.ga3(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1,!1)
t=t.b.test(d4)}}if(t)c9.bB="add a tip of"
else{if(J.dt(i.b)){t=i.c
t=t.ga3(t)&&d2.eZ(d4)}else t=!1
if(t)c9.bB=v.ga3(d3)?d4:". "+d4}return i}}
A.tp.prototype={
a0(){return"K."+this.b}}
A.bB.prototype={
glK(){var w,v=this,u=v.a
A:{if(D.am===u||D.c0===u||D.fz===u){w=v.c
break A}if(D.a2===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dZ===u){w="^"
break A}if(D.j2===u){w="%"
break A}if(D.yE===u){w="@"
break A}if(D.e_===u){w="*"
break A}w=null}return w}}
A.qn.prototype={
gc5(){var w=this.a
return new B.ar(w,new A.aGV(),B.A(w).i("ar<1,j>")).a9(0," ")},
bX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glK()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a3(d.t6(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.b.dm(s,new A.aGT(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.b.b1(r,j,i))
if(h==null)continue
r=B.x(C.b.b1(g.a,0,j),w)
C.b.C(r,h)
C.b.C(r,C.b.dL(g.a,i))
g.a=r
t=j<s.length?s[j]+J.rD(h,0,new A.aGU(),u):l}}}
A.p4.prototype={}
var z=a.updateTypes(["r(bB)","z<bB>(cK,z<bB>)","z<bB>?(cK,z<bB>)","r(qp)","j(bB)","r(Ep)","j(e2)","z<bB>(k,z<bB>)","r(z<bB>)","z<bB>?(k,k,z<bB>[k?])","z<bB>(ed,k,z<bB>{start:a_?})","z<bB>?(j,z<bB>[k])","k(bB,bB)","z<bB>?(bB,a_)","p4?()","bB?(cK,z<bB>,j?{own!r})","t(z<bB>,z<bB>)","t(z<bB>)","t(z<bB>,k,k)","fd(bB)","z<bB>?(r(aP))","bB(bB,k)","k(bB)","j?(j)","es(es,qp)","t(bB)","k(k,bB)","bB(k)","bN<j,p4>()","p4()","j(j)","r(j)"])
A.cFz.prototype={
$1(d){var w=this.a
return C.e.a5(B.eo(B.L(w),B.U(w),B.ab(w),0,0,0,0,0).dn(B.eo(B.L(d),B.U(d),B.ab(d),0,0,0,0,0)).a,864e8)},
$S:90}
A.cG_.prototype={
$2(d,e){return B.c([new A.bB(D.dZ,new B.ar(e,new A.cG0(),B.A(e).i("ar<1,j>")).a9(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cG0.prototype={
$1(d){return d.b},
$S:z+4}
A.cFA.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cFB.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cFC.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cFN.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.b_(t,null)
w=t==null?D.X9.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.aa(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.rq(B.L(u),B.U(u)-w,B.ab(u))),e)}u=u
u.toString
u=C.c.aa(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cFQ.prototype={
$2(d,e){var w,v,u=d.b,t=D.kN.h(0,u[2])
t.toString
w=C.e.S(B.dH(this.a)-t,7)
u=u[1]
u.toString
v=B.aq(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cFR.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.Ag(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.rq(B.L(v),B.U(v)-1,w)),e)}return v},
$S:z+2}
A.cFS.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kN.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dH(this.b)-w+7,e)},
$S:z+1}
A.cFT.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cFU.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cFV.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cFW.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kN.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dH(this.b)-w-7,e)},
$S:z+1}
A.cFD.prototype={
$2(d,e){var w,v=D.kN.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dH(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cFE.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cFF.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cFG.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cFZ.prototype={
$1(d){var w=this.a,v=C.b.bp(w.a,C.b.gE(d))
return v<1||!D.eQE.j(0,w.a[v-1].c)},
$S:z+8}
A.cFH.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.rq(B.L(w),B.U(w)-1,B.ab(w))),e)}else w=null
return w},
$S:z+2}
A.cFI.prototype={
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
A.cFJ.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.b_(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.aa(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cFK.prototype={
$2(d,e){var w,v=D.kN.h(0,d.b[1])
v.toString
w=C.e.S(B.dH(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cFX.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cFY(w)
u=g==null
t=A.rq(u?B.L(r.b):g,e,d)
if(u){u=r.b
s=A.rq(B.L(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.rq(B.L(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cFY.prototype={
$1(d){return J.a3T(this.a.$1(d))},
$S:90}
A.cFL.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.Ag(u)
if(w==null)v=null
else{u=D.hj.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b_(v==null?"":v,null))}return v},
$S:z+2}
A.cFM.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.Ag(u)
if(w==null)v=null
else{u=D.hj.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b_(v==null?"":v,null))}return v},
$S:z+2}
A.cFO.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aq(v,null)
w=D.hj.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cFP.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.Ag(u)
if(w==null)return null
u=this.a
v=A.rq(B.L(u),B.U(u),w)
if(v.e3(u))v=A.rq(B.L(u),B.U(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cA_.prototype={
$4$start(d,e,f,g){var w=new B.ar(f,new A.cA4(),B.A(f).i("ar<1,j>")).a9(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bB(D.j2,w,"",0,null,!1,!1,0,new B.fd(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cA4.prototype={
$1(d){return d.b},
$S:z+4}
A.cA9.prototype={
$1(d){var w=this.a,v=D.kN.h(0,C.c.F(d,B.b("s$",!0,!1,!1),""))
v.toString
return w.fi(B.ct(C.e.S(v-B.dH(w),7),0,0,0,0,0).a)},
$S:161}
A.cAf.prototype={
$2(d,e){var w=this.a,v=A.rq(B.L(w),d,e)
return v.dH(w)?A.rq(B.L(w)+1,d,e):v},
$S:489}
A.cyl.prototype={
$2(d,e){return B.c([new A.bB(D.j2,new B.ar(e,new A.cy8(),B.A(e).i("ar<1,j>")).a9(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cy8.prototype={
$1(d){return d.b},
$S:z+4}
A.czR.prototype={
$3(d,e,f){var w=A.Ag(d)
return w==null?null:this.a.$4$start(C.az,f,e,A.d4L(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cym.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cyn.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cyy.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cyJ.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cyU.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.aq(w,null))},
$S:z+2}
A.cz4.prototype={
$2(d,e){var w=d.b,v=D.hj.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.Ag(w)
if(w==null)w=1}return this.a.$4$start(C.bu,1,e,this.b.$2(v,w))},
$S:z+1}
A.czf.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hj.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.Ag(v)
if(v==null)v=1
return this.a.$4$start(C.bu,1,e,this.b.$2(u,v))},
$S:z+1}
A.czq.prototype={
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
return this.a.$4$start(C.aO,w,e,this.b.$1(u))},
$S:z+1}
A.czB.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aO,1,e,this.b.$1(w))},
$S:z+1}
A.cA8.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.e8
break
case"w":w=C.aO
break
case"m":w=C.az
break
default:w=C.bu
break}return w},
$S:1313}
A.czL.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.b_(w,null)
if(w==null){v=D.X9.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cyo.prototype={
$2(d,e){this.a.bX(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1,!1),new A.cy7(this.c,e))},
$S:151}
A.cy7.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cyp.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.Ag(t)
v=C.b.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bB(D.j2,C.b.gE(e).b,"",0,u,!1,!1,0,new B.fd(v.a,v.b,A.d4L(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cyq.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.b.gE(e)],t)
C.b.ce(s,new A.cy6())
return B.c([C.b.gE(s)],t)},
$S:z+1}
A.cy6.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.czM.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bB(D.j2,d.b,"",0,null,!1,!1,0,new B.fd(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.cyr.prototype={
$2(d,e){var w,v=d.b,u=D.hj.h(0,v[1])
u.toString
v=v[2]
w=B.b_(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.U(v)?B.L(v)+1:B.L(v)}return this.b.$2(C.b.gE(e),B.al(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cys.prototype={
$2(d,e){var w=C.b.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.al(B.aq(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cyt.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.aq(t,null)
t=C.b.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.b.gE(e)
switch(u[2]){case"weeks":u=v.fi(B.ct(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.al(B.L(v)+w,B.U(v),B.ab(v)-1,0,0,0,0)
break
default:u=B.al(B.L(v),B.U(v)+w,B.ab(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cG2.prototype={
$1(d){return d.a!==D.am},
$S:z+0}
A.cG3.prototype={
$1(d){return d.c},
$S:z+4}
A.cG4.prototype={
$1(d){return d.b},
$S:z+4}
A.ctd.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dVi(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dkQ(q,u))return r.b}return null},
$S:z+14}
A.aI_.prototype={
$1(d){return!d.r},
$S:6}
A.aIb.prototype={
$1(d){return A.xT(d)===this.a},
$S:3}
A.aIc.prototype={
$1(d){return A.xT(d)===this.a},
$S:3}
A.aId.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.xT(d)+" ")},
$S:3}
A.aI2.prototype={
$1(d){return this.a.gEc().h(0,d.a)===A.xT(this.b.c)},
$S:6}
A.aI3.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aI4.prototype={
$1(d){var w=A.d_T(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aI5.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aI6.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aI7.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aI9.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.aIa.prototype={
$1(d){return J.q(B.a3(d.e.a),"food")},
$S:z+3}
A.aI8.prototype={
$1(d){return d.a===D.am&&$.e1I().j(0,d.c)},
$S:z+0}
A.aI0.prototype={
$1(d){return J.q(B.a3(d.e.a),"gifts")},
$S:z+3}
A.aI1.prototype={
$1(d){var w=d.c
return!D.eQr.j(0,w)&&!D.ePc.j(0,w)},
$S:z+3}
A.cG6.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga5w();++w)v.push(w)
return new B.i9(d.a5x(v),x.X).h0(0)},
$S:0}
A.cG7.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cG8.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cG9.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cGa.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aIf.prototype={
$2(d,e){return e.length-d.length},
$S:61}
A.aIm.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.ayi().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.Fp(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.dcy(d.h(0,3))
u=d.h(0,5)==null?0:A.dcy(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qE.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bV(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aIn.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aIt.prototype={
$3(d,e,f){var w,v,u=$.ayj().h(0,f.toLowerCase())
u.toString
w=A.dcw(e)
this.a.push(new B.d(w,u))
v=$.doS()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.dcx(w,u)
return u},
$S:1315}
A.aIo.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aIp.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aIq.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.d_V(t)
s.toString
if(!E.Fp(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.aa(t,"pound")){w=$.doT()
v=C.c.a8(this.a.a,d.gbm())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.dcw(w)
v=d.h(0,3)
v=B.b_(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.ayi().ac(t)||d.h(0,3)!=null)s=A.dcx(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aIr.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.aq(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aIs.prototype={
$1(d){var w=E.xc(d.b),v=$.qk
if(v.length===0)v=$.ho
return w.a===v},
$S:110}
A.aIj.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aIk.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:110}
A.aIl.prototype={
$1(d){return d.b},
$S:1316}
A.aIg.prototype={
$1(d){return d.a===this.a},
$S:110}
A.aIh.prototype={
$1(d){return d.ch==null},
$S:2}
A.aIi.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c8J.prototype={
$1(d){var w=this.a
return A.A1(w.a,w.b,d,w.d).j2()},
$S:1317}
A.c8H.prototype={
$1(d){return this.a.fj(C.b.iY(A.d_(d).a,new A.c8I()),D.cs)},
$S:72}
A.c8I.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c8K.prototype={
$1(d){return C.h.ap(d/100,2)},
$S:40}
A.c8D.prototype={
$1(d){var w,v=A.d_(d)
A.a2Z(v,this.a.d,!1)
w=v.a
w=B.a3(new B.n(w,new A.c8E(),B.A(w).i("n<1>")))
return w==null?null:w.w},
$S:262}
A.c8E.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c8C.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.grf()
u=d.d
t=C.e.a5(v.dn(B.al(B.L(u),B.U(u),B.ab(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aT()
v.db=null
v.p7(s,w.d)
f.push(v)},
$S:1318}
A.c8A.prototype={
$1(d){return d.e},
$S:2}
A.c8F.prototype={
$1(d){return A.di(A.d_(d).a).length!==0},
$S:3}
A.c8G.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.a0(A.A1(w.a,B.c([],x.R),d,w.d).j2().b);w.k();)v.push(w.gu().c)
return v},
$S:207}
A.c8B.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:110}
A.c9v.prototype={
$1(d){return this.a.fj(C.b.iY(A.d_(d).a,new A.c9w()),D.cs)},
$S:72}
A.c9w.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c9k.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c9l.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c9p.prototype={
$1(d){return J.bO(d,new A.c9r()).cc(0,0,new A.c9s(),x.S)},
$S:106}
A.c9r.prototype={
$1(d){return d.e},
$S:2}
A.c9s.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c7p.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c7q.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c9y.prototype={
$1(d){return d.e},
$S:2}
A.c9z.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c9A.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c9B.prototype={
$1(d){return d.e},
$S:2}
A.c9C.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c6g.prototype={
$1(d){return d.e},
$S:2}
A.c6h.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c7z.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c7A.prototype={
$2(d,e){return B.c([C.b.kS(e,new A.c7x())],x.U)},
$S:z+1}
A.c7x.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c7B.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c7D.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1,!1),v=C.c.T(C.c.R(this.a.gc5(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c7E.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c7F.prototype={
$2(d,e){var w
if(!C.b.gG(e).f){w=d.b[1]
w.toString
w=B.aq(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c7G.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c7s(),B.A(r).i("n<1>")).gt(0)<=1||C.b.gG(e).f||C.b.gG(e).a!==D.a2)return t
r=s.a
if(!B.be(r,C.b.bp(r,C.b.gG(e))+1,t,B.A(r).c).B(0,new A.c7t())){r=C.b.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.b.gE(e).c==="bus"||C.b.gE(e).c==="flight"){r=s.a
r=B.be(r,C.b.bp(r,C.b.gG(e))+1,t,B.A(r).c).a6S(0,new A.c7u())
w=B.x(r,r.$ti.i("w.E"))
if(C.b.B(w,new A.c7v())||A.di(w).length!==0)return t
v=C.b.bp(s.a,C.b.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a2||s===D.c0||u.c==="and"}else s=!1
if(s)return t}s=new B.ar(e,new A.c7w(),B.A(e).i("ar<1,j>")).a9(0," ")
if(A.MB(C.b.gE(e).c)!=null||C.b.gE(e).c==="iphone"||C.b.gE(e).c==="ps"||C.b.gE(e).c==="galaxy"||C.b.gE(e).c==="ipad")r=C.b.gE(e).c==="ps"?"playstation":C.b.gE(e).c
else r="number_name"
return B.c([A.p3(s,r)],x.U)},
$S:z+2}
A.c7s.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c7t.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c7u.prototype={
$1(d){return d.a!==D.a2},
$S:z+0}
A.c7v.prototype={
$1(d){return d.a===D.c0||d.c==="and"},
$S:z+0}
A.c7w.prototype={
$1(d){return d.b},
$S:z+4}
A.c86.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.jd().j(0,t)||!this.b.j(0,t))return null
if(!(J.dk(this.a.b,new A.c84(t))||A.MB(t)!=null))return null
t=this.c
w=C.c.T(C.c.a8(t.gc5(),d.gbm()))
v=C.c.T(C.c.R(t.gc5(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.an5)
return t},
$S:z+2}
A.c84.prototype={
$1(d){return d.e&&A.Mj(d).j(0,this.a)},
$S:2}
A.c8v.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.aq(p,q)
v=C.b.kS(e,new A.c8t())
if(w<2||w>30)return q
p=B.A(e).i("n<1>")
p=B.x(new B.n(e,new A.c8u(),p),p.i("w.E"))
p=B.c([new A.bB(D.a2,v.b,"",this.a.fj(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.am){r=B.b("^(?:at|for|each|apiece)$",!0,!1,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c8t.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c8u.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.c8w.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.c8x.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.aq(t,u)
v=C.b.kS(e,new A.c8s())
return B.c([new A.bB(D.a2,v.b,"",this.a.fj(v,D.cs)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c8s.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c8y.prototype={
$1(d){var w,v
if(d.a===D.am){w=d.c
v=$.jd().j(0,w)
w=!v&&C.c.bG(w,"s")}else w=!1
return w},
$S:z+0}
A.c8z.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.c7S.prototype={
$1(d){return d.e},
$S:2}
A.c7T.prototype={
$2(d,e){var w=null,v=d.b,u=B.be(e,e.length-v[1].split(" ").length,w,B.A(e).c),t=new B.ar(u,new A.c7L(),u.$ti.i("ar<aN.E,j>")).a9(0," ")
if($.jd().j(0,v[1])||C.b.B(e,new A.c7M()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bB(D.e_,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c7L.prototype={
$1(d){return d.b},
$S:z+4}
A.c7M.prototype={
$1(d){return d.a!==D.am},
$S:z+0}
A.c7U.prototype={
$2(d,e){return B.c([D.an2],x.U)},
$S:z+1}
A.c80.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.T(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1,!1)
if(s.b.test(t))return u
w=new B.ar(e,new A.c82(),B.A(e).i("ar<1,j>")).a9(0," ")
s=t.length
if(s!==0){v=C.c.nC(w.toLowerCase(),t)
if(v>=0)t=C.c.R(w,v,v+s)}return new A.bB(D.e_,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c82.prototype={
$1(d){return d.b},
$S:z+4}
A.c7O.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.oZ(C.c.R(e,0,t.index)),r=C.c.a8(e,d.gbm()),q=B.b("\\d",!0,!1,!1),p=q.b.test(s)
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
$S:492}
A.c7Q.prototype={
$2(d,e){var w=this.a
return w.bX(d,new A.c7R(w,e,this.b,this.c))},
$S:1320}
A.c7R.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc5(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.c.T(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbm()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.oZ(q)
p.toString
if(C.c.bG(q,C.c.T(p)))if(A.MB(n[1])!=null){q=B.b("\\d",!0,!1,!1)
u=C.c.R(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1,!1)
w=C.c.a8(r,d.gbm())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bB(D.e_,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.b.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c7V.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c7W.prototype={
$2(d,e){return B.c([new A.bB(D.e_,C.b.gE(e).b,C.b.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c7X.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c7h.prototype={
$2(d,e){return C.b.b1(e,0,e.length-1)},
$S:z+1}
A.c7i.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.A(e).c
v=B.be(e,0,B.d4(t,"count",x.S),w)
v=B.c([new A.bB(D.fz,new B.ar(v,new A.c7g(),v.$ti.i("ar<aN.E,j>")).a9(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.b.C(v,B.be(e,t,u,w))
return v},
$S:z+2}
A.c7g.prototype={
$1(d){return d.b},
$S:z+4}
A.c7j.prototype={
$2(d,e){return B.c([new A.bB(D.fz,new B.ar(e,new A.c7f(),B.A(e).i("ar<1,j>")).a9(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c7f.prototype={
$1(d){return d.b},
$S:z+4}
A.c7k.prototype={
$2(d,e){return B.c([new A.bB(D.fz,"",C.b.B(e,new A.c7e())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c7e.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c6y.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c6z.prototype={
$1(d){var w=d.a
return w===D.am||w===D.fz},
$S:z+0}
A.c6A.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c6L.prototype={
$1(d){return d.glK()},
$S:z+4}
A.c6M.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e_)if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c6N.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c6O.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c6Q.prototype={
$1(d){var w=d.a
if(w!==D.dZ)w=w===D.yE&&!C.b.B(this.a,new A.c6x())
else w=!0
return w},
$S:z+0}
A.c6x.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c6P.prototype={
$1(d){return d.a===D.c0},
$S:z+0}
A.c6R.prototype={
$1(d){return!d.e},
$S:2}
A.c8h.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c8i.prototype={
$1(d){var w=$.cZe()
return!w.b.test(d.c)},
$S:z+0}
A.c8j.prototype={
$1(d){return d.z!=null||d.a===D.e_},
$S:z+0}
A.c8k.prototype={
$1(d){var w
if(d.a!==D.c0){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c6k.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:z+0}
A.c6l.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c6m.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dZ)if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c6o.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c6p.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c7r.prototype={
$1(d){return d==="and"||d==="&"?d:A.lt(d)},
$S:21}
A.c8X.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c8Y.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c8Z.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c8M.prototype={
$1(d){return C.b.B(this.a,new A.c8N(d))},
$S:18}
A.c8N.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c8O.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c8V(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.b.B(d,new A.c8P())||C.b.B(e,new A.c8Q())?2.5:4)
else w=0
v=A.di(d)
u=A.di(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a3M()
s=C.b.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.b.B(v,new A.c8R())
s=C.b.B(u,new A.c8S())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a3M()
s=C.b.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.b.aZ(t[q],new A.c8T()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.c0){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.b.b1(p,0,o))>0&&k.$1(C.b.dL(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aD(new B.n(d,new A.c8U(),B.A(d).i("n<1>")))
if(l!=null){t=$.cZl()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c8V.prototype={
$1(d){var w=A.v7(d).length
return w+(J.dk(d,new A.c8W())?1:0)},
$S:z+17}
A.c8W.prototype={
$1(d){return d.z!=null||d.a===D.e_},
$S:z+0}
A.c8P.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c8Q.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c8R.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c8S.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c8T.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c8U.prototype={
$1(d){return d.a!==D.c0},
$S:z+0}
A.c8L.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.c0){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.e_)w=(q==null?null:q.a)!==D.c0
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
if(f===0)if(d.length!==0){v=$.a3M()
u=C.b.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a3M()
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
if(p)if(r){w=$.a3M()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dZ&&q.a!==D.c0)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cZl()
w=C.b.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cZl()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c6w.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:205}
A.c7_.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.c70.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c71.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c76.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c77.prototype={
$1(d){return d.e},
$S:493}
A.c78.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c79.prototype={
$1(d){var w,v
if(!d.r){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.T(v)
w=v}else w=!1
return w},
$S:6}
A.c7a.prototype={
$1(d){return d.y},
$S:z+0}
A.c92.prototype={
$1(d){return d.a!==D.c0},
$S:z+0}
A.c93.prototype={
$1(d){return d.b},
$S:z+4}
A.c8f.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c9f.prototype={
$1(d){return C.c.b5("@",C.c.R(this.a,0,d)).gt(0)},
$S:26}
A.c9g.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbm()-1)].a},
$S:82}
A.c9i.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lt(w)}return w},
$S:82}
A.c94.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.c95.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c96.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c97.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c98.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bHa.prototype={
$1(d){return d.e},
$S:2}
A.bGy.prototype={
$2(d,e){return C.e.bi(Math.abs(d.a),Math.abs(e.a))},
$S:159}
A.bGz.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a5(w,100)===v},
$S:2}
A.bGA.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bGB.prototype={
$2(d,e){return C.e.bi(e.length,d.length)},
$S:61}
A.bGC.prototype={
$1(d){return d.a===this.a.b&&!d.r},
$S:6}
A.bGD.prototype={
$2(d,e){return C.e.bi(d.a,e.a)},
$S:1322}
A.bGP.prototype={
$1(d){return d.Q},
$S:z+0}
A.bGQ.prototype={
$1(d){return d.dy},
$S:2}
A.bGR.prototype={
$1(d){return d.db!=null},
$S:2}
A.bH1.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.bH2.prototype={
$1(d){return d.b},
$S:z+4}
A.bH3.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bH4.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bH5.prototype={
$1(d){return d!==this.a},
$S:2}
A.bH6.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:2}
A.bH7.prototype={
$1(d){return!C.b.j(this.a.a,d)},
$S:2}
A.bH8.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bGS.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bGx.prototype={
$1(d){var w=$.cZe()
return!w.b.test(d.c)},
$S:z+0}
A.bGb.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bGc.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.bGd.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bGn.prototype={
$1(d){return d.a===D.j2},
$S:z+0}
A.bGo.prototype={
$1(d){return d.a===D.j2},
$S:z+0}
A.bGp.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.bGq.prototype={
$1(d){return d.at},
$S:2}
A.bGr.prototype={
$1(d){return d.c},
$S:z+4}
A.bGs.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bGt.prototype={
$1(d){return A.lt(d.c)},
$S:z+4}
A.bGL.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bGM.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bJs.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.p3(w,w))}return v},
$S:z+1}
A.bJt.prototype={
$1(d){return!d.e&&A.Mj(d).j(0,this.a.b[1])},
$S:2}
A.bJu.prototype={
$1(d){return d.e},
$S:2}
A.bJF.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bJN.prototype={
$1(d){return d.dy},
$S:2}
A.bJV.prototype={
$1(d){var w=this.a.rV(d)
return w==null?null:B.aD(w.a)},
$S:143}
A.bJX.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1,!1),v=C.c.T(d)
return w.b.test(v)},
$S:3}
A.bJU.prototype={
$2(d,e){this.a.pi(d)
J.rE(d,e)
this.b.r.C(0,d)
return!0},
$S:1323}
A.bJO.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bJP.prototype={
$1(d){return d.bu(this.a)},
$S:9}
A.bJW.prototype={
$1(d){return this.a.fj(this.b,this.c.mr(d))},
$S:1324}
A.bJQ.prototype={
$1(d){return d.bu(this.a.$1(d))},
$S:9}
A.bJR.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bu(w.b)},
$S:9}
A.bJS.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a)},
$S:9}
A.bJT.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a)},
$S:9}
A.bJv.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.bJw.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a)},
$S:9}
A.bJx.prototype={
$1(d){return d.bu(Math.abs(d.a)+this.a)},
$S:9}
A.bJy.prototype={
$1(d){return d.bu(this.a.$1(d))},
$S:9}
A.bJz.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bu(Math.abs(w)*v)},
$S:9}
A.bJA.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a.fj(this.b,D.cs))},
$S:9}
A.bJB.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a4(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bu(w+(u?v:-v))},
$S:9}
A.bJC.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bJD.prototype={
$1(d){return d.bu(Math.abs(d.a)*this.a)},
$S:9}
A.bJE.prototype={
$1(d){return d.bu(this.a.$1(d))},
$S:9}
A.bJG.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bu(w)},
$S:9}
A.bJH.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a)},
$S:9}
A.bJI.prototype={
$1(d){return Math.abs(d.a)===this.a.fj(this.b[0],this.c.mr(d))},
$S:2}
A.bJJ.prototype={
$1(d){return d.bu(this.a.fj(this.b[1],this.c.mr(d)))},
$S:9}
A.bJK.prototype={
$1(d){return C.e.a5(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bJL.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bu(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bJM.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bu(this.a.fj(w,this.c.mr(d)))},
$S:9}
A.bKo.prototype={
$1(d){var w,v=C.b.hW(this.a,d)
if(v<0||v>3)return null
w=D.Pd[v]
return B.c([D.vd,A.p3(w,w),D.Gh],x.U)},
$S:z+20}
A.bKg.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.d_(u)
u=this.a
A.a2Z(w,u.d,!1)
t=w.a
t=B.a3(new B.n(t,new A.bKe(),B.A(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bKf(u,v))},
$S:z+2}
A.bKe.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.bKf.prototype={
$1(d){var w=this.a.grf(),v=d.d
return C.e.a5(w.dn(B.al(B.L(v),B.U(v),B.ab(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bKh.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.r4(v)
return w==null?null:this.b.$1(new A.bKd(w))},
$S:z+2}
A.bKd.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bKi.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bKj.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bKk.prototype={
$2(d,e){return this.a.length===2?D.dih:D.cKB},
$S:z+1}
A.bKl.prototype={
$2(d,e){return B.c([e[0],e[1],D.Gg],x.U)},
$S:z+1}
A.bKm.prototype={
$2(d,e){var w=this.a,v=C.b.hW(w,new A.bKc(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.Pd[u]
return B.c([D.vd,A.p3(w,w),D.Gh],x.U)},
$S:z+2}
A.bKc.prototype={
$1(d){return A.Mj(d).j(0,this.a.b[2])},
$S:2}
A.bKn.prototype={
$2(d,e){var w=C.b.hW(e,new A.bKb()),v=B.c([C.b.gE(e)],x.U)
C.b.C(v,C.b.dL(e,w))
v.push(D.Gi)
C.b.C(v,C.b.b1(e,2,w))
return v},
$S:z+1}
A.bKb.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bJr.prototype={
$1(d){var w,v=d==null?null:this.a.rV(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.b.gW(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.b.gW(v.a):null},
$S:1325}
A.bJa.prototype={
$1(d){return d.e=!1},
$S:9}
A.bJb.prototype={
$1(d){return d.bu(C.h.ex(Math.abs(d.a)/100)*100)},
$S:9}
A.bJc.prototype={
$1(d){return d.e=!1},
$S:9}
A.bJj.prototype={
$1(d){return d.bu(d===this.a?this.b:this.c)},
$S:9}
A.bJk.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fj(this.b[0],this.c.mr(d))
else w=!1
return w},
$S:2}
A.bJl.prototype={
$1(d){return d.bu(this.a.fj(this.b[1],this.c.mr(d)))},
$S:9}
A.bJm.prototype={
$1(d){return d.bu(this.a.fj(this.b,this.c.mr(d)))},
$S:9}
A.bJn.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bJo.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.bJp.prototype={
$1(d){return d.bu(this.a)},
$S:9}
A.bJq.prototype={
$1(d){return d.bu(Math.abs(d.a)*this.a)},
$S:9}
A.bJd.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bJe.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bu(Math.abs(w)+v)},
$S:9}
A.bJf.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bJg.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bJh.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bu(w)},
$S:9}
A.bJi.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bu(Math.abs(u)+w)},
$S:9}
A.bJY.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bJZ.prototype={
$1(d){d.fE(this.a.a)
d.y=null
return d},
$S:9}
A.bK_.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1,!1)
return w.b.test(d.c)},
$S:z+0}
A.bK3.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.bK4.prototype={
$1(d){return d.e=!1},
$S:9}
A.bK5.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bK6.prototype={
$1(d){return d.e=!1},
$S:9}
A.bK7.prototype={
$1(d){return d.e=!1},
$S:9}
A.bK8.prototype={
$1(d){return d.e=!1},
$S:9}
A.bK9.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bKa.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bK0.prototype={
$2(d,e){return d+e.a},
$S:36}
A.bK1.prototype={
$1(d){var w
if(d!==C.b.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lt(w)}},
$S:9}
A.bK2.prototype={
$1(d){return d.bu(d===this.a?this.b:this.c)},
$S:9}
A.bKG.prototype={
$2(d,e){return new A.bB(D.a2,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bKH.prototype={
$1(d){var w=this.b.a,v=B.A(w).i("n<1>")
w=B.x(new B.n(w,new A.bKI(),v),v.i("w.E"))
return this.a.fj(d,w)},
$S:z+22}
A.bKI.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.bKu.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bKv.prototype={
$2(d,e){return B.c([C.b.gE(e)],x.U)},
$S:z+1}
A.bKw.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.aq(v,null)
return w>1&&!C.b.gG(e).f?B.c([this.a.$2(C.b.gE(e),this.b.$1(C.b.gE(e))*w)],x.U):null},
$S:z+2}
A.bKy.prototype={
$2(d,e){var w,v=this.a.$1(C.b.gE(e)),u=d.b,t=u[3]
t.toString
w=B.aq(t,null)
t=C.b.gE(e)
return B.c([this.b.$2(t,C.h.a4(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bKz.prototype={
$2(d,e){var w=B.A(e).i("n<1>"),v=B.x(new B.n(e,new A.bKt(),w),w.i("w.E")),u=this.a.$1(C.b.gE(v))-this.b.fj(C.b.gG(v),D.cs)
return u>0?B.c([this.c.$2(C.b.gE(v),u)],x.U):null},
$S:z+2}
A.bKt.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bKA.prototype={
$2(d,e){var w,v=B.A(e).i("n<1>"),u=B.x(new B.n(e,new A.bKs(),v),v.i("w.E"))
v=d.b[2]
v.toString
w=B.aq(v,null)
return w>1?B.c([this.a.$2(C.b.gE(u),this.b.$1(C.b.gE(u))*w)],x.U):null},
$S:z+2}
A.bKs.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bKB.prototype={
$2(d,e){var w=C.b.kS(e,new A.bKr()),v=C.b.gE(e),u=this.b.fj(C.b.gE(e),D.cs),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.aq(t,null))],x.U)
if(w===C.b.gE(e))t.push(w)
return t},
$S:z+1}
A.bKr.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bKC.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.aq(p,null)
p=!0
if(w>=2)if(!C.b.gE(e).f){p=B.b("s ",!0,!1,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.b.kS(e,new A.bKq())
if(u!==C.b.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.b.b1(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.am){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bKq.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bKD.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bKE.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.b.kS(e,new A.bKp())
return B.c([],x.U)},
$S:z+2}
A.bKp.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.bKF.prototype={
$2(d,e){var w=this,v=w.a.$1(C.b.gE(e))-w.b.fj(w.c,D.cs)
return v>0?B.c([w.d.$2(C.b.gE(e),v)],x.U):null},
$S:z+2}
A.bKx.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aJd.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aJe.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.aJk.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aJ7.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aJ8(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.c.T(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bG(s," account"))j.$2(C.c.R(s,0,s.length-8),t)
r=C.b.gE(s.split(" "))
if(B.et(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.et(s," ",0)&&s.length>6)j.$2(C.c.R(s,0,3)+" "+C.c.a8(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cBl[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.c.bZ(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1,!1))
if(n&&t.c===p||C.b.B(l,new A.aJ5(q))){for(o=J.a0(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.b.ce(k,new A.aJ6())
return k},
$S:494}
A.aJ8.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:273}
A.aJ5.prototype={
$1(d){return J.dk(this.a.a,new A.aJ4(d))},
$S:3}
A.aJ4.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.aa(w,d)},
$S:3}
A.aJ6.prototype={
$2(d,e){return C.e.bi(e.a.length,d.a.length)},
$S:495}
A.aJf.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aJg.prototype={
$1(d){return d.d},
$S:12}
A.aJ9.prototype={
$1(d){return d.a==="cash"},
$S:496}
A.aJl.prototype={
$1(d){return d.a==="savings"},
$S:496}
A.aJm.prototype={
$1(d){return!d.d},
$S:12}
A.aJi.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aJj.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.MB(u.b)!=null&&!D.eQx.j(0,u.b),s=this.b,r=C.c.oZ(C.c.R(s.gc5(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1,!1)
s=C.c.a8(s.gc5(),d.gbm())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bB(D.yE,new B.ar(e,new A.aJh(),B.A(e).i("ar<1,j>")).a9(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aJh.prototype={
$1(d){return d.b},
$S:z+4}
A.aJa.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.aJb.prototype={
$1(d){return d.c},
$S:z+4}
A.aJc.prototype={
$1(d){return!d.r&&A.xT(d.b)===A.xT(this.a.c)},
$S:6}
A.aJ2.prototype={
$1(d){var w=$.doW()
return!w.b.test(d.c)},
$S:z+0}
A.aJ3.prototype={
$1(d){return d.b},
$S:z+4}
A.bVT.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bVU.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bVV.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bW5.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bWg.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bWr.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bWC.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWD.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.di(A.d_(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bWE.prototype={
$1(d){var w,v=$.d2X
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bVQ(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bWF.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bWG.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bVW.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bVX.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bVY.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bVZ.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bW_.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bW0.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bW1.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bW2.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bW3.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bW4.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bW6.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bW7.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bW8.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bW9.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bWa.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bWb.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bWc.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bWd.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bWe.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWf.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bWh.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bWi.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bWj.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bWk.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bWl.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWm.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bv(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bv(w)}return"refund rent deposit "+C.h.ap(v-w,2)},
$S:0}
A.bWn.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWo.prototype={
$1(d){var w,v=$.ayN(),u=d.h(0,0)
u.toString
if(v.b.test(u)){v=d.h(0,2)
v.toString
v=A.bv(v)
u=d.h(0,3)
u.toString
u=v>A.bv(u)
v=u}else v=!1
if(v){v=d.h(0,1)
u=d.h(0,2)
u.toString
u=A.bv(u)
w=d.h(0,3)
w.toString
w=B.e(v)+" "+C.h.ap(u-A.bv(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bWp.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bWq.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.b(" (?:company|provider)",!1,!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bWs.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bWt.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bWu.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bWv.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bWw.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bWx.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bWy.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bWz.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWA.prototype={
$1(d){var w=B.b("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bWB.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bVR.prototype={
$1(d){var w=this.a
return C.b.B(d.e.a,w.gb8(w))},
$S:z+3}
A.bVS.prototype={
$1(d){return C.b.j(d.e.a,"tools")},
$S:z+3}
A.bVN.prototype={
$1(d){var w=B.aL(["food","eat","groceries"],x.N)
return C.b.B(d.e.a,w.gb8(w))},
$S:z+3}
A.bWH.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bWI.prototype={
$1(d){var w=$.cZg()
return w.b.test(d)&&A.di(A.d_(d).a).length!==0},
$S:3}
A.bVO.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bVP.prototype={
$1(d){d.toString
return A.bv(d)},
$S:1329}
A.bY0.prototype={
$1(d){return d.length!==0},
$S:3}
A.c07.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.c_Q.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.c12.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1,!1)
return C.c.T(B.C(d,w," "))},
$S:21}
A.c11.prototype={
$1(d){return this.a.$1(C.c.F(A.EA(d),$.d8X(),""))},
$S:21}
A.c10.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bv(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ap(w,2)
else{v=v[0]
v.toString}return v},
$S:1330}
A.c08.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c09.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.c0a.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.c0b.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.c0c.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c0d.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.c0e.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.c0p.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.c0A.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c0L.prototype={
$1(d){var w=$.d8L(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.c0W.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c0X.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c0Y.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c0Z.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1_.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.c0f.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c0g.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c0h.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bv(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bv(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.b("boots",!1,!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.c0i.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.c0j.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c0k.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bv(u)
w=v[2]
w.toString
if(u>A.iS(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c0l.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u<A.bv(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c0m.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u<A.bv(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c0n.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c0o.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.c0q.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.c0r.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.di(A.d_(v).a).length!==0){v=w[2]
v.toString
v=A.di(A.d_(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.c0s.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.c0t.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c0u.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c0v.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.c0w.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c0x.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.c0y.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.c0z.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.c0B.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.c0C.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u>A.bv(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c0D.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.c0E.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.c0F.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c0G.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.c0H.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.c0I.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c0J.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.c0K.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.c0M.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.c0N.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c0O.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c0P.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ap(A.bv(w)/2,2)},
$S:0}
A.c0Q.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.c0R.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.c0S.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.c0T.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.c0U.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c0V.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ap(A.bv(w)/2,2)},
$S:0}
A.c06.prototype={
$2(d,e){return d+" "+C.h.ap(e,2)},
$S:1331}
A.c05.prototype={
$1(d){var w=this.a
return w.gTb().j(0,d)?w.ja(d):null},
$S:82}
A.c_R.prototype={
$1(d){return C.c.T(d).length!==0},
$S:3}
A.c04.prototype={
$2(d,e){var w
d.db=null
d.db=d.aT()
d.bu(e)
w=this.a
w.bj=w.ba=w.bB=""
return new B.I(this.b,C.j,B.aL([d],x.a))},
$S:1332}
A.c_S.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.c_T.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.c_V.prototype={
$1(d){return!d.e},
$S:2}
A.c_W.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.c_X.prototype={
$1(d){return d.b===C.b.gE(this.a)+d.a},
$S:485}
A.c_Y.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.c02.prototype={
$1(d){var w=this.a
return B.aD(new B.n(w,new A.c03(C.c.T(d).toLowerCase()),B.A(w).i("n<1>")))},
$S:143}
A.c03.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.b.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.c_Z.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.c0_.prototype={
$1(d){return d.y!=null},
$S:2}
A.c00.prototype={
$1(d){return d.y},
$S:447}
A.c01.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.c_U.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c1I.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.c1R.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.c1S.prototype={
$1(d){return d.a},
$S:1333}
A.c1T.prototype={
$2(d,e){return e},
$S:19}
A.c17.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c1t.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1,!1)
w=B.dm(B.C(d,w,""))
return w==null?0:w},
$S:64}
A.c1a.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.c1b.prototype={
$1(d){return d<J.aE(this.a)},
$S:18}
A.c1c.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c1l.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c18.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.a0(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1334}
A.c19.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aT()
e.$1(u)}w=this.a
w.bj=w.ba=w.bB=""
return new B.I(this.b,C.j,B.bt(d,x.a))},
$S:1335}
A.c1m.prototype={
$1(d){return d.d=this.a},
$S:9}
A.c1n.prototype={
$1(d){return d.e},
$S:2}
A.c1o.prototype={
$1(d){return d.fE(this.a)},
$S:9}
A.c1p.prototype={
$1(d){return d.e=!1},
$S:9}
A.c1q.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.c1r.prototype={
$1(d){return d.bu(this.a)},
$S:9}
A.c1u.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.b.h4(w)
return C.b.h0(w)},
$S:40}
A.c1s.prototype={
$1(d){var w=this.a
return d.bu((C.e.S(w,10)*10+C.e.a5(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.c1d.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.c1e.prototype={
$1(d){return d.fE(this.a)},
$S:9}
A.c1f.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lt(w)},
$S:9}
A.c1g.prototype={
$1(d){return d.e=!1},
$S:9}
A.c1h.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.c1i.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.EB(d,w)===Math.abs(d.a)}return w},
$S:2}
A.c1j.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c1k.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c1W.prototype={
$1(d){return C.b.B(this.a,new A.c1X(d))},
$S:3}
A.c1X.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c1U.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c1V.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c1N.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c1O.prototype={
$1(d){return d.e},
$S:2}
A.c1P.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c1Q.prototype={
$1(d){return d.e},
$S:2}
A.c1v.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bj(this.a,0,x.a),v=J.a0(w.a),w=w.b,u=new B.bR(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a5(B.aW())
r=s.a
q=s.b
p.push(A.Bs(q,t.mI[r])?q:t.mI[r])}return p},
$S:240}
A.c1w.prototype={
$1(d){return A.Pp(d,this.a)},
$S:2}
A.c1x.prototype={
$1(d){return d.e},
$S:2}
A.c1y.prototype={
$1(d){return A.Pp(d,this.a)},
$S:2}
A.c1J.prototype={
$1(d){return d.length>2},
$S:3}
A.c1K.prototype={
$1(d){var w=this.a
return C.b.B(C.c.bZ(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1,!1)),w.gb8(w))},
$S:2}
A.c1L.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.c1M.prototype={
$1(d){return d.e},
$S:2}
A.c1G.prototype={
$1(d){return C.c.T(C.c.F(d,B.b("^(?:the|my) ",!1,!1,!1),""))},
$S:21}
A.c1H.prototype={
$1(d){return d.length!==0},
$S:3}
A.c1F.prototype={
$1(d){return C.b.B(this.a,new A.c1E(d))},
$S:3}
A.c1E.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.c1A.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.al(B.L(v),B.U(v),B.ab(v),0,0,0,0)}d.bu(C.h.a4(e/f))
v=B.al(B.L(u),B.U(u)+f,B.ab(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.fd(C.az,1,u,v,w===!0)},
$S:1336}
A.c1z.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c1D.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aT()
v.bu(Math.abs(v.a)*d)
w=this.b
w.bj=w.ba=w.bB=""
return new B.I(this.c,C.j,B.aL([v],x.a))},
$S:467}
A.c1B.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c1C.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.cbx.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.cby.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.T(u))
return" "},
$S:0}
A.caA.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caB.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caC.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.caN.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caY.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cb8.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cbj.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bG(v,"off")){v=B.b("\\d",!1,!1,!1)
w=C.c.R(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.cbs.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cbt.prototype={
$1(d){var w=this.a,v=w.y,u=D.kJ.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.cbu.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.cbv.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caD.prototype={
$1(d){},
$S:10}
A.caE.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caF.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caG.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caH.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))
v=v[2]
v.toString
w.f=A.bv(C.c.F(v,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caI.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caJ.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caK.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caL.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caM.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caO.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caP.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kJ.h(0,u[1])
u.toString
u=1/u}else{u=D.kJ.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.caQ.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.caR.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.caS.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caT.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iS(C.c.T(t))
w=d.b[1]
w.toString
v.x=u+t*A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))
v.ax=!0},
$S:10}
A.caU.prototype={
$1(d){},
$S:10}
A.caV.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caW.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caX.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.caZ.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iS(C.c.T(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bv(C.c.F(q,B.b(s,!1,!1,!1),""))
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
t.a.d=A.bv(C.c.F(r,B.b(s,!1,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bv(C.c.F(q,B.b(s,!1,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bv(C.c.F(r,B.b(s,!1,!1,!1),""))},
$S:10}
A.cb_.prototype={
$1(d){},
$S:10}
A.cb0.prototype={
$1(d){},
$S:10}
A.cb1.prototype={
$1(d){},
$S:10}
A.cb2.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cb3.prototype={
$1(d){},
$S:10}
A.cb4.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cb5.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cb6.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cb7.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cb9.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bv(C.c.F(v,B.b("[.,]+$",!1,!1,!1),""))
w.at=!0},
$S:10}
A.cba.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbb.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kJ.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.cbc.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iS(C.c.T(v))+1
w.Q=!0},
$S:10}
A.cbd.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.cbe.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.bZ(u,B.b("[ ,]+",!1,!1,!1))
w=new B.n(u,new A.caz(),B.A(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.caz.prototype={
$1(d){return!D.eNh.j(0,d)},
$S:3}
A.cbf.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cbg.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iS(C.c.T(w))},
$S:10}
A.cbh.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cbi.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iS(C.c.T(w))}},
$S:10}
A.cbk.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iS(C.c.T(w))}},
$S:10}
A.cbl.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iS(C.c.T(v))+1}return w.z=v},
$S:10}
A.cbm.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.cbn.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iS(C.c.T(v))+1}return w.z=v},
$S:10}
A.cbo.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.cbp.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.cbq.prototype={
$1(d){},
$S:10}
A.cbr.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cbw.prototype={
$1(d){return A.jv(this.a,C.h.ap(d,d===C.h.hG(d)?0:2))},
$S:4}
A.aJo.prototype={
$1(d){var w=d.a
if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)&&w!==D.a2
else w=!0
return w},
$S:z+0}
A.aJz.prototype={
$1(d){return d.b},
$S:z+4}
A.aJA.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJB.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aKl.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKm.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aKn.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aJY.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.aJZ.prototype={
$1(d){return d===C.b.gG(this.a)&&!d.e},
$S:2}
A.aK0.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.aK1.prototype={
$1(d){return J.dk(this.a.a,new A.aK_(d))},
$S:2}
A.aK_.prototype={
$1(d){return A.Bs(this.a,d)},
$S:2}
A.aK2.prototype={
$1(d){var w=this.a
return C.b.B(B.c(d.c.toLowerCase().split(" "),x.s),w.gb8(w))},
$S:2}
A.aJC.prototype={
$1(d){return A.Bs(d,this.a)},
$S:2}
A.aJD.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:83}
A.aJE.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.d_(t).a
if(w.length!==1||C.b.gW(w).a!==D.a2){u=u[0]
u.toString
return u}v=C.b.gW(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ap(v.d/100,2):v.e)},
$S:0}
A.aJF.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aJG.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aK4.prototype={
$1(d){return d>=this.a||!J.cm(this.b,d).e},
$S:18}
A.aKh.prototype={
$1(d){var w=this.a
w.bj=w.ba=""
return new B.I(this.b,C.j,d)},
$S:1338}
A.aK5.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aK6.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aKi.prototype={
$1(d){var w=A.d_(d).a,v=B.A(w)
return B.a3(new B.ep(new B.n(w,new A.aKj(),v.i("n<1>")),new A.aKk(),v.i("ep<1,t>")))},
$S:263}
A.aKj.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aKk.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aK9.prototype={
$1(d){return J.cm(this.a,d)},
$S:1339}
A.aKa.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aKb.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aKc.prototype={
$2(d,e){return d-Math.abs(J.cm(this.a,e).a)},
$S:19}
A.aKd.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aK3.prototype={
$1(d){return Math.abs(J.cm(this.a.a,d).a)},
$S:26}
A.aKe.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aKf.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKg.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:19}
A.aK7.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:19}
A.aK8.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:19}
A.aJp.prototype={
$1(d){return A.Bs(d.b,this.a.f8[d.a])},
$S:28}
A.aJq.prototype={
$1(d){return A.Bs(d,this.a)},
$S:2}
A.aJr.prototype={
$1(d){return A.Bs(d.b,this.a.dU[d.a])},
$S:28}
A.aJs.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aJt.prototype={
$1(d){return d.dy},
$S:2}
A.aJu.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aJv.prototype={
$1(d){return d.dy},
$S:2}
A.aJw.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aJx.prototype={
$1(d){return A.Pp(d,this.a)},
$S:2}
A.aJy.prototype={
$1(d){return A.Bs(d,this.a)},
$S:2}
A.aJn.prototype={
$1(d){var w
if(d.a===D.am){w=$.jd().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aJI.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aJJ.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a2)if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aJK.prototype={
$1(d){return d.e},
$S:2}
A.aJQ.prototype={
$1(d){return d.e},
$S:2}
A.aJR.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aJS.prototype={
$1(d){return d.e},
$S:2}
A.aJT.prototype={
$1(d){return d.e},
$S:2}
A.aJU.prototype={
$1(d){return d.dy},
$S:2}
A.aJH.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bj(d,0,x.a),v=J.a0(w.a),w=w.b,u=new B.bR(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a5(B.aW())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:128}
A.aJV.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aJW.prototype={
$1(d){return d.e},
$S:2}
A.aJX.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.Pp(d,w.a)||A.Pp(d,w.b)}else w=!1
return w},
$S:2}
A.aJL.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aJM.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aJN.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aJO.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a2)if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aJP.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.cGb.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.aGV.prototype={
$1(d){return d.glK()},
$S:z+4}
A.aGT.prototype={
$1(d){return d>=this.a.b.index},
$S:18}
A.aGU.prototype={
$2(d,e){return d+e.glK().length+1},
$S:z+26}
A.cC6.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zI.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fG.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fG.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:498}
A.cC5.prototype={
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
$S:498}
A.cGf.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.C(v,d,e)},
$S:172}
A.cGg.prototype={
$1(d){return D.fG.ac(d)||D.zI.ac(d)||d==="hundred"},
$S:3}
A.cDk.prototype={
$1(d){return new A.bB(D.a2,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cD5.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:40}
A.cDe.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a2}else w=!1
return w},
$S:18}
A.cD4.prototype={
$1(d){return d.a===D.a2},
$S:z+0}
A.cGd.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cGe(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cGe.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.T(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.c.bp(r,":")
p=C.c.R(r,0,q).split("=")
o=B.c([],t)
for(n=C.c.T(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.p4(o,B.cH(C.c.T(p[1])),e)
for(o=C.c.a8(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.T(o[l])
if(m.length!==0)u.cK(m,new A.cGc(j))}}},
$S:439}
A.cGc.prototype={
$0(){return this.a},
$S:z+29}
A.cG5.prototype={
$2(d,e){return C.c.b5(" ",e).gt(0)+1>d?C.c.b5(" ",e).gt(0)+1:d},
$S:189};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dm8","e5L",30)
w(A,"enm","ekG",6)
v(A.GW.prototype,"gHM","d_",23)
w(A,"eno","ee0",6)
w(A,"enn","edZ",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iY,[A.cFz,A.cG0,A.cFG,A.cFZ,A.cFX,A.cFY,A.cA_,A.cA4,A.cA9,A.cy8,A.czR,A.cA8,A.cG2,A.cG3,A.cG4,A.aI_,A.aIb,A.aIc,A.aId,A.aI2,A.aI3,A.aI4,A.aI5,A.aI6,A.aI7,A.aI9,A.aIa,A.aI8,A.aI0,A.aI1,A.cG6,A.cG7,A.cG8,A.cG9,A.cGa,A.aIm,A.aIn,A.aIt,A.aIo,A.aIp,A.aIq,A.aIr,A.aIs,A.aIj,A.aIk,A.aIl,A.aIg,A.aIh,A.c8J,A.c8H,A.c8I,A.c8K,A.c8D,A.c8E,A.c8C,A.c8A,A.c8F,A.c8G,A.c8B,A.c9v,A.c9w,A.c9k,A.c9l,A.c9p,A.c9r,A.c7p,A.c7q,A.c9y,A.c9z,A.c9A,A.c9B,A.c9C,A.c6g,A.c6h,A.c7x,A.c7s,A.c7t,A.c7u,A.c7v,A.c7w,A.c84,A.c8t,A.c8u,A.c8s,A.c8y,A.c8z,A.c7S,A.c7L,A.c7M,A.c80,A.c82,A.c7g,A.c7f,A.c7e,A.c6y,A.c6z,A.c6A,A.c6L,A.c6M,A.c6N,A.c6O,A.c6Q,A.c6x,A.c6P,A.c6R,A.c8h,A.c8i,A.c8j,A.c8k,A.c6k,A.c6l,A.c6m,A.c6o,A.c6p,A.c7r,A.c8X,A.c8Y,A.c8Z,A.c8M,A.c8N,A.c8V,A.c8W,A.c8P,A.c8Q,A.c8R,A.c8S,A.c8T,A.c8U,A.c8L,A.c6w,A.c7_,A.c70,A.c71,A.c76,A.c77,A.c78,A.c79,A.c7a,A.c92,A.c93,A.c8f,A.c9f,A.c9g,A.c9i,A.c94,A.c95,A.c96,A.c97,A.c98,A.bHa,A.bGz,A.bGA,A.bGC,A.bGP,A.bGQ,A.bGR,A.bH1,A.bH2,A.bH3,A.bH4,A.bH5,A.bH6,A.bH7,A.bH8,A.bGS,A.bGx,A.bGb,A.bGc,A.bGd,A.bGn,A.bGo,A.bGp,A.bGq,A.bGr,A.bGs,A.bGt,A.bGL,A.bGM,A.bJt,A.bJu,A.bJF,A.bJN,A.bJV,A.bJX,A.bJO,A.bJP,A.bJW,A.bJQ,A.bJR,A.bJS,A.bJT,A.bJv,A.bJw,A.bJx,A.bJy,A.bJz,A.bJA,A.bJB,A.bJC,A.bJD,A.bJE,A.bJG,A.bJH,A.bJI,A.bJJ,A.bJK,A.bJL,A.bJM,A.bKo,A.bKe,A.bKf,A.bKd,A.bKi,A.bKj,A.bKc,A.bKb,A.bJr,A.bJa,A.bJb,A.bJc,A.bJj,A.bJk,A.bJl,A.bJm,A.bJn,A.bJp,A.bJq,A.bJd,A.bJe,A.bJf,A.bJg,A.bJh,A.bJi,A.bJY,A.bJZ,A.bK_,A.bK3,A.bK4,A.bK5,A.bK6,A.bK7,A.bK8,A.bK9,A.bKa,A.bK1,A.bK2,A.bKH,A.bKI,A.bKt,A.bKs,A.bKr,A.bKq,A.bKD,A.bKp,A.aJd,A.aJe,A.aJk,A.aJ5,A.aJ4,A.aJf,A.aJg,A.aJ9,A.aJl,A.aJm,A.aJi,A.aJh,A.aJa,A.aJb,A.aJc,A.aJ2,A.aJ3,A.bVT,A.bVU,A.bVV,A.bW5,A.bWg,A.bWr,A.bWC,A.bWD,A.bWE,A.bWF,A.bWG,A.bVW,A.bVX,A.bVY,A.bVZ,A.bW_,A.bW0,A.bW1,A.bW2,A.bW3,A.bW4,A.bW6,A.bW7,A.bW8,A.bW9,A.bWa,A.bWb,A.bWc,A.bWd,A.bWe,A.bWf,A.bWh,A.bWi,A.bWj,A.bWk,A.bWl,A.bWm,A.bWn,A.bWo,A.bWp,A.bWq,A.bWs,A.bWt,A.bWu,A.bWv,A.bWw,A.bWx,A.bWy,A.bWz,A.bWA,A.bWB,A.bVR,A.bVS,A.bVN,A.bWH,A.bWI,A.bVO,A.bVP,A.bY0,A.c07,A.c_Q,A.c12,A.c11,A.c08,A.c09,A.c0a,A.c0b,A.c0c,A.c0d,A.c0e,A.c0p,A.c0A,A.c0L,A.c0W,A.c0X,A.c0Y,A.c0Z,A.c1_,A.c0f,A.c0g,A.c0h,A.c0i,A.c0j,A.c0k,A.c0l,A.c0m,A.c0n,A.c0o,A.c0q,A.c0r,A.c0s,A.c0t,A.c0u,A.c0v,A.c0w,A.c0x,A.c0y,A.c0z,A.c0B,A.c0C,A.c0D,A.c0E,A.c0F,A.c0G,A.c0H,A.c0I,A.c0J,A.c0K,A.c0M,A.c0N,A.c0O,A.c0P,A.c0Q,A.c0R,A.c0S,A.c0T,A.c0U,A.c0V,A.c05,A.c_R,A.c_S,A.c_T,A.c_V,A.c_W,A.c_X,A.c_Y,A.c02,A.c03,A.c_Z,A.c0_,A.c00,A.c01,A.c1I,A.c1R,A.c1S,A.c17,A.c1t,A.c1a,A.c1b,A.c1l,A.c18,A.c1m,A.c1n,A.c1o,A.c1p,A.c1q,A.c1r,A.c1u,A.c1s,A.c1d,A.c1e,A.c1f,A.c1g,A.c1h,A.c1i,A.c1j,A.c1k,A.c1W,A.c1X,A.c1U,A.c1V,A.c1N,A.c1O,A.c1P,A.c1Q,A.c1w,A.c1x,A.c1y,A.c1J,A.c1K,A.c1L,A.c1M,A.c1G,A.c1H,A.c1F,A.c1E,A.c1A,A.c1z,A.c1D,A.c1B,A.c1C,A.cbx,A.cby,A.caA,A.caB,A.caC,A.caN,A.caY,A.cb8,A.cbj,A.cbs,A.cbt,A.cbu,A.cbv,A.caD,A.caE,A.caF,A.caG,A.caH,A.caI,A.caJ,A.caK,A.caL,A.caM,A.caO,A.caP,A.caQ,A.caR,A.caS,A.caT,A.caU,A.caV,A.caW,A.caX,A.caZ,A.cb_,A.cb0,A.cb1,A.cb2,A.cb3,A.cb4,A.cb5,A.cb6,A.cb7,A.cb9,A.cba,A.cbb,A.cbc,A.cbd,A.cbe,A.caz,A.cbf,A.cbg,A.cbh,A.cbi,A.cbk,A.cbl,A.cbm,A.cbn,A.cbo,A.cbp,A.cbq,A.cbr,A.cbw,A.aJo,A.aJz,A.aJA,A.aKl,A.aKm,A.aKn,A.aJZ,A.aK0,A.aK1,A.aK_,A.aK2,A.aJC,A.aJD,A.aJE,A.aJF,A.aJG,A.aK4,A.aKh,A.aK5,A.aK6,A.aKi,A.aKj,A.aKk,A.aK9,A.aKa,A.aKb,A.aKd,A.aK3,A.aKe,A.aKf,A.aJp,A.aJq,A.aJr,A.aJs,A.aJt,A.aJu,A.aJv,A.aJw,A.aJx,A.aJy,A.aJn,A.aJI,A.aJJ,A.aJK,A.aJQ,A.aJR,A.aJS,A.aJT,A.aJU,A.aJH,A.aJV,A.aJW,A.aJX,A.aJL,A.aJM,A.aJN,A.aJO,A.aJP,A.cGb,A.aGV,A.aGT,A.cGg,A.cDk,A.cD5,A.cDe,A.cD4])
w(B.lp,[A.cG_,A.cFA,A.cFB,A.cFC,A.cFN,A.cFQ,A.cFR,A.cFS,A.cFT,A.cFU,A.cFV,A.cFW,A.cFD,A.cFE,A.cFF,A.cFH,A.cFI,A.cFJ,A.cFK,A.cFL,A.cFM,A.cFO,A.cFP,A.cAf,A.cyl,A.cym,A.cyn,A.cyy,A.cyJ,A.cyU,A.cz4,A.czf,A.czq,A.czB,A.czL,A.cyo,A.cy7,A.cyp,A.cyq,A.cy6,A.czM,A.cyr,A.cys,A.cyt,A.aIf,A.aIi,A.c9s,A.c7z,A.c7A,A.c7B,A.c7D,A.c7E,A.c7F,A.c7G,A.c86,A.c8v,A.c8w,A.c8x,A.c7T,A.c7U,A.c7O,A.c7Q,A.c7R,A.c7V,A.c7W,A.c7X,A.c7h,A.c7i,A.c7j,A.c7k,A.c8O,A.bGy,A.bGB,A.bGD,A.bJs,A.bJU,A.bKg,A.bKh,A.bKk,A.bKl,A.bKm,A.bKn,A.bJo,A.bK0,A.bKG,A.bKu,A.bKv,A.bKw,A.bKy,A.bKz,A.bKA,A.bKB,A.bKC,A.bKE,A.bKF,A.bKx,A.aJ8,A.aJ6,A.aJj,A.c10,A.c06,A.c04,A.c_U,A.c1T,A.c1c,A.c19,A.aJB,A.aJY,A.aKc,A.aKg,A.aK7,A.aK8,A.aGU,A.cGf,A.cGe,A.cG5])
w(B.av,[A.qp,A.Ep,A.aHZ,A.aIe,A.arW,A.kD,A.zJ,A.cay,A.bB,A.qn,A.p4])
w(B.mW,[A.ctd,A.aJ7,A.c1v,A.cC6,A.cC5,A.cGd,A.cGc])
v(A.GW,E.qC)
v(A.Po,E.pC)
v(A.tp,B.wH)})()
B.uu(b.typeUniverse,JSON.parse('{"GW":{"qC":[]},"Po":{"pC":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a4
return{l:w("X<j,j>"),I:w("X<j,k>"),M:w("a2<j>"),F:w("bB"),e:w("p4"),U:w("F<bB>"),k:w("F<qp>"),g:w("F<z<bB>>"),R:w("F<aP>"),O:w("F<cr>"),w:w("F<+(cY,j)>"),o:w("F<+(j,cr)>"),m:w("F<+(j,k)>"),c:w("F<+(t,z<k>)>"),f:w("F<+(k,j)>"),A:w("F<+(k,k,aP)>"),s:w("F<j>"),u:w("F<r>"),t:w("F<k>"),q:w("F<j?>"),B:w("qC"),v:w("bN<j,wK>"),C:w("ar<j,j>"),X:w("i9<j>"),a:w("aP"),d:w("cK"),N:w("j"),i:w("n<aP>"),p:w("n<cr>"),D:w("ix<j>"),V:w("t"),S:w("k"),T:w("j?"),H:w("es")}})();(function constants(){var w=a.makeConstList
D.am=new A.tp(0,"word")
D.an2=new A.bB(D.am,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.c0=new A.tp(2,"sep")
D.Gf=new A.bB(D.c0,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.vd=new A.bB(D.am,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.Gg=new A.bB(D.am,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.an4=new A.bB(D.am,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fz=new A.tp(3,"fix")
D.an5=new A.bB(D.fz,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.Gh=new A.bB(D.am,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.an6=new A.bB(D.am,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.Gi=new A.bB(D.am,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.an7=new A.bB(D.am,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a2=new A.tp(1,"num")
D.dZ=new A.tp(4,"date")
D.j2=new A.tp(5,"rhythm")
D.yE=new A.tp(6,"pot")
D.e_=new A.tp(7,"cat")
D.cR2=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cO7=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eHj=new B.aM("account_balance_rounded",D.cR2,D.cO7)
D.d3E=w(["bargeld","bar","cash","wallet"],x.s)
D.cE7=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eId=new B.aM("mdi_cash",D.d3E,D.cE7)
D.d60=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cX_=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eHN=new B.aM("",D.d60,D.cX_)
D.d3h=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eHb=new B.aM("",K.my,D.d3h)
D.cB4=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.cw2=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eHJ=new B.aM("",D.cB4,D.cw2)
D.diN=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cYQ=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eHV=new B.aM("",D.diN,D.cYQ)
D.cBl=w([D.eHj,D.eId,D.eHN,D.eHb,D.eHJ,D.eHV],B.a4("F<+(j,z<j>,z<j>)>"))
D.an3=new A.bB(D.am,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cKB=w([D.vd,D.an3,D.Gg],x.U)
D.cs=w([],x.U)
D.Pd=w(["first","second","third","fourth"],x.s)
D.an8=new A.bB(D.am,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dih=w([D.an8],x.U)
D.dSF={half:0,third:1,quarter:2,fifth:3}
D.kJ=new B.X(D.dSF,[2,3,4,5],x.I)
D.dVO={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dK8=new B.X(D.dVO,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dRR={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fG=new B.X(D.dRR,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dTT={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dKX=new B.X(D.dTT,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.dWh={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hj=new B.X(D.dWh,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dRM={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zI=new B.X(D.dRM,[20,30,40,40,50,60,70,80,90],x.I)
D.dVC={two:0,three:1}
D.dLb=new B.X(D.dVC,[2,3],x.I)
D.dRH={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dMH=new B.X(D.dRH,[10,15,20,30,40,50,10,5,100],x.I)
D.dUw={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.X9=new B.X(D.dUw,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dQP={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dN5=new B.X(D.dQP,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dUJ={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.Xg=new B.X(D.dUJ,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dS4={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zM=new B.X(D.dS4,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dQ9={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kN=new B.X(D.dQ9,[1,2,3,4,5,6,7],x.I)
D.dQK={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qE=new B.X(D.dQK,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dVb={h:0,t:1,q:2,fo:3,fi:4}
D.Xm=new B.X(D.dVb,[2,3,4,4,5],x.I)
D.dSk={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dNG=new B.X(D.dSk,[G.l6,G.l7,G.l5,G.ff,G.l4,G.l3,G.l8,G.ff],B.a4("X<j,+(ed,k)>"))
D.dRN={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.Xp=new B.X(D.dRN,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dTA={two:0,three:1,four:2}
D.dNR=new B.X(D.dTA,[2,3,4],x.I)
D.e7z=new B.d("every month","")
D.e7H=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.ee_=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.eg1=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.eg9=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.ehP=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.eiB=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.eiZ=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.em8=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.ens=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.eqB=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.eqG=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.erG=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.erK=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.etu=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.etO=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.euy=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.evi=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.ezh=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eEW=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.eG1=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dU6={"":0,and:1,my:2,the:3}
D.eNh=new B.a2(D.dU6,4,x.M)
D.dVj={it:0,that:1,this:2,one:3,first:4,second:5}
D.eNk=new B.a2(D.dVj,6,x.M)
D.dUq={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eNs=new B.a2(D.dUq,14,B.a4("a2<av?>"))
D.dVp={savings:0,gov:1}
D.eNQ=new B.a2(D.dVp,2,x.M)
D.dS3={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eO4=new B.a2(D.dS3,11,x.M)
D.dSf={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eOY=new B.a2(D.dSf,7,x.M)
D.dRD={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.ePc=new B.a2(D.dRD,35,x.M)
D.ePA=new B.eM([5,10,20,50,100,200],B.a4("eM<k>"))
D.dRk={says:0,said:1,thinks:2,remembers:3}
D.eQk=new B.a2(D.dRk,4,x.M)
D.dQV={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eQr=new B.a2(D.dQV,30,x.M)
D.dVV={cash:0,paypal:1,savings:2}
D.eQx=new B.a2(D.dVV,3,x.M)
D.dVn={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eQE=new B.a2(D.dVn,11,x.M)})();(function staticFields(){$.ejk=B.D(x.N,B.a4("p4?"))
$.dm6=!1
$.d2X=null
$.dhX=!1
$.ul=!1
$.d3e=!1
$.div=B.D(x.N,B.a4("cY"))
$.e61=B.aL(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f5O","az_",()=>{var v=D.hj.gcf()
return"(?:"+v.a9(v,"|")+")"})
w($,"f5o","dVi",()=>{var v,u,t,s=B.c([],B.a4("F<by<j,p4>>"))
for(v=$.FC().gdt(),v=v.gI(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"f2h","cZq",()=>{var v=B.a4("F<Ep>")
return B.bq(["pets",B.c([A.nA("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nA("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nA("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nA("Birds","birds?|v\xf6gel","bird"),A.nA("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nA("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.c([A.nA("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nA("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nA("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nA("Parking","parking|parken","park")],v),"transit",B.c([A.nA("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nA("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.nA("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nA("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nA("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a4("z<Ep>"))})
w($,"eZT","dPJ",()=>{var v,u,t=B.c([],x.w)
for(v=D.dK8.gdt(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1,!1),u.b))}return t})
w($,"f8t","dY_",()=>{var v,u,t=B.c([],x.w)
for(v=D.dN5.gdt(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1,!1),u.b))}return t})
w($,"fa7","dZs",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1,!1))
w($,"fbW","e06",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1,!1))
w($,"f_J","dQv",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1,!1))
w($,"f3d","dTv",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1,!1))
w($,"f6r","dW6",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1,!1))
w($,"f7_","dWC",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1,!1))
w($,"etd","ayi",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.dal().gdt().gI(0);v.k();){u=v.gu()
t=u.a
if(!$.ayj().ac(t)&&!D.zM.ac(t)&&t!=="bucks")r.n(0,t,u.b)}r.n(0,"franc",s)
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
w($,"eth","ayj",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.dal().gdt().gI(0);v.k();){u=v.gu()
t=u.a
if(C.c.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1,!1)))s.n(0,t,u.b)}return s})
w($,"et9","ayh",()=>{var v=B.ddW(D.zM.gcf(),!0,x.N)
C.b.C(v,$.ayi().gcf())
return A.d_U(v)})
w($,"etg","d61",()=>A.xU("(?<![a-z])("+A.d_U($.ayj().gcf())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"et8","doN",()=>A.xU("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.d_U($.ayj().gcf())+")(?!\\d)"))
w($,"etf","doS",()=>B.b("^[$\xa3\u20ac]$",!0,!1,!1))
w($,"eti","d62",()=>{var v=$.ayh()
return A.xU("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"etb","doP",()=>A.xU("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"etc","doQ",()=>A.xU("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"etj","doT",()=>A.xU("^\\s+(?:of\\s)"))
w($,"eta","doO",()=>A.xU("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.ayh()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"ete","doR",()=>A.xU("^\\W*("+$.ayh()+")\\s(\\d\\d)\\W*$"))
w($,"etl","doV",()=>{var v=D.qE.gcf()
return v.a9(v,"|")})
w($,"etk","doU",()=>{var v=$.doV()
return A.xU("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.ayh()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eYI","dOM",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1,!1))
w($,"eYM","dOP",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1,!1))
w($,"eYK","dOO",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"eYC","dOH",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"eYN","dOQ",()=>A.A2("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eYJ","dON",()=>A.A2("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eYu","dOB",()=>A.A2("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eYE","dOJ",()=>A.A2("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eYH","dOL",()=>A.A2("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eYz","dOE",()=>A.A2("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eYB","dOG",()=>A.A2("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eYF","dOK",()=>A.A2("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eYx","dOD",()=>A.A2("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eYD","dOI",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1,!1))
w($,"eYG","a3M",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1,!1))
w($,"eYy","cZl",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1,!1))
w($,"eYO","dOR",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1,!1))
w($,"eYw","d91",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1,!1))
w($,"eYL","d92",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1,!1))
w($,"eYA","dOF",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1,!1))
w($,"eYv","dOC",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1,!1))
w($,"eRt","dIi",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1,!1))
w($,"eRu","ayM",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1,!1))
w($,"eRv","cZe",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1,!1))
w($,"eRC","d8w",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1,!1))
w($,"eRD","dIp",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1,!1))
w($,"etp","doW",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1,!1))
w($,"eS3","ayO",()=>A.v("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eSa","dIK",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.c([new B.d(A.v("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.d(A.v("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.d(A.v("\\bincome protection\\b"),"life"),new B.d(A.v("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.d(A.v("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.d(A.v("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.d(A.v("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.d(A.v("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.d(A.v("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.d(A.v("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.d(A.v("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.d(A.v("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.d(A.v("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.d(A.v("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.d(A.v("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.d(A.v("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.d(A.v("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.d(A.v("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.d(A.v("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.d(A.v("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.d(A.v("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.d(A.v("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.d(A.v("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.d(A.v("\\binterest[ -]free\\b"),v),new B.d(A.v("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.d(A.v("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.d(A.v("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.d(A.v("\\bkey deposit\\b"),t),new B.d(A.v("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.d(A.v("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.d(A.v("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.d(A.v("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.d(A.v("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.d(A.v("\\bovertime (?=parking\\b)"),""),new B.d(A.v("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.d(A.v(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.d(A.v("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.d(A.v("\\b(?:owed|owe|paid) the irs\\b"),u),new B.d(A.v("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eSd","dIL",()=>A.v("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eS8","d8E",()=>A.v("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eRV","dIx",()=>A.v("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eSe","dIM",()=>A.v("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eS2","dIE",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eRX","dIz",()=>A.v("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eRZ","ayN",()=>A.v("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eS7","dII",()=>A.v("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eS6","dIH",()=>A.v("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eS9","dIJ",()=>B.c([new B.d(A.v("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bVT()),new B.d(A.v("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bVU()),new B.d(A.v("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bVV()),new B.d(A.v("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bW5()),new B.d(A.v("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWg()),new B.d(A.v("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWr()),new B.d(A.v("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWC()),new B.d(A.v("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWD()),new B.d(A.v(y.a),new A.bWE()),new B.d(A.v("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bWF()),new B.d(A.v("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWG()),new B.d(A.v("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVW()),new B.d(A.v("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVX()),new B.d(A.v("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bVY()),new B.d(A.v("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bVZ()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bW_()),new B.d(A.v("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bW0()),new B.d(A.v("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bW1()),new B.d(A.v("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bW2()),new B.d(A.v("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bW3()),new B.d(A.v("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bW4()),new B.d(A.v("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bW6()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bW7()),new B.d(A.v("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bW8()),new B.d(A.v("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bW9()),new B.d(A.v("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWa()),new B.d(A.v("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWb()),new B.d(A.v("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWc()),new B.d(A.v("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWd()),new B.d(A.v("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWe()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWf()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWh()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bWi()),new B.d(A.v("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWj()),new B.d(A.v("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWk()),new B.d(A.v("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWl()),new B.d(A.v("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bWm()),new B.d(A.v("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bWn()),new B.d(A.v("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bWo()),new B.d(A.v("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bWp()),new B.d(A.v("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bWq()),new B.d(A.v("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWs()),new B.d(A.v("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bWt()),new B.d(A.v("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bWu()),new B.d(A.v("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWv()),new B.d(A.v("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bWw()),new B.d(A.v("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bWx()),new B.d(A.v("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bWy()),new B.d(A.v("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWz()),new B.d(A.v("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bWA()),new B.d(A.v("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bWB())],B.a4("F<+(cY,j(e2))>")))
w($,"eSf","dIN",()=>A.v("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eS0","dIC",()=>A.v("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eS_","dIB",()=>A.v("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eS4","dIF",()=>A.v("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eSb","d8F",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eS5","dIG",()=>A.v("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eS1","dID",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eRY","dIA",()=>A.v(y.a))
w($,"eSc","cZg",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eRW","dIy",()=>A.v("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eSn","dIU",()=>C.b.aZ(C.c.bZ("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1,!1)),new A.bY0()).iC(0))
w($,"eSj","dIQ",()=>A.v("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eSi","dIP",()=>A.v("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eSp","dIW",()=>A.v("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eSm","dIT",()=>A.v("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eSl","dIS",()=>A.v("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eSk","dIR",()=>A.v("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eSo","dIV",()=>A.v("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eT0","dJx",()=>A.v("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eVa","dLy",()=>A.v("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eSM","dJi",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTw","dK0",()=>A.v("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eVZ","dMk",()=>A.v("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eSY","dJu",()=>A.v("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eTT","dKl",()=>A.v("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eUs","dKS",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eVm","dLJ",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eVl","dLI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eSG","dJc",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eTH","dKa",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eW6","dMs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eVO","dMa",()=>A.v("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eTb","dJH",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eT1","dJy",()=>A.v("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eU7","d8M",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eV7","dLv",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eW9","dMv",()=>A.v("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eVb","dLz",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUe","dKF",()=>A.v("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eWl","dMH",()=>A.v("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eW0","dMm",()=>A.v("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUH","dL4",()=>A.v("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eT5","dJC",()=>A.v("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eT8","dJF",()=>A.v("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eTx","dK1",()=>A.v("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eVK","dM6",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eVj","dLG",()=>A.v("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eVk","dLH",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eTj","dJP",()=>A.v("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eUp","dKQ",()=>A.v("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eTX","dKp",()=>A.v("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eTp","dJV",()=>A.v("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eVp","dLM",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eUZ","dLm",()=>A.v("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eWm","dMI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eWk","dMG",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eTe","dJK",()=>A.v("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eU_","dKs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eVW","dMh",()=>A.v("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eUl","dKM",()=>A.v("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eTh","dJN",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eSz","dJ5",()=>A.v("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSZ","dJv",()=>A.v("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTJ","dKc",()=>A.v("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eVB","dLY",()=>A.v(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eVw","dLT",()=>A.v("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eTl","dJR",()=>A.v("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eU9","dKA",()=>A.v("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eWi","dME",()=>A.v("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eSD","dJ9",()=>A.v("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eV8","dLw",()=>A.v("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eUy","dKX",()=>A.v("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eU3","dKw",()=>A.v("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eSP","dJl",()=>A.v("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eVC","dLZ",()=>A.v("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eUB","dL_",()=>A.v("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eWd","dMz",()=>A.v("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eUg","dKH",()=>A.v("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUd","dKE",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eVS","dMe",()=>A.v("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eWp","dML",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eV6","dLu",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eU5","dKx",()=>A.v("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eT6","dJD",()=>A.v("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eTV","dKn",()=>A.v("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eUW","dLj",()=>A.v("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eV2","dLq",()=>A.v("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eVu","dLR",()=>A.v("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eTs","dJX",()=>A.v("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eUw","dKW",()=>A.v("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eTS","dKk",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eVR","dMd",()=>A.v("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eWh","dMD",()=>A.v("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eWg","dMC",()=>A.v("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eSN","dJj",()=>A.v("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eU0","dKt",()=>A.v("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eU8","dKz",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.v("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.v("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eTY","dKq",()=>A.v("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eTW","dKo",()=>A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eUq","d8N",()=>B.c([A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.v("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.v("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.v("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.v("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.v("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.v("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.v("\\b\\d (?:nil|to nothing|all)\\W*$"),A.v("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.v("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.v("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.v("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.v("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.v("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.v("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.v("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.v("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.v("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.v("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.v("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.v("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.v("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.v("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.v("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.v("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.v("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.v("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.v("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.v("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.v("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a4("F<cY>")))
w($,"eSU","dJq",()=>B.c([A.v("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.v("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.v("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.v("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.v("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.v("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.v("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.v("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a4("F<cY>")))
w($,"eTU","dKm",()=>A.v("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eUL","dL8",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eV5","dLt",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eWf","dMB",()=>A.v("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eUY","dLl",()=>A.v("\\b(?:each|per|a head|apiece)\\b"))
w($,"eTC","dK5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUo","dKP",()=>A.v("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eSv","dJ1",()=>A.v("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eUa","dKB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eVX","dMi",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eVc","dLA",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eW7","dMt",()=>A.v("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWr","dMN",()=>A.v("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eWq","dMM",()=>A.v("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eWj","dMF",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eWn","dMJ",()=>A.v("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVx","dLU",()=>A.v("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eVH","dM3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eTO","dKg",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eVy","dLV",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eTA","d8J",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eTv","dK_",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eT4","dJB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eUj","dKK",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVJ","dM5",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eW8","dMu",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVU","dMf",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eWc","dMy",()=>A.v("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eTc","dJI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eT9","dJG",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWe","dMA",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eSs","dIZ",()=>A.v("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eUh","dKI",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUi","dKJ",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eVL","dM7",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eUf","dKG",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eSw","dJ2",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eVG","dM2",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eUN","dLa",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eVf","d8Q",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVd","dLB",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eVz","dLW",()=>A.v("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eV3","dLr",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eV9","dLx",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eVP","dMb",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eUn","dKO",()=>A.v("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eUJ","dL6",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eUG","dL3",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eVg","dLD",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTo","dJU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eUX","dLk",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSq","dIX",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eSy","dJ4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTZ","dKr",()=>A.v("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eT_","dJw",()=>A.v("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eSC","dJ8",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eTD","dK6",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eVq","dLN",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTN","d8K",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVT","d8R",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eSH","dJd",()=>A.v("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eSE","dJa",()=>A.v("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eU1","dKu",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eTq","d8I",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eUr","dKR",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eSL","dJh",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eW5","dMr",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eVQ","dMc",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eW4","dMq",()=>A.v("^(?:electric|gas|heating|power|energy)"))
w($,"eSx","dJ3",()=>A.v("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTt","dJY",()=>A.v("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eUx","d8O",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWa","dMw",()=>A.v("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSI","dJe",()=>A.v("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eUt","dKT",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eTn","dJT",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eTr","dJW",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eWb","dMx",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eUv","dKV",()=>A.v("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eTP","dKh",()=>A.v("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eVn","dLK",()=>A.v("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eTd","dJJ",()=>A.v("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eV0","dLo",()=>A.v("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eUE","d8P",()=>A.v("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eU6","dKy",()=>A.v("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eSu","dJ0",()=>A.v("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eSB","dJ7",()=>A.v("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eUO","dLb",()=>A.v("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eTR","dKj",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eSA","dJ6",()=>A.v("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eTa","d8H",()=>A.v("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eVM","dM8",()=>A.v("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eSQ","dJm",()=>A.v("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eT2","dJz",()=>A.v("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eT3","dJA",()=>A.v("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eV4","dLs",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eUT","dLg",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eUR","dLe",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUI","dL5",()=>A.v("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eTz","dK3",()=>A.v("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTB","dK4",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eWo","dMK",()=>A.v("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eUu","dKU",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eVF","dM1",()=>A.v("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eSr","dIY",()=>A.v("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eUF","dL2",()=>A.v("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eSX","dJt",()=>A.v("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eT7","dJE",()=>A.v("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eVA","dLX",()=>A.v("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eUM","dL9",()=>A.v("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eSt","dJ_",()=>A.v("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eUc","dKD",()=>A.v("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eVI","dM4",()=>A.v("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eW3","dMp",()=>A.v("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eUP","dLc",()=>A.v("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eTE","dK7",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eVD","dM_",()=>A.v("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eSS","dJo",()=>A.v("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eTg","dJM",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eTi","dJO",()=>A.v("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eUk","dKL",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eVs","dLP",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eTI","dKb",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eSV","dJr",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTm","dJS",()=>A.v("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eSW","dJs",()=>A.v("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eVr","dLO",()=>A.v("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eVh","dLE",()=>A.v("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eW_","dMl",()=>A.v("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eW2","dMo",()=>A.v("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eUm","dKN",()=>A.v("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eU4","d8L",()=>A.v("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eVe","dLC",()=>A.v("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eVV","dMg",()=>A.v("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eVi","dLF",()=>A.v("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eSO","dJk",()=>A.v("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTy","dK2",()=>A.v("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTG","dK9",()=>A.v("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eUU","dLh",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eUK","dL7",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eTf","dJL",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eVv","dLS",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eV_","dLn",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eV1","dLp",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eSR","dJn",()=>A.v("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eTM","dKf",()=>A.v("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eUS","dLf",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eVt","dLQ",()=>A.v("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTF","dK8",()=>A.v("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eST","dJp",()=>A.v("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVo","dLL",()=>A.v("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTK","dKd",()=>A.v("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eUV","dLi",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.eg1,D.ezh,D.erK,D.eiZ,D.ee_,D.eg9,D.em8,D.eEW,D.erG,D.euy,D.eG1,D.etO,D.eqB,D.eiB,D.etu,D.eqG,D.ens,D.e7H,D.ehP,D.evi],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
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
w($,"eVE","dM0",()=>A.v("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eTu","dJZ",()=>A.v("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eTL","dKe",()=>A.v("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eUQ","dLd",()=>A.v("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eUC","dL0",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eUD","dL1",()=>A.v("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eUz","dKY",()=>A.v("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eTQ","dKi",()=>A.v("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eW1","dMn",()=>A.v("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eVN","dM9",()=>A.v("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eSK","dJg",()=>A.v("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eU2","dKv",()=>A.v("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eTk","dJQ",()=>A.v("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eVY","dMj",()=>A.v("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eUb","dKC",()=>A.v("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eSF","dJb",()=>A.v("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eSJ","dJf",()=>A.v("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eUA","dKZ",()=>A.v("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eWC","dMX",()=>A.v("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eY8","d9_",()=>A.v("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eXc","dNu",()=>A.v("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eXt","d8V",()=>A.v("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eXj","d8U",()=>A.v("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eWW","cZh",()=>A.v("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eYe","dOn",()=>A.v("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eWT","dNc",()=>A.v("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eXx","dNN",()=>A.v("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eXY","dOa",()=>A.v("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eYg","dOp",()=>A.v("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eX2","d8T",()=>A.v("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eWt","dMP",()=>A.v("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eXJ","dNX",()=>A.v("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eX9","dNr",()=>A.v("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eWU","dNd",()=>A.v("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eXk","dNB",()=>A.v("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eXW","dO8",()=>A.v("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eXe","dNw",()=>A.v("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eXz","d8W",()=>A.v("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eY9","dOj",()=>A.v("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eWG","dN0",()=>A.v("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eX7","dNp",()=>A.v("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eXP","dO2",()=>A.v("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eWR","dNa",()=>A.v("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eYj","dOs",()=>A.v("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eWE","dMZ",()=>A.v("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eXm","dND",()=>A.v("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eWK","dN4",()=>A.v("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eYl","dOu",()=>A.v("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eX1","dNk",()=>A.v("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eWS","dNb",()=>A.v("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eXg","dNy",()=>A.v("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eYp","dOy",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eYo","dOx",()=>A.v("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eXr","dNI",()=>A.v("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eX8","dNq",()=>A.v("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eX3","dNl",()=>A.v("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eY7","d8Z",()=>A.v("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eXM","dO_",()=>A.v("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eXy","dNO",()=>A.v("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eXa","dNs",()=>A.v("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eXU","dO6",()=>A.v("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eWX","dNf",()=>A.v("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eYk","dOt",()=>A.v("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eXA","dNP",()=>A.v("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eWy","dMU",()=>A.v("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eXi","dNA",()=>A.v("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eX_","dNi",()=>A.v("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eWI","dN2",()=>A.v("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eXB","dNQ",()=>A.v("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eWs","dMO",()=>A.v("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eYf","dOo",()=>A.v("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eXL","dNZ",()=>A.v("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eXu","dNK",()=>A.v("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eXn","dNE",()=>A.v("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eY1","dOe",()=>A.v("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eYh","dOq",()=>A.v("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eY5","d8Y",()=>A.v("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eXq","dNH",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eWF","dN_",()=>A.v("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eWH","dN1",()=>A.v("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eXV","dO7",()=>A.v("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eXH","dNV",()=>A.v("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eXG","dNU",()=>A.v("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eX0","dNj",()=>A.v("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eXZ","dOb",()=>B.c([A.v("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.v("\\d # (?:a|per) head\\W*$"),A.v("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.v("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.v("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.v("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.v("\\bfound .* in # my "),A.v("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.v("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.v("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.v("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.v("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.v("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.v("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bice # cream\\b|^\\W*paid # with \\d"),A.v("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:first|second|third) class # ticket\\b"),A.v("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.v("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.v("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.v("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.v("\\bless than # (?:usual|normal|before)\\W*$"),A.v("\\bblack # friday\\b"),A.v("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.v("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.v("^\\W*size \\d+ # [a-z]"),A.v("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.v("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.v("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.v("\\blast (?:night|week|weekend)'?s # [a-z]"),A.v("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.v("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.v("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.v("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.v("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.v("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bthe day after # tomorrow\\b"),A.v("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\bnew category for # (?:it|that|this|them)\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.v("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.v("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.v("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.v("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.v("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.v("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.v("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.v("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.v("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.v("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.v("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.v("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.v("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.v("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.v("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.v("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.v("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.v("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.v("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.v("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.v("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.v("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.v("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.v("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.v("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.v("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.v("^\\W*half (?:of )?(?:the )?# "),A.v("\\bcategory for # (?:it|that)\\W*$"),A.v("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.v("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.v("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.v("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a4("F<cY>")))
w($,"eXF","dNT",()=>A.v("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eWZ","dNh",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eY4","dOh",()=>A.v("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eX6","dNo",()=>A.v("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eY_","dOc",()=>A.v("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eXs","dNJ",()=>A.v("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eYi","dOr",()=>A.v("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eWQ","dN9",()=>A.v("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eWD","dMY",()=>A.v("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eWY","dNg",()=>A.v("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eXC","dNR",()=>A.v("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eY6","dOi",()=>A.v("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eX4","dNm",()=>A.v("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eX5","dNn",()=>A.v("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eWJ","dN3",()=>A.v("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eXb","dNt",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eXI","dNW",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eXw","dNM",()=>A.v("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eXh","dNz",()=>A.v("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eXf","dNx",()=>A.v("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eXl","dNC",()=>A.v("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eYb","dOl",()=>A.v("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eY0","dOd",()=>A.v("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eWx","dMT",()=>A.v("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eXS","d8X",()=>A.v("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eXX","dO9",()=>A.v("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eWA","dMV",()=>A.v("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eXQ","dO3",()=>A.v("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eWP","a3L",()=>B.b("\\d",!0,!1,!1))
w($,"eYc","dOm",()=>A.v("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eWL","dN5",()=>A.v("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eWz","d8S",()=>A.v("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eXp","dNG",()=>A.v("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eYd","d90",()=>A.v("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eWw","dMS",()=>A.v("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eY3","dOg",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eY2","dOf",()=>A.v("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eWB","dMW",()=>A.v("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eXK","dNY",()=>A.v("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eXE","cZi",()=>A.v("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eWO","dN8",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eXR","dO4",()=>A.v("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eWv","dMR",()=>A.v("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eWu","dMQ",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eXT","dO5",()=>A.v("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eYa","dOk",()=>A.v("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eXD","dNS",()=>A.v("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eXo","dNF",()=>A.v("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eWV","dNe",()=>A.v("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eYn","dOw",()=>A.v("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eYm","dOv",()=>A.v("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eWM","dN6",()=>A.v("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eWN","dN7",()=>A.v("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eXO","dO1",()=>A.v("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eXd","dNv",()=>A.v("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eXv","dNL",()=>A.v("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eXN","dO0",()=>A.v("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eYV","ayP",()=>A.v("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eZ6","dP5",()=>A.v("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eYZ","dOZ",()=>A.v("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eYU","dOV",()=>A.v("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eYX","dOX",()=>A.v("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eZ_","dP_",()=>A.v("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eZ0","dP0",()=>A.v("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eZ5","dP4",()=>A.v("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eZ4","dP3",()=>A.v("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eZ1","dP1",()=>A.v("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eYY","dOY",()=>A.v("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eZ7","dP6",()=>A.v("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eZ2","d93",()=>A.v("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eZ3","dP2",()=>A.v("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eYW","dOW",()=>A.v("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"ett","q7",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1,!1))
w($,"eus","ayl",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1,!1))
w($,"euk","dpC",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1,!1))
w($,"etR","dpe",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1,!1))
w($,"eut","dpI",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1,!1))
w($,"euf","dpx",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1,!1))
w($,"etG","dp4",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1,!1))
w($,"euj","dpB",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1,!1))
w($,"etE","d66",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1,!1))
w($,"eu6","dpr",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1,!1))
w($,"eua","dpu",()=>B.b("^\\W*percent\\b",!1,!1,!1))
w($,"etT","dpg",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1,!1))
w($,"etO","dpb",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1,!1))
w($,"etU","dph",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1,!1))
w($,"etB","dp2",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1,!1))
w($,"etD","dp3",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1,!1))
w($,"eu5","dpq",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1,!1))
w($,"etJ","dp7",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1,!1))
w($,"etV","d68",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1,!1))
w($,"eui","dpA",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1,!1))
w($,"eu8","a3m",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1,!1))
w($,"eum","dpD",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1,!1))
w($,"eu3","dpo",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1,!1))
w($,"eun","dpE",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1,!1))
w($,"euc","dpv",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1,!1))
w($,"eu9","dpt",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1,!1))
w($,"etC","d65",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1,!1))
w($,"etK","dp8",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1,!1))
w($,"etH","dp5",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1,!1))
w($,"etu","cYq",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1,!1))
w($,"eup","dpG",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1,!1))
w($,"etr","doX",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"etN","dpa",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"eur","dpH",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1,!1))
w($,"etQ","dpd",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1,!1))
w($,"etP","dpc",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1,!1))
w($,"euo","dpF",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1,!1))
w($,"etq","d63",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1,!1))
w($,"eu0","cYr",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1,!1))
w($,"eu_","dpm",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cYr().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1,!1))
w($,"etZ","dpl",()=>B.b($.cYr().a+"\\W*$",!1,!1,!1))
w($,"eug","dpy",()=>A.v("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"etM","dp9",()=>A.v("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"eul","d6b",()=>A.v("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"etW","dpi",()=>A.v("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"etv","doZ",()=>A.v("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"eub","d69",()=>A.v("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"euq","cYt",()=>A.v("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"euh","dpz",()=>A.v("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"eud","dpw",()=>A.v("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"eu4","dpp",()=>A.v("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"etI","dp6",()=>A.v("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"ets","doY",()=>A.v("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"etX","dpj",()=>A.v("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"eu2","dpn",()=>A.v("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"eu1","cYs",()=>A.v("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"etL","d67",()=>A.v("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"etY","dpk",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1,!1))
w($,"etw","dp_",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1,!1))
w($,"eu7","dps",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1,!1))
w($,"etz","d64",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1,!1))
w($,"ety","dp0",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1,!1))
w($,"etF","lk",()=>B.b("\\d",!0,!1,!1))
w($,"etx","ayk",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1,!1))
w($,"etA","dp1",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1,!1))
w($,"etS","dpf",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1,!1))
w($,"eue","d6a",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1,!1))
w($,"f5N","a3P",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1,!1))
w($,"f0p","cZn",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1,!1))
w($,"f8k","dXR",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1,!1))
w($,"fe5","FC",()=>new A.cGd().$0())
w($,"fe2","e1K",()=>{var v=$.FC().gcf()
return v.cc(v,0,new A.cG5(),x.S)})
w($,"fe3","e1L",()=>{var v,u,t=B.D(B.a4("cY"),x.N)
for(v=D.dKX.gdt(),v=v.gI(v);v.k();){u=v.gu()
t.n(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1,!1),u.b)}return t})
w($,"fe_","e1I",()=>H.d4u("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"fe0","jd",()=>H.d4u("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"fe1","e1J",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1,!1))
w($,"fe4","e1M",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1,!1))
w($,"fe7","dal",()=>{var v,u="kr",t=x.N
t=B.ir($.d9Z(),t,t)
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
t.C(0,E.dD("USD",B.c(["american"],v),F.ej,C.bt))
t.C(0,E.dD("AUD",B.c(["australian","aussie"],v),F.ej,C.bt))
t.C(0,E.dD("CAD",B.c(["canadian"],v),F.ej,C.bt))
t.C(0,E.dD("HKD",B.c(["hong kong"],v),F.ej,C.bt))
t.C(0,E.dD("NZD",B.c(["new zealand","kiwi"],v),F.ej,C.bt))
t.C(0,E.dD("SGD",B.c(["singapore"],v),F.ej,C.bt))
t.C(0,E.dD("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bt))
t.C(0,E.dD("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bt))
t.C(0,E.dD("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bt))
t.C(0,E.dD("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bt))
t.C(0,E.dD("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bt))
t.C(0,E.dD("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bt))
t.C(0,E.dD("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bt))
t.C(0,E.dD("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bt))
t.C(0,E.dD("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bt))
t.C(0,E.dD("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bt))
t.C(0,E.dD("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bt))
t.C(0,E.dD("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bt))
t.C(0,E.dD("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bt))
t.C(0,E.dD("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bt))
t.C(0,E.dD("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bt))
t.C(0,E.dD("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bt))
t.C(0,E.dD("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bt))
t.C(0,E.dD("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bt))
t.C(0,E.dD("THB",B.c(["thai"],v),B.c(["baht"],v),C.bt))
t.C(0,E.dD("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bt))
t.C(0,E.dD("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bt))
t.n(0,"euro","EUR")
t.n(0,"euros","EUR")
t.n(0,"\u20ac","EUR")
return t})})()};
(a=>{a["hcmZGYitmDwmTXkWlJ75JAGF2wQ="]=a.current})($__dart_deferred_initializers__);