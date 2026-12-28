((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zR(d){var w,v,u,t=B.b("^\\d+",!0,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.as(s[0],null)
v=D.WN.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.WN.h(0,d)
else{w=t.b[0]
w.toString
u=B.as(w,null)}return u!=null&&u>=1&&u<=31?u:null},
r6(d,e,f){var w=B.af(B.ap(d,e+1,0,0,0,0,0))
return B.ap(d,e,f>w?w:f,0,0,0,0)},
cXz(d,e){var w=B.ap(B.O(d),B.W(d),B.af(d),0,0,0,0),v=A.r6(B.O(d),B.W(d),e)
return v.eb(w)?A.r6(B.O(d),B.W(d)+1,e):v},
edr(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.axy()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ap(B.as(w,null),12,31,0,0,0,0)}v=D.hg.h(0,w[1])
v.toString
w=w[2]
u=B.b_(w==null?"":w,null)
if(u==null)u=v<B.W(e)?B.O(e)+1:B.O(e)
return B.ap(u,v+1,0,0,0,0,0)},
a1X(d,e,f){var w,v,u,t,s=B.ap(B.O(e),B.W(e),B.af(e),0,0,0,0)
A.eah(d,s)
w=new A.cyi(s)
v=new A.cyJ()
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.cyj(v))
d.bS(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.cyk(v))
d.bS(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.cyl(v))
d.bS(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.cyw(v,w,s))
d.bS(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cyz(s,v))
d.bS(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.cyA(v,w,s))
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.cyB(v,s))
d.bS(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.cyC(v))
d.bS(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.cyD(v))
d.bS(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.cyE(v))
d.bS(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cyF(v,s))
d.bS(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.cym(s,v))
d.bS(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.cyn(v))
d.bS(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.cyo(v))
if(!C.c.B(d.a,new A.cyp())){u=new A.cyI(d)
d.bS(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.cyq(u,v,w,s))
d.bS(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.axy()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cyr(s,w,u,v))}d.bS(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.cys(v))
d.bS(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.cyt(s,v))
u=new A.cyG(w,s,v)
t=$.axy()
d.bS(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cyu(u))
d.bS(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cyv(u))
d.bS(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.cyx(u))
d.bS(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cyy(s,v,w))},
eah(d,e){var w,v=new A.csS(e),u=new A.ct1(e),t=new A.ct7(e)
d.bS(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.crd())
w=new A.csJ(v,e)
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cre(w))
d.bS(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.crf(w))
d.bS(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.crq(w))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.crB(w))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.crM(w))
w=$.axy()
d.bS(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.crX(v,t))
d.bS(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.cs7(v,t))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.csi(v,u))
d.bS(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.cst(v,u))
d.bS(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.csD(v,new A.ct0()))
D.dF8.aO(0,new A.crg(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bS(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.crh(e))
d.bS(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.cri())
v=new A.csE()
d.bS(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.crj(e,v))
d.bS(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.crk(v))
d.bS(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.crl(e,v))},
cyi:function cyi(d){this.a=d},
cyJ:function cyJ(){},
cyK:function cyK(){},
cyj:function cyj(d){this.a=d},
cyk:function cyk(d){this.a=d},
cyl:function cyl(d){this.a=d},
cyw:function cyw(d,e,f){this.a=d
this.b=e
this.c=f},
cyz:function cyz(d,e){this.a=d
this.b=e},
cyA:function cyA(d,e,f){this.a=d
this.b=e
this.c=f},
cyB:function cyB(d,e){this.a=d
this.b=e},
cyC:function cyC(d){this.a=d},
cyD:function cyD(d){this.a=d},
cyE:function cyE(d){this.a=d},
cyF:function cyF(d,e){this.a=d
this.b=e},
cym:function cym(d,e){this.a=d
this.b=e},
cyn:function cyn(d){this.a=d},
cyo:function cyo(d){this.a=d},
cyp:function cyp(){},
cyI:function cyI(d){this.a=d},
cyq:function cyq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cyr:function cyr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cys:function cys(d){this.a=d},
cyt:function cyt(d,e){this.a=d
this.b=e},
cyG:function cyG(d,e,f){this.a=d
this.b=e
this.c=f},
cyH:function cyH(d){this.a=d},
cyu:function cyu(d){this.a=d},
cyv:function cyv(d){this.a=d},
cyx:function cyx(d){this.a=d},
cyy:function cyy(d,e,f){this.a=d
this.b=e
this.c=f},
csS:function csS(d){this.a=d},
csX:function csX(){},
ct1:function ct1(d){this.a=d},
ct7:function ct7(d){this.a=d},
crd:function crd(){},
cr0:function cr0(){},
csJ:function csJ(d,e){this.a=d
this.b=e},
cre:function cre(d){this.a=d},
crf:function crf(d){this.a=d},
crq:function crq(d){this.a=d},
crB:function crB(d){this.a=d},
crM:function crM(d){this.a=d},
crX:function crX(d,e){this.a=d
this.b=e},
cs7:function cs7(d,e){this.a=d
this.b=e},
csi:function csi(d,e){this.a=d
this.b=e},
cst:function cst(d,e){this.a=d
this.b=e},
ct0:function ct0(){},
csD:function csD(d,e){this.a=d
this.b=e},
crg:function crg(d,e,f){this.a=d
this.b=e
this.c=f},
cr_:function cr_(d,e){this.a=d
this.b=e},
crh:function crh(d){this.a=d},
cri:function cri(){},
cqZ:function cqZ(){},
csE:function csE(){},
crj:function crj(d,e){this.a=d
this.b=e},
crk:function crk(d){this.a=d},
crl:function crl(d,e){this.a=d
this.b=e},
dby(d){return new B.io(A.e85(d),x.D)},
e85(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dby(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.b.bL(w,"'s")?3:4
break
case 3:v=5
return e.b=C.b.P(w,0,w.length-2),1
case 5:case 4:v=C.b.bL(w,"s'")?6:7
break
case 6:v=8
return e.b=C.b.P(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.b.bL(w,"s")&&!C.b.bL(w,"ss")?9:11
break
case 9:v=12
return e.b=C.b.P(w,0,s-1),1
case 12:v=C.b.bL(w,"es")?13:14
break
case 13:v=15
return e.b=C.b.P(w,0,s-2),1
case 15:case 14:v=C.b.bL(w,"ies")?16:17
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
LO(d){var w,v,u
for(w=new B.ms(A.dby(d).a());w.k();){v=w.b
u=$.F1().h(0,v)
if(u!=null)return u}return null},
dK(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.al){++w
continue}u=Math.min($.dTp(),v-w)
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
if(C.c.B(m,new A.cyM()))break A
l=B.y(m).i("au<1,i>")
k=new B.au(m,new A.cyN(),l).a9(0," ")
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
i=i.a===D.al&&$.j1().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.c.gE(m)
i=$.F1().h(0,"birthday card")
i.toString
n=new A.q6(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.c.gE(m)
i=$.F1().h(0,"superdrug")
i.toString
n=new A.q6(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.LO(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.LO(k)
if(f==null)break A
e=new B.au(m,new A.cyO(),l).a9(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.q6(w,u,k,B.fX(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.e9m(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
e9m(d,e){var w,v
if(d.a===D.al&&$.j1().j(0,d.c))return null
w=d.c
v=$.e9u.cI(w,new A.cma(w))
return v==null?null:new A.q6(e,1,w,d.b,v)},
dch(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dch(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.b.a7(d,v)===C.b.a7(e,v):C.b.a7(d,v)===C.b.a7(e,w)},
nn(d,e,f){return new A.DR(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
cSR(d){var w=B.E(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.b.W(B.E(w,v," "))},
dXe(d){var w=d.length
return w>3&&C.b.bL(d,"s")&&!C.b.bL(d,"ss")?C.b.P(d,0,w-1):d},
xp(d){var w=C.b.c0(A.cSR(d),B.b("\\s+",!0,!1))
return new B.au(w,A.ddy(),B.y(w).i("au<1,i>")).a9(0," ")},
Ge(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.y(d).i("n<1>")
v=w.i("u.E")
u=B.w(new B.n(d,new A.aGj(),w),v)
t=B.w(new B.n(d,new A.aGk(),w),v)
w=new A.aGm()
v=new A.aGn()
if(t.length!==0){s=C.c.gE(t)
if(u.length===0)return s
r=A.d46(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.c.gE(w)===B.a0(r.e.a)&&D.eC5.j(0,C.c.gE(w))||D.eBf.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d46(u)
if(v.$1(r))v=C.c.B(u,w)||C.c.B(e,new A.aGl())
else v=!1
if(v){w=B.a0(new B.n(u,w,B.y(u).i("n<1>")))
return w==null?r:w}return r},
d46(d){var w=B.y(d).i("n<1>"),v=new B.n(d,new A.aGd(),w)
if(!v.ga2(0))return v.gE(0)
w=B.a0(new B.n(d,new A.aGe(),w))
return w==null?C.c.gE(d):w},
q6:function q6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cyM:function cyM(){},
cyN:function cyN(){},
cyO:function cyO(){},
cma:function cma(d){this.a=d},
DR:function DR(d,e,f){this.a=d
this.b=e
this.c=f},
aGb:function aGb(d){this.a=d
this.b=$},
aGc:function aGc(){},
aGo:function aGo(d){this.a=d},
aGp:function aGp(d){this.a=d},
aGq:function aGq(d){this.a=d},
aGf:function aGf(d,e){this.a=d
this.b=e},
aGg:function aGg(d){this.a=d},
aGh:function aGh(d){this.a=d},
aGi:function aGi(d){this.a=d},
aGj:function aGj(){},
aGk:function aGk(){},
aGm:function aGm(){},
aGn:function aGn(){},
aGl:function aGl(){},
aGd:function aGd(){},
aGe:function aGe(){},
eaP(d){var w,v,u,t,s,r,q,p=d.h(0,2)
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
return p}}if(w<=12)t=$.ddw&&v<=12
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
return"on "+C.cg[s-1]+" "+r+p+q},
ddx(d){var w,v,u,t=null,s=B.ar(B.ar(d,$.dQ8(),A.eds(),t),$.dRN(),new A.cyQ(),t),r=$.dHg(),q=B.ar(B.ar(B.ar(B.E(s,r,"a hundred"),$.dKb(),new A.cyR(),t),$.dMN(),new A.cyS(),t),$.dNi(),new A.cyT(),t)
for(s=$.dGu(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.E(q,v.a,v.b)}for(s=$.dOG(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.ar(q,u.a,new A.cyU(v),t)}return q},
cyQ:function cyQ(){},
cyR:function cyR(){},
cyS:function cyS(){},
cyT:function cyT(){},
cyU:function cyU(d){this.a=d},
cSS(d){var w=J.Mo(d)
C.c.cw(w,new A.aGs())
return new B.au(w,B.awd(),B.y(w).i("au<1,i>")).a9(0,"|")},
xq(d){return B.b(d,!1,!1)},
cST(d){var w=B.b("\\s+",!0,!1),v=B.E(d.toLowerCase(),w," ")
w=D.zu.h(0,v)
return w==null?$.awS().h(0,v):w},
d49(d){var w,v,u
if(d==null)return null
w=C.b.c0(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.qt.h(0,C.c.gE(w))
v.toString
if(w.length<2)return v
u=D.qt.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d47(d){var w=B.dc(C.b.F(B.E(d,",","")," ","."))
return C.h.a4((w==null?0:w)*100)},
dXg(d){var w,v,u,t=$.dfY().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.LV(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cST(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.YB(u.b.test(w),v)},
d48(d,e){var w=C.e.S(d,100)===0&&!E.cXr(E.EL(e).a)?0:2
return C.h.aq(d/100,w)+" dollars"},
d4a(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.ar(d,$.dg3(),new A.aGz(),t)
s.a=q
q=B.ar(q,$.dfZ(),new A.aGA(),t)
s.a=q
w=new A.aGG(r)
q=B.ar(B.ar(q,$.cYO(),new A.aGB(w),t),$.dfX(),new A.aGC(w),t)
s.a=q
q=B.ar(q,$.cYP(),new A.aGD(s,r),t)
s.a=q
q=B.ar(q,$.dg_(),new A.aGE(r),t)
s.a=q
v=$.dg0().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.LV(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cST(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.c.aP(r,new A.aGF()))return t
return new A.aGr(s.a,r)},
dXf(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bh(w,0,v),t=J.Z(u.a),u=u.b,s=new B.bO(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a2(B.aV())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bh(d,0,v),t=J.Z(v.a),v=v.b,s=new B.bO(t,v),r=J.am(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a2(B.aV())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bJ(e.b,new A.aGu())
m=B.w(w,w.$ti.i("u.E"))
if(C.c.cg(m,0,new A.aGv(),x.S)===C.c.gV(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.c.gV(u).a},
dXh(d,e){var w=A.d4a(e),v=w==null,u=v?null:w.a,t=d.aU(C.j,u==null?e:u,null).a
if(!v)w.H1(C.j,t)
return t},
aGr:function aGr(d,e){this.a=d
this.b=e},
aGs:function aGs(){},
aGz:function aGz(){},
aGA:function aGA(){},
aGG:function aGG(d){this.a=d},
aGB:function aGB(d){this.a=d},
aGC:function aGC(d){this.a=d},
aGD:function aGD(d,e){this.a=d
this.b=e},
aGE:function aGE(d){this.a=d},
aGF:function aGF(){},
aGw:function aGw(d){this.a=d},
aGx:function aGx(d){this.a=d},
aGy:function aGy(){},
aGt:function aGt(d){this.a=d},
aGu:function aGu(){},
aGv:function aGv(){},
zB(d,e,f,g){return new A.aqx(d,e,f,g,B.c([],x.R),B.H(x.a))},
zC(d){return B.b(d,!1,!1)},
e4W(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bY||v.c==="and")return!1
if(u===D.al){v=$.j1().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cVZ(d){return C.b.W(new B.au(B.c(d.b.split(" "),x.s),new A.c1I(),x.C).a9(0," "))},
Lx(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.j1().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
e3J(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bS(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bFJ())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).q(c5.gbZ())
if(w!=null){v=B.aD(J.bJ(c4.b,new A.bFK(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bJ(u,new A.bFL())
s=B.w(t,t.$ti.i("u.E"))
if(s.length===0)return!1
A.e3L(c4,c5,s)
t=c5.gbZ()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.b.W(C.b.F(B.E(t,r,""),$.d0c(),""))
t=c5.a
r=B.y(t).i("n<1>")
p=B.w(new B.n(t,new A.bFW(),r),r.i("u.E"))
t=B.y(s).i("n<1>")
o=B.aD(new B.n(s,new A.bG3(),t))
if(o==null)o=C.c.gG(s)
r=c5.a
n=new A.zf(c4,u,r,"!!",!1)
m=new A.bGb(n)
l=new A.bGa(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.c.gG(r).a===D.al){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.al)r.push(g)}f=c4.a.p7(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dK(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.y(u))
e.pop()
C.c.cU(e,new A.bG4())
c4.a8j(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.fg(p[p.length-2],n.me(o))
a0=c4.fg(C.c.gG(p),n.me(o))
if(d+a0===Math.abs(o.a)){v=o.aT()
v.db=null
v.bo(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bG5(d))}}if(A.e3I(c4,c5.gbZ(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.e3K(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.c.gV(p)
a2=new A.bGc(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bG6(a2))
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
return l.$2(B.c([o],x.R),new A.bG7(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.fg(a1,D.co)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bG8(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fg(a1,D.co)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bG9(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.c.kL(c5.a,new A.bFM())
a7=n.YB("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.b.a7(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.c.C(c4.f,u)
return!0}}a8=c4.fg(a1,D.co)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bFN(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.fg(a1,D.co)
return l.$2(B.c([o],x.R),new A.bFO(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFP(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bFQ(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.fg(a1,D.co)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFR(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.as(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bFS(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.as(t,c3)
u=m.$1(C.b.P(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bFT(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.as(u,c3)
return l.$2(B.c([o],x.R),new A.bFU(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bFV(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFX(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bGd().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fg(a1,D.co)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bFY(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rH(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.Lx(t)
r=B.c([a1,D.alj,D.alg],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.al){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zf(c4,u,r,"",!1).YB(new A.q4(r).gbZ(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.c.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aD(new B.n(s,new A.bFZ(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bG_(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aD(new B.n(s,new A.bG0(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bG1(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.c.bz(c5.a,a1)
t=new A.q4(C.c.b0(c5.a,b9,c0)).gbZ()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.E(t,j,"")
j=$.d0c()
c1=C.b.W(B.fX(t,j,"",0))
c2=new A.zf(c4,u,c5.a,"!!",!1).rH(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.p(0,C.c.gV(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b6<1>")
u=B.w(new B.b6(b8,u),u.i("u.E"))
return l.$2(u,new A.bG2(c4,b8,n))}return!1},
e3L(d,e,f){var w,v,u,t,s,r,q,p=new A.bGF(f)
e.bS(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bGx(d,p))
e.bS(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bGy(d,p))
w=B.y(f).i("n<1>")
v=B.w(new B.n(f,new A.bGz(),w),w.i("u.E"))
w=!1
if(v.length===1)if(C.c.gV(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gbZ()
w=w.b.test(u)}if(w){t=C.c.dk(e.a,new A.bGA())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a_)++t
w=B.c([D.ali],x.U)
C.c.C(w,C.c.dF(e.a,t))
w.push(D.FK)
for(u=C.c.gV(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oK(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bS(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bGB(f))
e.bS(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bGC())
e.bS(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bGD(f))
e.bS(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bGE())},
e3I(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bFI(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bFr())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bFs())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bFt())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.q(B.E(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1).q(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.c([p,o],x.R),new A.bFA(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.Z(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aD(J.bJ(a5.b,new A.bFB(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bFC(a5,a8,b0))}if(a4!==1)return!1
n=C.c.gV(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bFD(a5,n,b0))}a4=$.dzr()
if(a4.b.test(a7)&&a5.fg(n,D.co)<Math.abs(a9.a))return!0
a4=J.bJ(a5.b,new A.bFE())
l=B.w(a4,a4.$ti.i("u.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.c.cg(l,0,new A.bFF(),x.S)===a5.fg(n,D.co)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.fg(n,b0.me(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fg(n,b0.me(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bFG(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bFH(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fg(n,D.co)
if(i&&C.c.B(l,new A.bFu(k)))return!1
return b1.$2(l,new A.bFv(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bFw(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bFx(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fg(n,b0.me(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bFy(k,f))}k=a5.fg(n,D.co)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a0(new B.hZ(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bFz(a7,k,e))},
e3K(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gj4()
u=a0.b[1]
u.toString
w=v.nm(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bGe(),B.y(a4).i("n<1>")),new A.bGf(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).q(a2)!=null){t=C.c.hR(a3.a,new A.bGg())
v=B.c([],x.U)
for(u=a3.a,u=B.bd(u,t+1,null,B.y(u).c),s=u.$ti,u=new B.b2(u,u.gt(0),s.i("b2<aN.E>")),s=s.i("aN.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.al)v.push(r)}q=a1.a.p7(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aT()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fB(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rH(a2)
o=v==null?null:B.aD(v.a)
v=B.w(a3.a,x.F)
n=new A.q4(v)
v=a1.d
A.a1X(n,v,!1)
u=n.a
m=B.a0(new B.n(u,new A.bGk(),B.y(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aT()
u.db=null
u.oH(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bGl())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bGm(),B.y(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bGn())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rH(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bGo())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rH(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bGp())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.c.gG(a4).z==null)return a7.$2(B.c([C.c.gG(a4)],x.R),new A.bGq(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).q(a2)
if(g!=null&&C.c.aP(a4,new A.bGr())){f=C.c.cg(a4,0,new A.bGh(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bGi(a4,f,C.b.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.c.gG(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bGj(e,Math.abs(u),Math.abs(v)))}return!1},
e3M(d,e){var w,v,u=new A.bGX(),t=new A.bGY(d,e)
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bGL())
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bGM())
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bGN(u,t))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bGP(t,u))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bGQ(t,d,u))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bGR(u,t))
e.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bGS(u,d))
e.bS(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bGT(u,t))
w=e.a
if(new B.n(w,new A.bGU(),B.y(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gbZ()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bS(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bGV(w))
w=w.a
if(w!=null){e.bS(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bGW(t,d,w,u))
e.bS(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bGO())}}},
dXq(d,e){var w=x.N,v=x.v
return new A.Gk(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
lh(d){return d.length===0?d:d[0].toUpperCase()+C.b.a7(d,1)},
dXs(d){var w,v,u,t,s,r=A.dk(d)
A.a1X(r,new B.a6(Date.now(),0,!1),!1)
w=A.Ge(A.dK(r.a),r.a)
if(w!=null)return B.c([C.b.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uJ(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.bd(v,0,B.d6(3,"count",x.S),x.N).dw(0)},
dXt(d){var w=A.dk(d).a,v=A.Ge(A.dK(w),w),u=v==null?null:B.a0(v.e.a)
return u==null?"":$.Ab().h(0,u).a},
cSW(d,e){if(e!=null&&A.xp(e.b)===A.xp(d.c))return""
return A.lh(B.E(d.d,"_"," "))},
uJ(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.al){t=u.c
s=$.j1().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
dXr(d){var w=B.y(d).i("n<1>")
w=B.IJ(new B.n(d,new A.aHf(),w),3,w.i("u.E"))
w=B.ii(w,new A.aHg(),B.G(w).i("u.E"),x.N).a9(0," ")
return A.lh(B.E(w,"_"," "))},
aqx:function aqx(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c3_:function c3_(d){this.a=d},
c2Y:function c2Y(d){this.a=d},
c2Z:function c2Z(){},
c30:function c30(){},
c2U:function c2U(d){this.a=d},
c2V:function c2V(){},
c2T:function c2T(d,e){this.a=d
this.b=e},
c2R:function c2R(){},
c2W:function c2W(){},
c2X:function c2X(d){this.a=d},
c2S:function c2S(d){this.a=d},
c3M:function c3M(d){this.a=d},
c3N:function c3N(){},
c3B:function c3B(d){this.a=d},
c3C:function c3C(){},
c3G:function c3G(){},
c3I:function c3I(){},
c3J:function c3J(){},
c1G:function c1G(){},
c1H:function c1H(){},
c3P:function c3P(){},
c3Q:function c3Q(){},
c3R:function c3R(){},
c3S:function c3S(){},
c3T:function c3T(d){this.a=d},
c0x:function c0x(){},
c0y:function c0y(){},
c1Q:function c1Q(){},
c1R:function c1R(){},
c1O:function c1O(){},
c1S:function c1S(){},
c1U:function c1U(d){this.a=d},
c1V:function c1V(){},
c1W:function c1W(){},
c1X:function c1X(d){this.a=d},
c1J:function c1J(){},
c1K:function c1K(){},
c1L:function c1L(){},
c1M:function c1M(){},
c1N:function c1N(){},
c2n:function c2n(d,e,f){this.a=d
this.b=e
this.c=f},
c2l:function c2l(d){this.a=d},
c2M:function c2M(d){this.a=d},
c2K:function c2K(){},
c2L:function c2L(){},
c2N:function c2N(){},
c2O:function c2O(d){this.a=d},
c2J:function c2J(){},
c2P:function c2P(){},
c2Q:function c2Q(){},
c28:function c28(){},
c29:function c29(){},
c21:function c21(){},
c22:function c22(){},
c2a:function c2a(){},
c2h:function c2h(){},
c2j:function c2j(){},
c24:function c24(){},
c26:function c26(d,e,f){this.a=d
this.b=e
this.c=f},
c27:function c27(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c2b:function c2b(d){this.a=d},
c2c:function c2c(){},
c2d:function c2d(){},
c1y:function c1y(){},
c1z:function c1z(){},
c1x:function c1x(){},
c1A:function c1A(){},
c1w:function c1w(){},
c1B:function c1B(){},
c1v:function c1v(){},
c0P:function c0P(d){this.a=d},
c0Q:function c0Q(){},
c0R:function c0R(d){this.a=d},
c11:function c11(){},
c12:function c12(){},
c13:function c13(){},
c14:function c14(){},
c16:function c16(d){this.a=d},
c0O:function c0O(){},
c15:function c15(){},
c17:function c17(){},
c2y:function c2y(){},
c2z:function c2z(){},
c2A:function c2A(){},
c2B:function c2B(){},
c0B:function c0B(d){this.a=d},
c0C:function c0C(){},
c0D:function c0D(){},
c0F:function c0F(){},
c0G:function c0G(d){this.a=d},
c1I:function c1I(){},
c3d:function c3d(){},
c3e:function c3e(){},
c3f:function c3f(){},
c32:function c32(d){this.a=d},
c33:function c33(d){this.a=d},
c34:function c34(){},
c3b:function c3b(){},
c3c:function c3c(){},
c35:function c35(){},
c36:function c36(){},
c37:function c37(){},
c38:function c38(){},
c39:function c39(){},
c3a:function c3a(){},
c31:function c31(d){this.a=d},
c0N:function c0N(d){this.a=d},
c1g:function c1g(){},
c1h:function c1h(){},
c1i:function c1i(){},
c1n:function c1n(){},
c1o:function c1o(){},
c1p:function c1p(){},
c1q:function c1q(d){this.a=d},
c1r:function c1r(){},
c3j:function c3j(){},
c3k:function c3k(){},
c2w:function c2w(){},
c3w:function c3w(d){this.a=d},
c3x:function c3x(d,e,f){this.a=d
this.b=e
this.c=f},
c3z:function c3z(d){this.a=d},
c3l:function c3l(){},
c3m:function c3m(d){this.a=d},
c3n:function c3n(d){this.a=d},
c3o:function c3o(d){this.a=d},
c3p:function c3p(d){this.a=d},
kv:function kv(d,e){this.a=d
this.b=e},
zf:function zf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bDX:function bDX(){},
bDk:function bDk(){},
bDl:function bDl(d){this.a=d},
bDm:function bDm(){},
bDn:function bDn(){},
bDo:function bDo(d){this.a=d},
bDp:function bDp(){},
bDB:function bDB(){},
bDC:function bDC(){},
bDD:function bDD(){},
bDO:function bDO(){},
bDP:function bDP(){},
bDQ:function bDQ(){},
bDR:function bDR(){},
bDS:function bDS(d){this.a=d},
bDT:function bDT(d){this.a=d},
bDU:function bDU(d){this.a=d},
bDV:function bDV(){},
bDE:function bDE(){},
bDj:function bDj(){},
bCY:function bCY(){},
bCZ:function bCZ(){},
bD_:function bD_(){},
bD9:function bD9(){},
bDa:function bDa(){},
bDb:function bDb(){},
bDc:function bDc(){},
bDd:function bDd(){},
bDe:function bDe(){},
bDf:function bDf(){},
bDx:function bDx(){},
bDy:function bDy(){},
bFJ:function bFJ(){},
bFK:function bFK(d){this.a=d},
bFL:function bFL(){},
bFW:function bFW(){},
bG3:function bG3(){},
bGb:function bGb(d){this.a=d},
bGd:function bGd(){},
bGa:function bGa(d,e){this.a=d
this.b=e},
bG4:function bG4(){},
bG5:function bG5(d){this.a=d},
bGc:function bGc(d,e,f){this.a=d
this.b=e
this.c=f},
bG6:function bG6(d){this.a=d},
bG7:function bG7(d,e,f){this.a=d
this.b=e
this.c=f},
bG8:function bG8(d){this.a=d},
bG9:function bG9(d){this.a=d},
bFM:function bFM(){},
bFN:function bFN(d){this.a=d},
bFO:function bFO(d){this.a=d},
bFP:function bFP(d){this.a=d},
bFQ:function bFQ(d){this.a=d},
bFR:function bFR(d,e){this.a=d
this.b=e},
bFS:function bFS(d,e,f){this.a=d
this.b=e
this.c=f},
bFT:function bFT(d){this.a=d},
bFU:function bFU(d){this.a=d},
bFV:function bFV(d){this.a=d},
bFX:function bFX(d){this.a=d},
bFY:function bFY(d){this.a=d},
bFZ:function bFZ(d,e,f){this.a=d
this.b=e
this.c=f},
bG_:function bG_(d,e,f){this.a=d
this.b=e
this.c=f},
bG0:function bG0(d){this.a=d},
bG1:function bG1(d){this.a=d},
bG2:function bG2(d,e,f){this.a=d
this.b=e
this.c=f},
bGF:function bGF(d){this.a=d},
bGx:function bGx(d,e){this.a=d
this.b=e},
bGv:function bGv(){},
bGw:function bGw(d,e){this.a=d
this.b=e},
bGy:function bGy(d,e){this.a=d
this.b=e},
bGu:function bGu(d){this.a=d},
bGz:function bGz(){},
bGA:function bGA(){},
bGB:function bGB(d){this.a=d},
bGC:function bGC(){},
bGD:function bGD(d){this.a=d},
bGt:function bGt(d){this.a=d},
bGE:function bGE(){},
bGs:function bGs(){},
bFI:function bFI(d){this.a=d},
bFr:function bFr(){},
bFs:function bFs(){},
bFt:function bFt(){},
bFA:function bFA(d,e,f){this.a=d
this.b=e
this.c=f},
bFB:function bFB(d,e,f){this.a=d
this.b=e
this.c=f},
bFC:function bFC(d,e,f){this.a=d
this.b=e
this.c=f},
bFD:function bFD(d,e,f){this.a=d
this.b=e
this.c=f},
bFE:function bFE(){},
bFF:function bFF(){},
bFG:function bFG(d){this.a=d},
bFH:function bFH(d){this.a=d},
bFu:function bFu(d){this.a=d},
bFv:function bFv(d,e){this.a=d
this.b=e},
bFw:function bFw(d){this.a=d},
bFx:function bFx(d){this.a=d},
bFy:function bFy(d,e){this.a=d
this.b=e},
bFz:function bFz(d,e,f){this.a=d
this.b=e
this.c=f},
bGe:function bGe(){},
bGf:function bGf(d){this.a=d},
bGg:function bGg(){},
bGk:function bGk(){},
bGl:function bGl(){},
bGm:function bGm(){},
bGn:function bGn(){},
bGo:function bGo(){},
bGp:function bGp(){},
bGq:function bGq(d){this.a=d},
bGr:function bGr(){},
bGh:function bGh(){},
bGi:function bGi(d,e,f){this.a=d
this.b=e
this.c=f},
bGj:function bGj(d,e,f){this.a=d
this.b=e
this.c=f},
bGX:function bGX(){},
bGY:function bGY(d,e){this.a=d
this.b=e},
bGZ:function bGZ(){},
bGL:function bGL(){},
bGM:function bGM(){},
bGN:function bGN(d,e){this.a=d
this.b=e},
bGP:function bGP(d,e){this.a=d
this.b=e},
bGQ:function bGQ(d,e,f){this.a=d
this.b=e
this.c=f},
bGK:function bGK(){},
bGR:function bGR(d,e){this.a=d
this.b=e},
bGJ:function bGJ(){},
bGS:function bGS(d,e){this.a=d
this.b=e},
bGI:function bGI(){},
bGT:function bGT(d,e){this.a=d
this.b=e},
bGH:function bGH(){},
bGU:function bGU(){},
bGV:function bGV(d){this.a=d},
bGG:function bGG(){},
bGW:function bGW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bGO:function bGO(){},
Gk:function Gk(d,e,f,g,h,i,j){var _=this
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
aHq:function aHq(){},
aHr:function aHr(){},
aHx:function aHx(){},
aHk:function aHk(d){this.a=d},
aHl:function aHl(d,e){this.a=d
this.b=e},
aHi:function aHi(d){this.a=d},
aHh:function aHh(d){this.a=d},
aHj:function aHj(){},
aHs:function aHs(){},
aHt:function aHt(){},
aHm:function aHm(){},
aHy:function aHy(){},
aHz:function aHz(){},
aHv:function aHv(d){this.a=d},
aHw:function aHw(d,e){this.a=d
this.b=e},
aHu:function aHu(){},
aHn:function aHn(){},
aHo:function aHo(){},
aHp:function aHp(d){this.a=d},
aHf:function aHf(){},
aHg:function aHg(){},
e47(d){var w,v=null,u=$.dzD().b5(0,d),t=B.w(u,B.G(u).i("u.E"))
if(t.length===1){u=$.dzC()
u=u.b.test(d)}else u=!1
if(u)return C.c.gV(t).b[0]
if(t.length===1){u=$.dzB()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dzA().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.F1().ab(w))return v
u=$.dzE()
if(!u.b.test(d)&&A.dK(A.dk(d).a).length!==0)return v
return A.d9t(C.b.dg(d,C.c.gV(t).b.index,C.c.gV(t).gbp()," "))?C.c.gV(t).b[0]:v},
d9t(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).b5(0,d),w=new B.dI(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.E(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eDs.j(0,r[1])?1:0
r=B.bd(r,s,null,x.N)
w=$.dzF()
return r.aP(0,w.gbb(w))},
e4l(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.b.c0(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.b5(0,t)
t=new B.dI(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.c.a9(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.c.aP(w,A.edt())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bh(w,0,x.N),u=J.Z(p.a),p=p.b,t=new B.bO(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a2(B.aV())
q.push(r.b+" "+v[r.a])}return C.c.a9(q,", ")},
d9D(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.WK.h(0,C.b.P(u,0,2))
if(t==null){w=D.WK.h(0,u[0])
w.toString
t=w}v=D.dCQ.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
e4m(d,e){var w,v=$.dB9().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eAA.j(0,w)&&J.a2R(d,new A.bVK(w))},
d9B(d,e){return C.c.B(d.a,new A.bVs(e))},
d9C(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bD(v)
break A}return w},
bD(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dc(B.E(d,w,""))
return w==null?0:w},
e4o(d,e){var w=new A.bWF(),v=new A.bWE(w),u=d+" "+e,t=$.d0q(),s=!1
if(t.b.test(u)){t=$.lO()
if(!t.b.test(u)){t=$.dBo()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lO()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.e4p(d,e,u,w,v)},
e4p(d,e,f,g,h){var w=$.dCQ()
if(w.b.test(d)){w=$.dDa()
w=!w.b.test(e)}else w=!1
$.wo=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.wo=!1}},
e4n(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bWD(),j=$.dAz().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dAx().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.b.a7(d,C.b.bz(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iK(v)}v=u[4]
v.toString
v=A.bD(v)
return k.$2(w,v*(r?q:1))}p=$.dAX().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bD(v)/2)}o=$.dBw().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b5(0,B.E(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bD(v)*(q+1))}n=$.dCA().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bD(v))}m=$.dAc().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bD(v))}l=$.dAD().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bD(v)
k=k[2]
k.toString
k=v<A.bD(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
d9F(d,e){var w,v,u,t,s=B.aD(d),r=s==null||!s.e?null:$.dCp().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.as(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.b.dg(e,0,r.gbp(),B.e(v[1])+B.e(v[2])+".00"):e},
E0(d){var w,v,u,t,s,r
d=C.b.A(C.b.A(C.b.A(C.b.A(d,$.dDh(),new A.bVL()),$.dA_(),new A.bVM()),$.dzP(),new A.bVN()),$.dAJ(),new A.bVO())
w=$.wo?null:A.Ee(d)
v=A.d9E(w==null?d:w)
if(v!==d)return v
u=$.cYQ().q(d)
t=u==null?null:u.b[0]
if(t==null)return v
s=C.b.a7(d,t.length)
r=A.d9E(s)
return r===s?v:t+r},
d9E(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.b.asf(C.b.A(C.b.A(C.b.A(C.b.A(C.b.F(C.b.A(C.b.A(C.b.F(C.b.A(C.b.F(C.b.F(C.b.A(C.b.A(C.b.A(C.b.F(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.F(C.b.A(C.b.F(C.b.F(C.b.A(A.ddx(d),$.dAi(),new A.bVP()),$.dAf(),""),$.dA0(),""),$.dzX(),new A.bVQ()),$.dBn(),""),$.dD6(),new A.bVR()),$.dD9(),new A.bW1()),$.dAV(),new A.bWc()),$.dBy(),new A.bWn()),$.dCn(),new A.bWy()),$.dD1(),new A.bWz()),$.dCq(),new A.bWA()),$.dA5(),new A.bWB()),$.dAO(),new A.bWC()),$.dD4(),new A.bVS()),$.dAB(),new A.bVT()),$.dBg(),""),$.dA1(),new A.bVU()),$.dCV(),new A.bVV()),$.dD8(),new A.bVW()),$.dB3(),""),$.dD5(),""),$.dAM(),new A.bVX()),$.dB6(),""),$.dCj(),new A.bVY()),$.dDg(),new A.bVZ()),$.dBq(),"create it"),$.dAn(),new A.bW_()),$.dCI(),new A.bW0()),$.dBQ(),new A.bW2()),$.dD7(),new A.bW3())),j=$.dAe().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.E("make those "+w+" into one","  "," ")}k=C.b.A(k,$.dAQ(),new A.bW4())
v=$.dDv().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dK(A.dk(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.d9C(u)
t=w[3]
t.toString
s=u-A.bD(t)
if(s>0)k=B.e(w[1])+" "+C.h.aq(s,2)}r=$.dCS().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dCr().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dK(A.dk(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dAq().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.F(C.b.F(A.e4n(C.b.A(k,$.dAN(),new A.bW5())),$.dBH(),""),$.dAI(),"on the 1st"),$.dCC(),new A.bW6()),$.dCb(),new A.bW7()),$.dB8(),new A.bW8()),$.dC4(),new A.bW9()),$.dAo(),new A.bWa()),$.dBi(),new A.bWb()),$.dDw(),new A.bWd()),$.dCf(),new A.bWe()),$.dBL(),new A.bWf()),$.dDk(),new A.bWg()),$.dBs(),new A.bWh())
u=$.dBl()
w=C.b.A(C.b.A(C.b.A(B.ar(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.F(C.b.A(C.b.F(C.b.F(C.b.A(B.ar(C.b.F(C.b.F(C.b.A(B.E(w,u,""),$.dDp(),new A.bWi()),$.dzV(),""),$.dCh(),"gas "),$.dBI(),new A.bWj(),null),$.dBh(),new A.bWk()),$.dCK(),"split it "),$.dA6(),"between "),$.dCE(),new A.bWl()),$.dAC(),"split it in half"),$.dB5(),new A.bWm()),$.dBx(),A.edu()),$.dAy(),new A.bWo()),$.dzR(),new A.bWp()),$.dAg(),new A.bWq()),$.dAY(),new A.bWr(),null),$.dCJ(),new A.bWs()),$.dD2(),new A.bWt()),$.dCZ(),new A.bWu())
u=$.dDo()
w=B.E(w,u,"last Saturday")
u=$.dDn()
k=C.b.A(C.b.A(C.b.F(C.b.A(C.b.F(C.b.F(B.E(w,u,"weekly shop"),$.dA4(),"refund for bottles"),$.dBe(),"every month on the 31st"),$.dBY(),new A.bWv()),$.dA9(),"cashback"),$.dAT(),new A.bWw()),$.dCL(),new A.bWx())
if(!$.wo)k=A.ao4(k)
o=$.dBD().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dA3().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dCu().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dK(A.dk(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.aq(A.bD(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
ao4(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bVJ(),b3=$.dC2().q(b4)
if(b3==null)b3=$.dBT().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dK(A.dk(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.ji(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.ji(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dAw().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dK(A.dk(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.ji(v,w)/2)}r=$.dCD().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ji(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iK(w))}p=$.dC8().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ji(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.ao3(w))/100)}o=$.dCa().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ji(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.ao3(w))/100)}n=$.dA8().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bD(v)
u=w[1]
u.toString
t=v-A.bD(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dB0().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bD(v)
u=w[3]
u.toString
t=v-A.bD(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dC0().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bD(v)
v=t>0?t:A.ao3(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.ji(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.ji(v,w))}k=$.dCB().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dAU().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bD(v)
u=w[2]
u.toString
t=v-A.bD(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dAa().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bD(v)
u=w[3]
u.toString
t=v-A.bD(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dCw().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dAZ().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dCM().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.ji(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iK(w))}e=$.dAK().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.ji(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.ji(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dB_().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.ji(v,w)/2)}a0=$.dBZ().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ji(v,q)
w=D.kz.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dBM().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.ji(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.ao3(w))/100)}a3=$.dBN().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.ji(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.ao3(w))/100)}a4=$.dBJ().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.ji(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.ji(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dC3(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.bVI(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.ji(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.ji(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.b_(a8,null)
a8=b0==null?D.WE.h(0,a8.toLowerCase()):b0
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
default:u=t>a2&&D.eCK.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dBK().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dK(A.dk(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.ji(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.ji(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.Ee(b4)
return w==null?b4:w},
Yk(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).b5(0,d),w=new B.dI(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cF(t))}return s},
bWG(d,e){var w,v,u,t,s,r,q=$.wo
$.cW2=$.wo=!0
w=d+" "+e
v=A.E0(w)
u=A.ao4(v)
t=A.ao4(A.E0(d))
s=A.ao4(A.E0(e))
$.wo=q
$.cW2=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.e52(d,e))return!0
r=A.Yk(w)
return r.NW(A.Yk(t))&&r.NW(A.Yk(s))&&!r.NW(A.Yk(u))},
ao3(d){var w=B.b_(d,null)
if(w==null)w=D.dEk.h(0,d.toLowerCase())
return w==null?0:w},
ji(d,e){var w=A.bD(e),v=A.dK(A.dk(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.c.gG(v).e.b*12?w/100:w},
e4j(d){return A.dK(A.dk(d).a).length!==0},
e4k(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d0q().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.b.c0(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.y(k8).i("n<1>")
v=B.w(new B.n(k8,new A.bVt(),w),w.i("u.E"))
if(v.length>1){u=B.c([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.p)(v),++s,t=q){r=l1.aU(C.j,"create a category "+v[s],l4)
q=B.w(t,w)
p=r.b
C.c.C(q,p)
C.c.C(u,p)}l0.bd=l0.bf=l0.bT=""
return new B.I(t,u,F.aM)}}k8=B.c([],x.R)
for(w=J.aX(l2),q=w.gI(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.bVH(l0,l2)
m=$.dCg().q(l3)
l=m==null?k4:l1.qP("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aV(l2,new A.bVu())
k=B.aD(new B.n(q,new A.bVv(l),q.$ti.i("n<u.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a4(A.bD(k8)*100))}}q=$.dBa()
if(q.b.test(l3)){j=B.aD(w.aV(l2,new A.bVx()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.aK([j],x.a))}i=B.aD(l2)
h=B.aD(l0.jE)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.jE.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=l0.e4
if(!p.b.test(o)){q=$.dzW()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aT()
i.c=h.c
i.b=h.b
l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.aK([i],x.a))}g=B.aD(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dBf().q(l3)
if(f==null)f=$.d0m().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bD(p)*100
q=p}else q=!1
if(q)l0.c6="minus "+B.e(f.b[1])
q=$.dCY().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dDb()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.c6="and water bill "+e}q=$.dzO().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaI(l2))l0.c6="make it "+d
q=$.dCO()
if(q.b.test(l3)){q=B.aD(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.c6="monthly"
a0=B.aD(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dAF().q(l3)
q=$.dC5().q(l3)
a2=q==null?k4:q.b[1]
q=$.dzI().q(l3)
a3=q==null?k4:q.b[1]
a4=A.dk(l3).a
if(a4.length===1&&C.c.gV(a4).a===D.a_){q=C.c.gV(a4).e
if((q==null?0:q)>=100){q=C.c.gV(a4).e
q.toString
a5=q}else{q=C.c.gV(a4).d
a5=q}}else a5=0
a6=$.dzQ().q(l3)
q=$.dAh().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dBS()
if(q.b.test(l3))l0.c6="twice"
q=$.dBP()
if(q.b.test(l3))l0.c6=k5
q=$.dCo().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.c6="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a4(A.bD(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d0u().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bD(b0)*100>Math.abs(k.a))l0.c6="make it "+b0
q=$.dCm().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bD(b1)*100<Math.abs(k.a))l0.c6="minus "+b1
q=$.dCH().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iK(b2))
b3=$.dCc().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iK(w)
k8=k8[2]
k8.toString
a9=w*C.h.a4(A.bD(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dCi().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.d9B(l1,o)){q=p[2]
q.toString
q=!C.b.ac(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.c6="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dCX().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.c6="delete "+b6
q=$.dBz().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.d9B(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.c6="put it under "+B.e(b8)
if(a2!=null&&A.bD(a2)*100<Math.abs(k.a))l0.c6="make it "+a2
if(a3!=null&&A.bD(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a4(A.bD(a3)*100))
l0.c6="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dBc()
p=l0.e4
q=q.b.test(p)&&!l0.mv}if(q){q=a6.b
l0.c6=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a6(a5,100)===C.e.a6(q,100)}else q=!1
if(q)l0.c6="make it "+C.h.aq(a5/100,2)
q=$.dzU()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.jE.length===0)l0.c6="put it together"
q=$.dBW().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.b.bL(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aT()
k.c=A.lh(b9)
return new B.I(l2,C.j,B.aK([k],x.a))}if(!(a7!=null&&C.c.B(B.c(k.c.toLowerCase().split(" "),x.s),new A.bVy(a7)))){q=$.dAS()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dCy().q(l3)
if(c0!=null)l0.c6="scrap that, "+B.e(c0.b[1])
c1=$.d0o().q(l3)
if(c1!=null){q=c1.b
l0.c6=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.jE.length===0){q=$.d0v().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.c6="all "+B.e($.d0v().q(l3).b[1])
if(w.gaI(l2)){q=$.dzZ()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dB2().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaI(l2))l0.c6="no "+c2
q=$.dAu()
if(q.b.test(l3)){q=$.d0l()
p=l0.e4
q=!q.b.test(p)}else q=!1
if(q)l0.c6=k6
q=$.dC9().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d0t()
p=l0.e4
q=q.b.test(p)}else q=!1
if(q)l0.c6=c3+" percent off"
q=$.d0t()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aD(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dBU().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a4(A.bD(c5)*100))
q=$.dCe().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a4(A.bD(c6)*100))}if(k8.length===0)return k4
c7=C.c.gG(k8)
q=$.dAj()
if(q.b.test(l3)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).b5(0,l3),p=new B.dI(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.as(c8,k4))}if(B.bh(q,0,x.S).aP(0,new A.bVz(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dCW()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dBV()
p=l0.e4
if(q.b.test(p)){q=$.cYV()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dDs().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a4(A.bD(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dCk().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.c6="no it was "+d1
q=$.dzY().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.c6="put that in a new category "+d2
d3=$.dAW().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.c6=k6
d4=$.dDd().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bD(d5)*100<Math.abs(c7.a))l0.c6=d5+" of that was "+d6}q=$.dAs().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.c6="minus "+d7
q=$.dAd().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
l0.c6=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dBk(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fX(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.c6=B.fX(p,"{2}",q,0)
break}q=$.dB7().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.c.B($.dAb(),new A.bVA(l3))&&l1.qP(l3)==null))q=e0!=null&&C.h.a4(A.bD(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dBb()
if(!q.b.test(l3)){q=$.dDm()
if(q.b.test(l3)){q=$.dC6()
p=l0.e4
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dBp().q(l3)
e2=$.dD_().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.d9D(e1)
else{e2.toString
e3=1-A.d9D(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a4(Math.abs(c7.a)*e3))}q=$.dBG().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.c6="add a note "+e4
q=$.dCv()
if(q.b.test(l3))l0.c6=k5
e5=new A.bVF(k8)
e6=$.dCP().q(l3)
e7=$.dB1().q(l0.e4)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a4(A.bD(q)*100)
p=e7.b[1]
p.toString
p=q*A.iK(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dCG().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a4(A.bD(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d0n().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.c6="delete "+B.e(e9.b[1])
f0=$.dAL().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dAm().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aT()
k8=f2.d
f2.d=B.ap(B.O(k8),B.W(k8),B.af(k8)-1,0,0,0,0)
l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.aK([f2],x.a))}}f3=$.dBv().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a4(A.bD(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a4(A.bD(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dCR().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k8,new A.bVB(C.h.a4(A.bD(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gV(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a4(A.bD(q)*100))}}f6=$.dDf().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.bD(k8)*100))}}f7=$.dD0().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a4(A.bD(q)*100))}}if(k8.length===2){q=$.dDj()
q=q.b.test(l3)}else q=!1
if(q)l0.c6=k7
f8=$.dAt().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.c6="delete "+B.e(b5.b[1])
f9=$.dAr().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dK(A.dk(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.c6="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dDl().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a4(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a4(g1/A.iK(g0)))
g2=B.a0(new B.n(k8,new A.bVC(),x.i))
if(g2!=null){q=$.dzK()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.bv(k8,x.a))}g3=$.dBt().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a4(A.bD(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.bD(k8)*100))}}g4=$.dBu().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a4(A.bD(q)*100))}}g6=$.dCT().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a4(A.bD(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a4(A.bD(q)*100))
return new B.I(l2,C.j,B.aK([g7,g8],x.a))}}g9=$.dBr().q(l3)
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
return new B.I(l2,C.j,B.aK([g7,g8],x.a))}}h0=$.dBC().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.c6=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dA2()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dDc().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.c6=k6
if(k8.length>1){h2=$.dBE().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.c6="delete "+h3
f=$.dAE().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.c6="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dAH().q(l3)
if(h4!=null&&C.c.gE(k8).c.length!==0)l0.c6=(C.c.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dDi().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.dK(A.dk(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aT()
k8=q[2]
k8.toString
k.c=A.lh(k8)
l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.aK([k],x.a))}}b0=$.dBm().q(l3)
if(b0!=null){q=b0.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8&&g7.d.l(0,g8.d)){k8=g7.a
q=g8.a
w.U(l2,g8)
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dD3().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dCl().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aT()
k8=h9.b[2]
k8.toString
i0.c=A.lh(k8)
l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.aK([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dDy()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a6(i1,10))
q=$.dDx()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dDq()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dDu().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dCF().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a4(A.bD(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dDe().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a4(A.bD(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dBA()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aT()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.aK([c7],x.a))}i3=$.dzN().q(l3)
if(i3!=null){q=x.X
l=B.a0(new B.n(new B.hZ(w.jk(l2,new A.bVD(),x.T),q),new A.bVE(i3),q.i("n<u.E>")))
if(l!=null)l0.c6=B.e(i3.b[1])+" in a new category "+l}q=$.dAR().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a4(A.bD(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dzS().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d0l()
p=l0.e4
q=q.b.test(p)}else q=!1
if(q)l0.c6="delete "+i5
q=$.dBX()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1)
p=l0.e4
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dB4()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dBj().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a4(A.bD(i6)*100)===C.c.cg(k8,0,new A.bVw(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dzM().q(l0.e4)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dzT()
q=q.b.test(l3)}else q=!1
if(q)l0.c6=l3+" "+i7
q=$.dCU()
if(q.b.test(l3)&&k8.length>1)l0.c6=k7
k8=$.dA7().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.b.ac(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aT()
c7.c=A.lh(d6)
l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.aK([c7],x.a))}k8=$.dAk().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.c6="that was "+(C.b.ac(i8,"the ")?"on ":"")+i8
k8=$.dAl()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aT()
c7.d=B.ap(B.O(i9),B.W(i9),B.af(i9)-1,0,0,0,0)
l0.bd=l0.bf=l0.bT=""
return new B.I(l2,C.j,B.aK([c7],x.a))}k8=$.dCd().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a4(A.bD(j0)*100))
k8=$.dC1().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iK(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dDr()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dAv()
if(k8.b.test(l3))l0.c6=k6
j2=$.dBd().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.c6="minus "+B.e(q==null?k8[2]:q)}k8=$.dCz()
if(k8.b.test(l3))l0.c6="start over"
k8=$.dC_().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a4(A.bD(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dCx().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.c6="no it was "+j5
k8=$.dzJ()
q=l0.e4
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dCN().q(l3):k4
k8=$.dC7().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iK(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dDt().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a4(A.bD(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dBO().q(l3)
if(j9!=null){k8=j9.b
l0.c6="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dAG()
if(k8.b.test(l3)){a9=l0.qy
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dBR()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.c6="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dAP().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a4(A.bD(k0)*100))
k8=$.dBB()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dAA().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a4(Math.abs(c7.a)/k8))}k8=$.dCs().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.dK(A.dk(k2).a).length!==0)l0.c6=k2+" "+C.h.aq(Math.abs(c7.a)/100,2)
k3=$.dCt().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.dK(A.dk(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.aq(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.aq(A.bD(a9)/2,2)
l0.c6=B.e(w)+" "+k8}return k4},
B(d){return B.b(d,!1,!1)},
iK(d){var w=B.b_(d,null)
if(w==null)w=D.WE.h(0,d.toLowerCase())
return w==null?0:w},
cVS(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dE2()
if(q.b.test(e)){q=$.dE9()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dF2()
if(q.b.test(e)){w=$.wo
$.wo=!0
v=A.ao4(A.E0(d))
$.wo=w
q=!A.Yk(d).NW(A.Yk(v))}else q=!1
if(q)return!1
q=C.b.W(d)
u=C.b.W(e)
t=q+" # "+u
if(f){s=$.dE4()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.c.B($.dEX(),new A.bXk(t))&&!A.e4B(d,e))return!0
if(A.e4o(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bWG(d,e))return!0
q=$.pP()
if(!q.b.test(e))return!1
q=$.dEE().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.dK(A.dk(r).a).length!==0}else q=!1
return q},
e4B(d,e){var w,v,u=$.dEY()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dK(A.dk(d).a)
v=A.dK(A.dk(e).a)
return w.length!==0&&v.length!==0&&C.c.gE(C.c.gG(w).e.a)!==C.c.gE(C.c.gG(v).e.a)},
e4z(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.b.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.am(o)
if(n.gt(o)===1){w=$.d0C()
w=w.b.test(p)}else w=!1
if(w)d.e0=p
w=g.a
v=J.am(w)
if(v.gt(w)===f.length){u=$.dF5()
u=u.b.test(h)}else u=!1
if(u){u=B.bh(w,0,x.a)
t=B.G(u)
d.lL=new B.eh(new B.n(u,new A.bXt(f),t.i("n<u.E>")),new A.bXu(),t.i("eh<u.E,l>")).cg(0,-1,new A.bXv(),x.S)}u=!1
if(n.ga2(o)){t=g.c
if(t.gt(t)===1){t=$.a2G()
if(t.b.test(h)){u=$.pP()
u=!u.b.test(h)}}}if(u)d.mz=v.bz(w,g.c.gV(0))
if(n.gt(o)===1){o=$.dDW()
o=o.b.test(h)}else o=!1
if(o)d.qw=!0
s=d.od
d.od=""
if(s.length!==0){d.mx=s
return}o=!0
if(f.length!==0)if(!d.f6)if(v.gt(w)===f.length){n=$.dF8()
if(!n.b.test(h)){o=$.awU()
o=o.b.test(h)||!e.eU(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bh(w,0,x.a),u=J.Z(n.a),n=n.b,t=new B.bO(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a2(B.aV())
q=r.a
if(!A.B_(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.c.gV(o)].c.length!==0&&v.h(w,C.c.gV(o)).c!==f[C.c.gV(o)].c&&v.h(w,C.c.gV(o)).a===f[C.c.gV(o)].a
d.my=n
if(o.length!==0&&!n)return
d.mx=h
d.iO=f},
e4w(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.dJ.length===0?m:$.dF7().q(f)
if(l!=null){w=l.b
d.c6=B.e(w[1])+"."+B.e(w[2])}w=$.a2G()
if(w.b.test(f))return!1
v=$.dDR().q(f)
u=$.dDQ().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cSX(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.dJ=w
d.bd=d.bf=d.bT=""
return!0}w=$.d0w().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eU(o))return!1
n=C.b.F(d.bT,". ","")
if(d.dJ.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.dJ
if(r.length===0)w.push(n)
else C.c.C(w,r)
w.push(o)
s=A.cSX(e,C.c.a9(w," and "))
if(s.length<2)return!1
d.dJ=s
d.bd=d.bf=d.bT=""
return!0},
E1(d,e){var w,v=A.dk(e).a,u=B.a0(new B.n(v,new A.bWK(),B.y(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
e4r(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dE3().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.bX5()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.c6=B.e(v[5])+" "+C.h.aq(s,2)
return d3}}r=d5.vv
q=d5.tm
p=d5.tn
d5.vv=null
d5.tm=!1
d5.tn=""
w=J.aX(d7)
o=B.aD(w.aV(d7,new A.bWN()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dEt()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bo(r.b)
d5.bd=d5.bf=d5.bT=""
return new B.I(d7,C.j,B.aK([n],x.a))}v=$.dFi()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dFj().q(d8)
if(m==null)m=$.dF_().q(d8)
l=$.dEj().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.E1(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.vv=new B.d(w.bz(d7,o),j)
o.db=null
o.db=o.aT()
o.bo(s)
d5.bd=d5.bf=d5.bT=""
return new B.I(d7,C.j,B.aK([o],x.a))}}if(q){v=$.dE6()
v=v.b.test(d8)}else v=!1
if(v){d5.tm=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dEb().q(d8)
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
s=A.E1(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.tm=!0
d5.qy=s
d5.bd=d5.bf=d5.bT=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.iN
v=!1
if(f!=null)if(d5.ia.length!==0)if(f<w.gt(d7))if(C.c.aP(d5.ia,new A.bWO(d7))){v=$.d0D()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.ia,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.bo(C.c.cg(v,Math.abs(n.a),new A.bWP(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.ia=B.c([],x.t)
d5.iN=null
d5.mv=!1
d5.bd=d5.bf=d5.bT=""
w=B.aK([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.mz
a1=d5.kH
a2=d5.ef
d5.mz=-1
d5.kH=!1
d5.ef=""
a3=$.dEp().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.E1(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aT()
o.bo(s)
d5.bd=d5.bf=d5.bT=""
return new B.I(d7,C.j,B.aK([o],x.a))}}a4=d5.bM
d5.bM=""
if(a4.length!==0){s=$.cRi().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.E1(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bd=d5.bf=d5.bT=""
d5.c6=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dFb().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eU(a5)){d5.bM=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.e0
d5.e0=""
a7=a6.length===0?d3:$.dEs().q(d8)
if(a7!=null){v=$.d0C().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.b.dg(a6,u,u+v,t)
s=E.oR(d6.aU(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aT()
o.bo(Math.abs(s.a))
d5.e0=a8
d5.bd=d5.bf=d5.bT=""
return new B.I(d7,C.j,B.aK([o],x.a))}}a9=$.dDL().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vg(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.bWY(b1))){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aT()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bd=d5.bf=d5.bT=""
return new B.I(d7,C.j,B.bv(v,x.a))}}v=$.dDO()
if(v.b.test(d8)){d5.kH=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dEB()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dDz().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.E1(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f1(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dF9().q(d8)
if(b4!=null)d5.c6="rounded up to "+B.e(b4.b[1])
b5=new A.bWL(d7)
b6=new A.bWM(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dDF().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a0(d6.aU(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.bWZ(b8))}b9=$.dEl().q(d8)
if(b9!=null){c0=w.aV(d7,new A.bX_()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bd=d5.bf=d5.bT=""
return d6.aU(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dEL().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vg(C.b.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.bX0(b0))
u=$.d0x()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.bX1())}u=$.dES()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.mw
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.d9H(v)
u=B.y(v).i("jS<1,aM>")
v=B.w(new B.jS(v,b5,u),u.i("u.E"))
c2=v}}if(J.aE(c2)!==0){d5.mw=""
return b6.$2(c2,new A.bX2())}}v=$.a2G()
u=!1
if(!v.b.test(d8)){v=$.dE1()
if(v.b.test(d8)){v=$.dEC()
if(!v.b.test(d8))if(d6.eU(d8)){v=$.dF3()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.j0
d5.j0=!1
if(c3){v=$.pP()
v=v.b.test(d8)}else v=!1
if(v){s=$.cRi().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.E1(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.bX3(c0))}}v=$.dFc()
if(v.b.test(d8)){d5.j0=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.bX6()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dDV().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.j0=!0
c0=Math.abs(o.a)
f=C.e.a6(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.bX4(f,c0))}v=$.dDJ()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.bWQ())
c5=$.dEu().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vg(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vg(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.bWR(b0))
if(v)return b6.$2(B.c([o],x.R),new A.bWS(c5))}v=$.dEG()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gI(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.bWT())}c6=$.dET().q(d8)
v=B.c([],x.R)
for(u=w.gI(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.c.aP(v,new A.bWU())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.b.dg(d8,c7.index,c6.gbp(),"the "+n.c)
d5.c6=d8}c8=$.dFe().q(d8)
if(c8!=null){n=B.aD(w.aV(d7,new A.bWV(c8)))
if(n!=null){d8=C.b.dg(d8,c8.b.index,c8.gbp(),"the "+n.c)
d5.c6=d8}}v=$.dE0().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dk(d7,new A.bWW(c9))
v=B.c([],x.s)
u=w.dR(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b2(u,u.gt(0),t.i("b2<aN.E>"))
t=t.i("aN.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.tn=C.c.gV(v).toLowerCase()
if(v.length>1)d5.mw=C.c.a9(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dEA().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.ef=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dEz().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.bWX(d2))){if(a2.length!==0){d5.c6="the "+d2+" "+a2
return d3}d5.tn=d2}return d3},
e4A(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dEr()
if(c5.b.test(c9))c6.c6="new category"
w=A.e4k(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aX(c8),t=u.gI(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.bXy(v)
if(v.length!==0){p=$.dE8().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dE7().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iK(C.c.gG(o.split(" ")))
m=n===0?v:B.bd(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aE(m)>1){for(c5=J.Z(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aT()
u=v.a
t=Math.abs(C.h.a4(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bd=c6.bf=c6.bT=""
return new B.I(c8,C.j,B.bv(m,x.a))}}l=$.dDP().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.c6=k+" was "+B.e(l.b[3])
t=$.dEe().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.c6="that was "+C.c.gG(j.split(" "))+"'s treat"
i=$.dEx().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.c6="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.c6="that was "+B.e(t[2])+"'s treat"}}h=$.dEk().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.c6="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dEi().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.c6="no it was "+g
f=$.dEH().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.c6="delete "+e
t=$.dDG().q(c9)
d=t==null?c4:t.b[1]
t=$.dEP().q(c6.e4)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.c6=a0+" "+d
a1=C.c.gG(v)
a2=$.dEV().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.E1(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aT()
a1.bo(a3)
c6.bd=c6.bf=c6.bT=""
return new B.I(c8,C.j,B.aK([a1],x.a))}}}a5=B.aD(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dEo()
v=v.b.test(c9)}if(v){a1=E.oR(c7.aU(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bd=c6.bf=c6.bT=""
v=B.w(u.fH(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aM)}}if(u.ga2(c8)){v=$.d0F()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d0F().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.bXw(a6)))c6.c6="delete "+a6
a7=c6.vu
c6.vu=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pP()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aU(C.j,"lunch "+c9,d0).b
v=J.am(a3)
if(v.gt(a3)===1){a1.bo(Math.abs(v.gV(a3).a))
c6.bd=c6.bf=c6.bT=""
return new B.I(c8,C.j,B.aK([a1],x.a))}}a8=$.dF4().q(c9)
if(a8!=null)c6.c6="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dDM().q(c9)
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
v="take "+b0+" off "+v}c6.c6=v}b1=c6.lm
c6.lm=C.pL
v=$.dFd()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gI(c8);t.k();)v.push(t.gu().e)
c6.lm=v}v=$.dDK().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bh(c8,0,v),s=J.Z(v.a),v=v.b,r=new B.bO(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a2(B.aV())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c1(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bd=c6.bf=c6.bT=""
return new B.I(c8,C.j,t)}}b4=B.aD(u.aV(c8,new A.bXx()))
v=$.dEQ().q(c9)
if(v==null)v=$.dDU().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dEa().q(c9)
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
if(c7.eU(b3)){r=t[2]
r.toString
r=c7.eU(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a6(o,2)
c0=b4.aT()
c0.db=null
c0.bo(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.lh(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fB(b8)
b4.db=null
b4.db=b4.aT()
b4.bo(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.lh(v)}else b4.fB(b7)
c6.bd=c6.bf=c6.bT=""
v=x.a
u=B.w(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aK([b4],v))}}t=b5==null
if(t){s=$.dDD().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a0(c7.aU(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aT()
a1.db=null
a1.d=c2
c6.bd=c6.bf=c6.bT=""
c6.vu=u.gt(c8)
v=x.a
u=B.w(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gI(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.O(t)===B.O(c2)&&B.W(t)===B.W(c2)&&B.af(t)===B.af(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aT()
a1.e=!1}c6.bd=c6.bf=c6.bT=""
return new B.I(c8,C.j,B.bv(c5,x.a))},
e4y(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.c6=C.b.A(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.bXp())
w=$.dDI()
if(w.b.test(a2)){w=$.d0D()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dp(a1)){w=$.dDH()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.cQx()
if(w.b.test(a2))return d.dJ.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aX(a1)
v=!1
if(w.B(a1,new A.bXq())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dDN()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.c.B(A.dK(A.dk(a2).a),new A.bXr())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.e4r(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.c6
s=d.qx
d.qx=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.c6="of that "+s+" "+a2
return e}r=$.dDX().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.qx=v
w=w[1]
w.toString
d.c6=w
return e}if(A.e4w(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.e4A(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.ne
v=$.dDY()
d.ne=v.b.test(a2)
if(p){v=$.dEy()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aV(a1,new A.bXs())
o=B.w(v,v.$ti.i("u.E"))
n=B.aD(o)
m=d.oe
v=$.dDT()
d.oe=v.b.test(a2)
l=d.ll
v=$.dDC().q(a2)
v=v==null?e:v.b[1]
d.ll=v==null?"":v
k=d.lL
d.lL=-1
j=$.dED().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bo(h-C.h.a4(h/w))
d.bd=d.bf=d.bT=""
return new B.I(a1,C.j,B.aK([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dDB().q(a2)
if(g!=null)d.c6="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dFh()
if(!v.b.test(a2)){v=$.dER()
v=v.b.test(a2)}else v=!0
if(v){d.bd=d.bf=d.bT=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dFg()
if(v.b.test(a2))d.c6="add a note"
f=m?$.dDS().q(a2):e
if(f!=null)d.c6="no, on the "+B.e(f.b[1])}v=A.e4v(d,a0,a1,a2,a3)
if(v==null)v=A.e4s(d,a0,a1,a2,a3)
if(v==null)v=A.e4q(d,a0,a1,o,a2,a3)
if(v==null)v=A.e4t(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.e4u(d,a0,a1,n,a2,a3)}else w=v
return w},
e4s(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.kG
d.kG=null
w=d.mx
d.mx=""
v=$.dEO()
if(v.b.test(a1)){d.kG=D.dZ7
d.bd=d.bf=d.bT=""
return new B.I(a0,C.j,B.H(x.a))}v=J.am(a0)
if(v.ga2(a0)&&f==null)return g
u=f!=null
if(u){t=$.dFf()
t=t.b.test(a1)}else t=!1
if(t){d.kG=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d0y()
if(v.b.test(a1)){v=e.aU(C.j,w+" "+a1+" "+s,a2).b
if(J.di(v)){d.bd=d.bf=d.bT=""
u=x.a
t=B.w(a0,u)
C.c.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cRh().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.cYT()
u=!0
if(!v.b.test("and "+r)){v=$.d0z()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.kG=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d0E().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.b.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eU(q)){d.kG=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a2i()
t=d.bT
if(u.b.test(t)){u=$.d0y()
u=!u.b.test(a1)&&e.eU(a1)}else u=!1
if(u){d.kG=new B.d(C.b.F(d.bT,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bd=d.bf=d.bT=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dEf().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.kG=new B.d(v,"")
d.bd=d.bf=d.bT=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.iO.length===v.gt(a0)){u=new A.bX7(a0,d)
o=$.d0z().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.kG=new B.d(v,w)
d.bd=d.bf=d.bT=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cRh().q(a1)
n=t==null?g:t.b[1]
if(d.my&&n!=null&&e.eU(n))d.od=n
t=$.pP()
if(t.b.test(a1))t=d.my||A.e4x(w,a0,a1)
else t=!1
if(t){t=e.aU(C.j,w+" "+a1,a2).b
if(J.di(t)){d.bd=d.bf=d.bT=""
v=x.a
u=B.w(u.$0(),v)
C.c.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d0w().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.b.j(m.toLowerCase(),"categor"))if(e.eU(m)){u=$.awU()
u=!u.b.test(m)&&!v.B(a0,new A.bX8(m))}if(u){d.kG=new B.d("",m)
d.bd=d.bf=d.bT=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aD(v.aV(a0,new A.bX9()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dEq().q(a1)
k=u==null?g:u.b[1]
u=$.dE_().q(a1)
j=u==null?g:u.b[1]
i=e.cT("present")
u=!1
if(k!=null)if(e.eU(k))if(!v.B(a0,new A.bXa(k))){v=$.awU()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dE5()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.kG=f
d.bd=d.bf=d.bT=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d0E().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eU(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.kG=new B.d("",v)
d.bd=d.bf=d.bT=""
return new B.I(a0,C.j,B.H(x.a))}return g},
e4x(d,e,f){var w,v,u,t=C.b.c0(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.y(t).i("n<1>"),r=B.bv(new B.n(t,new A.bXl(),s),s.i("u.E"))
t=r.ph(D.eAG)
if(!t.gaI(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.b.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.dh(e,new A.bXm(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.dk(f).a
w=B.a0(new B.n(t,new A.bXn(),B.y(t).i("n<1>")))
t=B.aD(J.bJ(e,new A.bXo()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
d9H(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.b.c0(B.E(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.au(w,new A.bXi(),B.y(w).i("au<1,i>")).nE(0,new A.bXj())
w=B.w(w,w.$ti.i("u.E"))
return w},
d9G(d,e){var w=A.d9H(e)
return w.length>1&&C.c.aP(w,new A.bXh(d))},
e4q(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.mw
d.mw=""
if(p.length!==0){w=C.b.F(C.b.F(C.b.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.d0x()
if(v.b.test(h)){d.bd=d.bf=d.bT=""
return e.aU(f,"delete "+w,i)}u=C.b.F(h,$.dEd(),"were ")
v=$.dDA()
if(v.b.test(u)){v=$.d0A()
v=!v.b.test(p)}else v=!1
if(v){d.bd=d.bf=d.bT=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aU(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a2G()
if(v.b.test(h)&&A.d9G(g,p))d.c6=p+" "+h}if(g.length>1&&A.d9G(g,h)){d.mw=C.b.W(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dEW()
s=$.cRh().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d0A().q(h)
if(r!=null){d.mw="the "+B.e(r.b[1])
return q}if(!v){v=$.dFa()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.mw=v
return new B.I(f,C.j,B.H(x.a))},
e4v(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dEm().q(g)
if(o!=null){w=o.b[2]
d.lK=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.Z(f);v.k();)w.push(v.gu().aT())
d.tl=w
return p}u=d.lK
if(u.length===0)return p
d.lK=C.p
t=$.dEU().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qP("move 1 to "+B.e(v[1]))!=null&&e.qP("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.lK=B.c([w,r,v,"fixed"],x.s)
return A.cVR(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a2G()
v=!v.b.test(g)&&e.qP("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.w(u,x.N)
w[q]=C.b.W(g)
w[3]="fixed"
d.lK=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.cVR(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qP("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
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
d.lK=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cVR(d,e,f,h)},
cVR(d,e,f,g){var w,v,u,t=d.lK,s=B.c([],x.R)
for(w=d.tl,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aT())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aU(s,C.c.a9(w," "),g).b
if(J.dp(s))return null
d.bd=d.bf=d.bT=""
w=x.a
v=B.w(J.Mn(f,d.tl.length),w)
C.c.C(v,s)
return new B.I(v,s,B.H(w))},
e4t(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.qv
d.qv=null
w=Date.now()
w=new A.bXc(new B.a6(w,0,!1))
if(k!=null&&k.a<J.aE(f)){v=J.cl(f,k.a)
u=$.cYW().q(C.b.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iK(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.qv=k
d.bd=d.bf=d.bT=""
return new B.I(f,C.j,B.aK([v],x.a))}s=$.cQw()
if(s.b.test(g)){v.bo(k.b)
v.z=null
d.bd=d.bf=d.bT=""
return new B.I(f,C.j,B.aK([v],x.a))}}r=$.dEN().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iK(s)}if(t<2||t>60)return null
p=C.b.W(C.b.dg(g,r.b.index,r.gbp(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.Mi(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.am(s)
n=o.a
m=q.gaI(s)?J.a2S(n,q.gG(s)):J.dUl(n,new A.bXb())
if(m<0)return null
v=J.cl(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.qv=new B.d(m,l)}d.bd=d.bf=d.bT=""
w=B.bv(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
e4u(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.bXf(a7,a4,a6),a3=a4.qw
a4.qw=!1
if(a3){w=$.dEc().q(a8)
w=w==null?a1:w.b[1]
v=A.iK(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bT.length===0&&a7.c.length!==0){w=$.dEn().q(a8)
w=w==null?a1:w.b[1]
u=A.iK(w==null?"":w)
if(u>1&&a7===J.hO(a6))return a2.$1(u)
a2=$.dEI()
if(a2.b.test(a8)){a4.qw=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.dN===0){a2=$.dDZ()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dF0().q(a8)
if(t!=null){a4.c6=B.e(t.b[1])+" percent off"
return a1}s=$.dF1().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eU(a2)}}if(a2)s=a1
p=a4.dN
a4.dN=0
a2=$.d0n().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dh(a6,new A.bXd(o))){a4.c6="delete "+o
return a1}n=$.dEh().q(a8)
if(n==null)n=s
m=$.dEJ().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cRi().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.dN=!a2?-1:1
a4.bd=a4.bf=a4.bT=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.dk(w).a
j=B.a0(new B.n(w,new A.bXe(),B.y(w).i("n<1>")))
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
a7.bo(k?i+h:i-h)
w=a4.bd=a4.bf=a4.bT=""
r=J.a2S(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.pe=new B.aQ(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aK([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dEg().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iK(w)
a2=a2[2]
a2.toString
a2=C.b.ac(a2,"y")?12:1
e=u.c
a7.z=new B.f8(u.a,u.b,e,B.ap(B.O(e),B.W(e)+w*a2,B.af(e)-1,0,0,0,0),u.e)
a4.bd=a4.bf=a4.bT=""
return new B.I(a6,C.j,B.aK([a7],x.a))}a2=$.dEw().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.b_(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aD&&d>0&&d<32){w=Date.now()
e=A.cXz(new B.a6(w,0,!1),d)
a7.z=new B.f8(u.a,u.b,e,a2,!0)
a4.bd=a4.bf=a4.bT=""
return new B.I(a6,C.j,B.aK([a7],x.a))}a0=$.dEM().q(a8)
if(a0!=null)a4.c6="until "+B.e(a0.b[1])
return a1},
Ee(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cW2){w=$.dFL()
if(!w.b.test(d)){w=$.axn()
if(!(!w.b.test(d)&&B.b(m,!1,!1).b5(0,d).gt(0)<2)){k=$.d0I()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dFM().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.Ee(C.b.a7(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.E(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.E(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.E(k,w,"5")
s=$.dFQ().q(t)
r=$.dFP().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.da_(q)){k=$.axn()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.Ee(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.da_(q)){k=$.axn()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.Ee(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dFN()
t=C.b.A(t,k,new A.c5x())
p=$.dFJ().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1).b5(0,d).gt(0)===1){l=o.b
return C.b.dg(d,l.index,o.gbp(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.ar(t,$.dFS(),new A.c5y(l),n)+" "
u=new A.c4y(k,k).aIn()
return u==null?n:u+l.a},
e52(d,e){var w,v=$.d0I()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.Ee(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dFG()
if(v.b.test(e)){v=$.dFR()
return v.b.test(d)}v=$.dFK()
w=!1
if(v.b.test(d))if(A.Ee(d)==null)if(A.Ee(e)==null){v=$.dFI()
v=!v.b.test(e)&&A.dK(A.dk(e).a).length===0}else v=w
else v=w
else v=w
return v},
da_(d){var w=$.axn()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.dK(A.dk(d).a).length!==0}else w=!1
return w},
aHA(){var w=x.s,v=x.R
return new A.OB(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.p,B.c([],v),B.c([],v),C.pL,B.c([],w),B.c([],v),B.c([],v),C.j,F.pO,C.j,C.p,C.p)},
dXu(d){return C.c.aP(d,new A.aHC())},
cSX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lO()
if(h.b.test(e))return C.p
w=A.dk(e).a
v=A.dK(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.c.b0(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.bY){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.c.b0(w,q,q+s.b)
h.push(new B.au(q,new A.aHN(),B.y(q).i("au<1,i>")).a9(0," "))}r=B.H(x.T)
for(q=B.bh(h,0,x.N),p=J.Z(q.a),q=q.b,m=new B.bO(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a2(B.aV())
k=d.cT(l.b)
r.D(0,k==null?B.a0(v[l.a].e.a):k)}j=new B.n(v,new A.aHO(),B.y(v).i("n<1>")).gt(0)
i=w.length>C.c.cg(v,0,new A.aHP(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
d4f(d){var w=A.dk(d).a,v=A.Ge(A.dK(w),w)
return $.dXv.j(0,v==null?null:B.a0(v.e.a))},
dXw(d,e,f){var w,v,u,t=null,s=$.dgN().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eU(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qP(v)!=null)return t
w=w[1]
w.toString
u=B.aD(d.aU(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
OC(d,e){var w=d.c
return w.length>1&&C.b.j(e.toLowerCase(),w.toLowerCase())},
B_(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gbZ()
v=e.z
if(w==(v==null?u:v.gbZ())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.O(w)===B.O(v))if(B.W(w)===B.W(v))if(B.af(w)===B.af(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
dXx(d,e){var w,v=B.aD(e)
if(v==null||A.cyL(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d4e(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aX(w),u=v.gI(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.cYX()
q=!q.b.test(p)&&A.dK(A.dk(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dgb().q(g)
u=u==null?null:u.b[1]
o=B.b_(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bh(w,0,x.a),r=J.Z(u.a),u=u.b,q=new B.bO(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a2(B.aV())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.lO()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.b.b5(j,n).gt(0)===1}if(m)t+=3}if(J.dp(e.b)){w=e.c
w=w.ga2(w)&&C.c.B(A.dk(f).a,new A.aHB())}else w=!1
if(w)++t
return A.cyL(g)?t+1:t},
edp(d){var w=A.dk(d)
A.a1X(w,new B.a6(Date.now(),0,!1),!1)
if(!C.c.B(w.a,new A.cyV()))return!0
return A.cyL(d)},
cyL(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.b.W(B.E(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
edk(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
edo(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).q(d)
return w==null?null:w.b[1]},
edl(d){var w=$.cYR()
return w.b.test(d)},
edn(d){var w=$.pP(),v=!0
if(!w.b.test(d)){w=$.cYY().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
edm(d){var w=$.cYO()
if(!w.b.test(d)){w=$.cYP()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bSD:function bSD(){},
bVK:function bVK(d){this.a=d},
bVs:function bVs(d){this.a=d},
bWF:function bWF(){},
bWE:function bWE(d){this.a=d},
bWD:function bWD(){},
bVL:function bVL(){},
bVM:function bVM(){},
bVN:function bVN(){},
bVO:function bVO(){},
bVP:function bVP(){},
bVQ:function bVQ(){},
bVR:function bVR(){},
bW1:function bW1(){},
bWc:function bWc(){},
bWn:function bWn(){},
bWy:function bWy(){},
bWz:function bWz(){},
bWA:function bWA(){},
bWB:function bWB(){},
bWC:function bWC(){},
bVS:function bVS(){},
bVT:function bVT(){},
bVU:function bVU(){},
bVV:function bVV(){},
bVW:function bVW(){},
bVX:function bVX(){},
bVY:function bVY(){},
bVZ:function bVZ(){},
bW_:function bW_(){},
bW0:function bW0(){},
bW2:function bW2(){},
bW3:function bW3(){},
bW4:function bW4(){},
bW5:function bW5(){},
bW6:function bW6(){},
bW7:function bW7(){},
bW8:function bW8(){},
bW9:function bW9(){},
bWa:function bWa(){},
bWb:function bWb(){},
bWd:function bWd(){},
bWe:function bWe(){},
bWf:function bWf(){},
bWg:function bWg(){},
bWh:function bWh(){},
bWi:function bWi(){},
bWj:function bWj(){},
bWk:function bWk(){},
bWl:function bWl(){},
bWm:function bWm(){},
bWo:function bWo(){},
bWp:function bWp(){},
bWq:function bWq(){},
bWr:function bWr(){},
bWs:function bWs(){},
bWt:function bWt(){},
bWu:function bWu(){},
bWv:function bWv(){},
bWw:function bWw(){},
bWx:function bWx(){},
bVJ:function bVJ(){},
bVI:function bVI(d){this.a=d},
bVt:function bVt(){},
bVH:function bVH(d,e){this.a=d
this.b=e},
bVu:function bVu(){},
bVv:function bVv(d){this.a=d},
bVx:function bVx(){},
bVy:function bVy(d){this.a=d},
bVz:function bVz(d){this.a=d},
bVA:function bVA(d){this.a=d},
bVF:function bVF(d){this.a=d},
bVG:function bVG(d){this.a=d},
bVB:function bVB(d){this.a=d},
bVC:function bVC(){},
bVD:function bVD(){},
bVE:function bVE(d){this.a=d},
bVw:function bVw(){},
bXk:function bXk(d){this.a=d},
bXt:function bXt(d){this.a=d},
bXu:function bXu(){},
bXv:function bXv(){},
bWK:function bWK(){},
bX5:function bX5(){},
bWN:function bWN(){},
bWO:function bWO(d){this.a=d},
bWP:function bWP(){},
bWY:function bWY(d){this.a=d},
bWL:function bWL(d){this.a=d},
bWM:function bWM(d,e){this.a=d
this.b=e},
bWZ:function bWZ(d){this.a=d},
bX_:function bX_(){},
bX0:function bX0(d){this.a=d},
bX1:function bX1(){},
bX2:function bX2(){},
bX3:function bX3(d){this.a=d},
bX6:function bX6(){},
bX4:function bX4(d,e){this.a=d
this.b=e},
bWQ:function bWQ(){},
bWR:function bWR(d){this.a=d},
bWS:function bWS(d){this.a=d},
bWT:function bWT(){},
bWU:function bWU(){},
bWV:function bWV(d){this.a=d},
bWW:function bWW(d){this.a=d},
bWX:function bWX(d){this.a=d},
bXy:function bXy(d){this.a=d},
bXz:function bXz(d){this.a=d},
bXw:function bXw(d){this.a=d},
bXx:function bXx(){},
bXp:function bXp(){},
bXq:function bXq(){},
bXr:function bXr(){},
bXs:function bXs(){},
bX7:function bX7(d,e){this.a=d
this.b=e},
bX8:function bX8(d){this.a=d},
bX9:function bX9(){},
bXa:function bXa(d){this.a=d},
bXl:function bXl(){},
bXm:function bXm(d){this.a=d},
bXn:function bXn(){},
bXo:function bXo(){},
bXi:function bXi(){},
bXj:function bXj(){},
bXh:function bXh(d){this.a=d},
bXg:function bXg(d){this.a=d},
bXc:function bXc(d){this.a=d},
bXb:function bXb(){},
bXf:function bXf(d,e,f){this.a=d
this.b=e
this.c=f},
bXd:function bXd(d){this.a=d},
bXe:function bXe(){},
c4y:function c4y(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c5x:function c5x(){},
c5y:function c5y(d){this.a=d},
c4A:function c4A(d){this.a=d},
c4B:function c4B(d){this.a=d},
c4C:function c4C(d){this.a=d},
c4N:function c4N(d){this.a=d},
c4Y:function c4Y(d){this.a=d},
c58:function c58(d){this.a=d},
c5j:function c5j(d){this.a=d},
c5s:function c5s(d){this.a=d},
c5t:function c5t(d){this.a=d},
c5u:function c5u(d){this.a=d},
c5v:function c5v(d){this.a=d},
c4D:function c4D(){},
c4E:function c4E(d){this.a=d},
c4F:function c4F(d){this.a=d},
c4G:function c4G(d){this.a=d},
c4H:function c4H(d){this.a=d},
c4I:function c4I(d){this.a=d},
c4J:function c4J(d){this.a=d},
c4K:function c4K(d){this.a=d},
c4L:function c4L(d){this.a=d},
c4M:function c4M(d){this.a=d},
c4O:function c4O(d){this.a=d},
c4P:function c4P(d){this.a=d},
c4Q:function c4Q(d){this.a=d},
c4R:function c4R(d){this.a=d},
c4S:function c4S(d){this.a=d},
c4T:function c4T(d,e){this.a=d
this.b=e},
c4U:function c4U(){},
c4V:function c4V(d){this.a=d},
c4W:function c4W(d){this.a=d},
c4X:function c4X(d){this.a=d},
c4Z:function c4Z(d){this.a=d},
c5_:function c5_(){},
c50:function c50(){},
c51:function c51(){},
c52:function c52(d){this.a=d},
c53:function c53(){},
c54:function c54(d){this.a=d},
c55:function c55(d){this.a=d},
c56:function c56(d){this.a=d},
c57:function c57(d){this.a=d},
c59:function c59(d){this.a=d},
c5a:function c5a(d){this.a=d},
c5b:function c5b(d){this.a=d},
c5c:function c5c(d){this.a=d},
c5d:function c5d(d){this.a=d},
c5e:function c5e(d){this.a=d},
c4z:function c4z(){},
c5f:function c5f(d){this.a=d},
c5g:function c5g(d){this.a=d},
c5h:function c5h(d){this.a=d},
c5i:function c5i(d){this.a=d},
c5k:function c5k(d){this.a=d},
c5l:function c5l(d){this.a=d},
c5m:function c5m(d){this.a=d},
c5n:function c5n(d){this.a=d},
c5o:function c5o(d){this.a=d},
c5p:function c5p(d){this.a=d},
c5q:function c5q(){},
c5r:function c5r(){},
c5w:function c5w(d){this.a=d},
OB:function OB(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.bT=""
_.fY=null
_.f6=!1
_.dJ=d
_.ez=""
_.fX=!1
_.h8=null
_.i_=0
_.d5=_.hO=!1
_.bf=""
_.cZ=e
_.dh=f
_.bd=""
_.dZ=g
_.e4=_.fL=_.e_=""
_.i9=h
_.jD=null
_.jN=""
_.jE=i
_.iN=_.pe=_.qu=null
_.ia=j
_.mv=!1
_.kG=null
_.mw=""
_.lK=k
_.tl=l
_.qv=null
_.qw=!1
_.mx=""
_.iO=m
_.my=!1
_.od=""
_.ne=!1
_.dN=0
_.oe=!1
_.ll=""
_.lL=-1
_.lm=n
_.qx=""
_.vu=-1
_.vv=null
_.tm=!1
_.qy=0
_.tn=""
_.mz=-1
_.kH=!1
_.e0=_.bM=_.ef=""
_.j0=!1
_.c6=""
_.ib=!1
_.j1=null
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
_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=_.id=!1
_.p3=null
_.p4=!1
_.R8=0
_.x1=_.to=_.ry=_.rx=_.RG=!1
_.x2=""
_.xr=0
_.y1=!1
_.y2=""
_.au=!1
_.H=_.aM=""
_.aa=0
_.ad=""
_.ar=!1
_.ai=0
_.al=_.ah=_.aL=null
_.aY=!1
_.ba=null
_.cG=_.bj=_.az=""
_.d0=!1
_.cE=_.aB=_.cD=_.d1=""
_.cj=!1
_.du=_.es=_.dK=_.b3=_.d9=_.dB=""
_.ej=!1
_.dI=_.M=""
_.X=_.a8=_.N=!1
_.bU=_.bi=_.bB=""
_.dv=null
_.fu=""
_.e5=!1
_.f5=_.h9=""
_.eg=null
_.eB=""
_.io=!1
_.fb=""
_.em=null
_.kI=""
_.eJ=u
_.eY=v
_.fc=""},
aHC:function aHC(){},
aHN:function aHN(){},
aHO:function aHO(){},
aHP:function aHP(){},
aIz:function aIz(){},
aIA:function aIA(){},
aIB:function aIB(d){this.a=d},
aIb:function aIb(){},
aIc:function aIc(d){this.a=d},
aIe:function aIe(d){this.a=d},
aIf:function aIf(d){this.a=d},
aId:function aId(d){this.a=d},
aIg:function aIg(d){this.a=d},
aHQ:function aHQ(d){this.a=d},
aHR:function aHR(d){this.a=d},
aHS:function aHS(){},
aHT:function aHT(){},
aHU:function aHU(){},
aIi:function aIi(d,e){this.a=d
this.b=e},
aIv:function aIv(d,e){this.a=d
this.b=e},
aIj:function aIj(){},
aIk:function aIk(){},
aIw:function aIw(){},
aIx:function aIx(){},
aIy:function aIy(){},
aIn:function aIn(d){this.a=d},
aIo:function aIo(d){this.a=d},
aIp:function aIp(){},
aIq:function aIq(d){this.a=d},
aIr:function aIr(){},
aIh:function aIh(d){this.a=d},
aIs:function aIs(){},
aIt:function aIt(){},
aIu:function aIu(d){this.a=d},
aIl:function aIl(d){this.a=d},
aIm:function aIm(d){this.a=d},
aHD:function aHD(d){this.a=d},
aHE:function aHE(d){this.a=d},
aHF:function aHF(d){this.a=d},
aHG:function aHG(){},
aHH:function aHH(){},
aHI:function aHI(){},
aHJ:function aHJ(){},
aHK:function aHK(){},
aHL:function aHL(d){this.a=d},
aHM:function aHM(d){this.a=d},
aHB:function aHB(){},
aHW:function aHW(){},
aHX:function aHX(){},
aHY:function aHY(){},
aI3:function aI3(){},
aI4:function aI4(){},
aI5:function aI5(){},
aI6:function aI6(){},
aI7:function aI7(){},
aHV:function aHV(d){this.a=d},
aI8:function aI8(){},
aI9:function aI9(){},
aIa:function aIa(d){this.a=d},
aHZ:function aHZ(){},
aI_:function aI_(){},
aI0:function aI0(){},
aI1:function aI1(){},
aI2:function aI2(){},
cyV:function cyV(){},
oK(d,e){return new A.bx(D.al,d,e,0,null,!1,!1,0,null,!1,null,!1)},
eaU(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cuX(j,d)
j.b=!1
v=new A.cuW(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.aA([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fA.ab(u)||D.zp.ab(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.aA([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fA.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fA.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.aA([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fA.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fA.h(0,d[j.a+1])
u.toString
return new B.aA([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fA.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fA.h(0,d[p]))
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
dk(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.ddx(B.E(a3,a2,"'"))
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
$.dTq().aO(0,new A.cyZ(a1))
t=B.c([],x.U)
for(a2=$.dOx().b5(0,a1.a),a2=new B.dI(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.b.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oK("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oK(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.E(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.E(p,q,".")}i=B.cF(j)
if(m==="k")t.push(new A.bx(D.a_,o,"",C.h.a4(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bx(D.a_,o,"",C.h.a4(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.es(j,".",0)||k)t.push(new A.bx(D.a_,o,"",C.h.a4(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oK(o,"long_number"))
else{h=B.as(j,a0)
t.push(new A.bx(D.a_,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bx(D.bY,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.c.aP(f,new A.cz_()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.oK(d,d))}else t.push(A.oK(o,g))}return new A.q4(A.ebM(A.ebS(t)))},
ebS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.al){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aD(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cwa(u).$1(t))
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
q.push(d[p].c);++p}o=A.eaU(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a2K()
if(!t.b.test(j)){t=$.cRn()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.c.a9(t," ")
e.push(l==null?new A.bx(D.a_,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bx(D.a_,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
ebM(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.cvW(a2),a1=new A.cw4(a2)
for(w=B.y(a2),v=w.c,w=w.i("ch<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.al
q=!1
if(r){p=$.a2K()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aD(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bx(D.a_,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a2K()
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
continue}else{s=$.a2K()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cRY(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.es(t.b,"\xa3",0)){s=u+3
r=new B.ch(a2,s,e,w)
r.e7(a2,s,e,v)
r=r.B(0,new A.cvV())
s=r}if(s){u=n
continue}t=new A.bx(D.a_,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cRn()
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
q=$.cRn()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.e9r(a2,u)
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
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a2K()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.eb7(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.al){p=$.j1().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bx(D.a_,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
eb7(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bY))break
if(d[v].a===D.a_)return!0;++v}return!1},
e9r(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bY)return!1
if(u===D.al){v=$.j1().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
t3:function t3(d,e){this.a=d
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
q4:function q4(d){this.a=d},
aF7:function aF7(){},
aF5:function aF5(d){this.a=d},
aF6:function aF6(){},
cuX:function cuX(d,e){this.a=d
this.b=e},
cuW:function cuW(d,e,f){this.a=d
this.b=e
this.c=f},
cyZ:function cyZ(d){this.a=d},
cz_:function cz_(){},
cwa:function cwa(d){this.a=d},
cvW:function cvW(d){this.a=d},
cw4:function cw4(d){this.a=d},
cvV:function cvV(){},
oL:function oL(d,e,f){this.a=d
this.b=e
this.c=f},
cyX:function cyX(){},
cyY:function cyY(d){this.a=d},
cyW:function cyW(d){this.a=d},
cyP:function cyP(){},
egN(d){return $.ddw=d},
edq(d){return d instanceof A.OB&&d.bT.length!==0}},D,E,F,G,I,H,K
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
A.q6.prototype={}
A.DR.prototype={}
A.aGb.prototype={
gDE(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.E(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.b.c0(C.b.W(B.E(r,q," ")),B.b("\\s+",!0,!1))
w.p(0,s.a,new B.au(r,A.ddy(),B.y(r).i("au<1,i>")).a9(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
gux(){var w=this.a
return new B.n(w,new A.aGc(),B.y(w).i("n<1>"))},
nm(d){var w,v,u,t,s,r,q,p=this,o=A.xp(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gDE().h(0,t.a)===o)return t}if(n>=4)for(n=p.gux(),w=J.Z(n.a),n=new B.ck(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gDE().h(0,s.a).split(" "),v)
if(r.length>1&&C.c.j(r,o)&&!$.j1().j(0,o))return s}for(n=$.Ab(),n=new B.cU(n,B.G(n).i("cU<1,2>")).gI(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aGo(o))){t=p.vJ(q.a)
if(t!=null)return t}}return null},
vJ(d){var w,v,u,t,s,r=this,q=$.Ab().h(0,d)
q.toString
for(w=r.gux(),v=J.Z(w.a),w=new B.ck(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gDE().h(0,t.a)
s.toString
if(u.B(0,new A.aGp(s)))return t}for(w=r.gux(),v=J.Z(w.a),w=new B.ck(v,w.b);w.k();){t=v.gu()
if(u.B(0,new A.aGq(" "+B.e(r.gDE().h(0,t.a))+" ")))return t}for(w=r.gux(),v=J.Z(w.a),w=new B.ck(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
GS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.cSR(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.r,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.E(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.b.W(B.E(l,k," "))
l=B.es(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a0H(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.gux(),a5=B.a0(new B.n(a4,new A.aGf(a1,a6),a4.$ti.i("n<u.E>")))
if(a5!=null)return new B.d(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.vJ(s)
t=r!=null
if(t&&s==="pets"){q=$.cRq().h(0,s)
q.toString
p=new A.aGg(a6)
o=new B.n(q,p,B.y(q).i("n<1>"))
for(q=C.c.gI(q),p=new B.ck(q,p);p.k();){n=q.gu()
for(m=a1.gux(),l=J.Z(m.a),m=new B.ck(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.E(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1)
j=C.b.W(B.E(j,i," "))
if(n.b.test(j))return new B.d(k,a2)}}q=$.cRq().h(0,s)
q.toString
if(C.c.B(q,new A.aGh(r))&&!o.ga2(0)){h=o.gI(0)
if(!h.k())B.a2(B.aV())
return new B.d(r,h.gu().a)}}if(t)return new B.d(r,s==="fuel"&&C.c.gE(a4)!=="fuel"?"Car":a2)
g=$.cRq().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.gux(),p=J.Z(q.a),q=new B.ck(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.E(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1)
k=C.b.W(B.E(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.d(l,a2)
if(f==null)f=new B.d(l,d)}}if(f!=null){a0=B.a0(new B.n(g,new A.aGi(a6),B.y(g).i("n<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.d(a4,w==null?$.Ab().h(0,s).a:w)}}if(t===0||!F.a1C.j(0,C.c.gE(a4)))for(a4=a1.gux(),w=J.Z(a4.a),a4=new B.ck(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
q=v.b
q=B.E(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1)
q=C.b.W(B.E(q,p," "))
if(t.b.test(q))return new B.d(v,a2)}return F.qV}}
A.aGr.prototype={
H1(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.Z(e),t=B.y(w),s=t.i("n<1>"),t=t.i("eh<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.c.B(d,new A.aGw(r)))continue
if(this.aCK(Math.abs(r.a)))continue
q=o.a===1?o.gV(0):B.a0(new B.eh(new B.n(w,new A.aGx(r),s),new A.aGy(),t))
if(q!=null){p=E.EL(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aCK(d){var w=!1
if(C.e.S(d,100)===0)if(!C.c.B(this.b,new A.aGt(d))){w=B.b("(?<!\\d)"+C.e.a6(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.aqx.prototype={
gqY(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.ap(B.O(w),B.W(w),B.af(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gjz(){var w=B.w(this.b,x.a)
C.c.C(w,this.f)
return w},
aZ7(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c3_(j),h=new A.c2Y(j),g=new A.c30(),f=new A.c2T(j,new A.c2U(j)),e=j.c,d=$.dFB().q(e)
if(d==null)d=$.dFy().q(e)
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
C.c.C(s,t)
e=B.w(w,e)
C.c.C(e,t)
return new B.I(s,e,v.c)}d=$.dFm().q(e)
r=B.aD(J.bJ(j.b,new A.c2R()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjz(),w,B.H(x.a))}q=new A.c2W()
d=$.dFu().q(e)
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
return i.$1(C.b.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dFw().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dFp().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dFr().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zB(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iV()
e=B.w(v.b,x.a)
C.c.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dFv().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dFo().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gj4().vJ("gifts")
e=v.b
w=J.am(e)
if(w.gt(e)>1&&l!=null)for(e=w.gI(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).q(e)
if(d!=null){e=new A.c2X(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.am(k)
if(e.gt(k)>1&&J.aE(m)>=e.gt(k)&&B.bh(k,0,x.N).aP(0,new A.c2S(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b6G(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aZ7()
if(m!=null)return m
w=n.c
v=$.dFz().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zB(w,n.b,t,s).iV()
q=A.zB(w,r.a,"make it "+B.e(u[2]),s).iV()
s=r.b
u=x.a
w=B.w(s,u)
C.c.C(w,q.b)
u=B.bv(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.dq(J.dUv(s)))}p=$.dFs().q(w)
if(p==null)return null
w=new A.c3M(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zB(n.a,n.b,B.e(u[1])+C.h.aq(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iV()},
b5J(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.w(s.gjz(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.y(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aD(new B.n(m,new A.c3B(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.c.U(m,w)){w.e=!1
s.r.D(0,w)}return}},
b6y(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dFA().q(n)
if(m==null)return null
w=m.b
v=C.b.P(n,0,w.index)
w=w[1]
w.toString
w=A.dk(w).a
u=B.a0(new B.n(w,new A.c3C(),B.y(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fg(u,D.co)
s=new A.c3G()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.Z(r);q.k();)w.push(q.gu().aT())
q=o.d
p=A.zB(n,w,v,q).iV()
w=p.b
if(J.aE(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zB(n,r,v,q).iV()},
aPi(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dFx().q(j)
if(i==null||!C.b.j(C.b.P(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.b.A(C.b.A(C.b.F(C.b.a7(j,i.gbp()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c1G()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c1H())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).q(w)
j=B.c([C.b.P(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbp()
j.push(C.b.a7(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.aqx(o,s,j[m],n,B.c([],u),B.H(t)).iV()
s=l.a
C.c.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.dq(B.ec(r,t)))},
iV(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b6G(),j=k==null?l.b6y():k
if(j==null)j=l.aPi()
if(j!=null)return j
k=l.c
w=C.b.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).q(w)
if(v!=null)if(!J.dh(l.b,new A.c3P())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.b.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.lh(B.E(t,s,""))
w=C.b.P(w,0,u.index)}r=A.dk(C.b.A(C.b.F(B.ar(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c3Q(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c3R()))
if(A.e3J(l,r))return new B.I(l.gjz(),l.f,l.r)
A.e3M(l,r)
l.aRD(r)
if(!l.aD5(r))l.a8j(r.a)
if(l.w!=null){u=l.f
q=B.aD(u)
if(q==null)q=B.aD(J.bJ(l.b,new A.c3S()))
if(q!=null){if(!C.c.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aX(u),s=t.gI(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.c.B(p,new A.c3T(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.k1=k
q.OY()}if(n!==0){l.b5J()
for(k=t.gI(u);k.k();)k.gu().dy=!1}return new B.I(l.gjz(),p,o)},
aD5(d){var w,v,u,t,s,r,q,p,o,n,m=J.bJ(this.b,new A.c0x()),l=B.w(m,m.$ti.i("u.E"))
m=d.a
w=B.y(m).i("n<1>")
v=B.w(new B.n(m,new A.c0y(),w),w.i("u.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gbZ()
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
if(n.length!==0)r.push(A.oK(n,n))}s=Math.abs(this.fg(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aRD(d){var w,v,u,t,s,r,q,p=this
d.bS(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c1Q())
d.bS(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c1R())
d.bS(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c1S())
d.bS(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c1U(d))
A.a1X(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a_){s=u[w+1]
if(s.a===D.al){t=$.j1().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.y(u)
r=s.c
s=s.i("ch<1>")
q=new B.ch(u,0,t,s)
q.e7(u,0,t,r)
q=B.w(q,v)
q.push(D.FH)
s=new B.ch(u,t,null,s)
s.e7(u,t,null,r)
C.c.C(q,s)
d.a=q}}d.bS(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c1V())
if(A.dK(d.a).length===0)d.bS(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c1W())
d.bS(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c1X(d))
p.aY_(d)
p.aSJ(d)
p.a.H2(d)
p.aT2(d)
p.aJB(d)},
aT2(d){var w,v,u,t=B.H(x.N)
for(w=J.Z(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.Lx(v))}for(w=A.uJ(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bS(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c2n(this,t,d))},
aY_(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bS(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c2M(this))
d.bS(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c2N())
d.bS(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c2O(this))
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
continue}p=$.j1().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a_||v.j(0,m))&&w[m].a!==D.bY
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a_||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.c.B(C.c.b0(w,r,Math.min(m,u+4)),new A.c2P())||C.c.B(A.dK(C.c.b0(w,r,m)),new A.c2Q())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.al){s=$.j1()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.e4W(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aSJ(d){var w,v,u=B.aD(J.bJ(this.b,new A.c28()))
if(u!=null&&u.at&&u.y!=null)d.bS(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c29())
if(!C.b.j(d.gbZ(),"categor"))return
d.bS(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c2a())
w=new A.c2h()
v=new A.c26(d,new A.c24(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bS(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c2b(w))
d.bS(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c2c())
d.bS(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c2d())},
aJB(d){d.bS(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c1y())
d.bS(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c1z())
d.bS(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c1A())
d.bS(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c1B())},
a8j(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aK([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aX(w),u=v.gI(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.Lx(t))}for(u=a9.$ti,t=u.i("i8<1>"),u=u.c,s=B.y(b0),r=s.c,s=s.i("ch<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.ft)a8.D(0,q)
if(o===D.bY&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.c.b0(b0,a8.ew(0,I.jK),q)
k=A.uJ(l)
if(!(C.c.B(k,new A.c0P(a9))&&C.c.aP(l,new A.c0Q())&&C.c.aP(k,new A.c0R(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.al)if(o===D.a_){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.ch(b0,q,a7,s)
n.e7(b0,q,a7,r)
n=n.fH(0,9)
j=new B.au(n,new A.c11(),n.$ti.i("au<aN.E,i>")).a9(0," ")+" "
n=$.dFt()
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
if(i)a8.D(0,q)}}}if(o===D.al){o=$.j1().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.w(a8,a8.$ti.c)
C.c.h1(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.c.b0(b0,n,d<o?f[d]:b0.length)
o=B.a0(a0)
a1=(o==null?a7:o.a)===D.ft?C.c.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.ft)o.push(p)}a3=a6.aWB(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.c.aP(a3,new A.c12())&&!C.c.B(o,new A.c13())){a4=a6.aai(e)
if(a4.length===0)a5=a7
else{n=B.w(w,s)
C.c.C(n,t)
n=B.w(n,s)
C.c.C(n,a4)
a5=new A.zf(a6,n,o,a1,!0).iV()}if(a5!=null){o=B.w(a4,s)
C.c.C(o,a5.b)
C.c.C(t,o)
e=B.c([],a9)
continue}}if(A.dK(a3).length===0){n=B.w(w,s)
C.c.C(n,t)
if(n.length===0)a5=a7
else{n=B.w(w,s)
C.c.C(n,t)
a5=new A.zf(a6,n,o,a1,a6.y).iV()}if(a5!=null){C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gbb(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uJ(o).length!==0||C.c.B(o,new A.c14())){n=B.y(a3).i("n<1>")
m=B.w(C.c.b0(e,0,e.length-a3.length),u)
C.c.C(m,B.IJ(new B.n(a3,new A.c15(),n),1,n.i("u.E")))
C.c.C(m,new B.n(a3,new A.c16(o),n))
C.c.C(m,o)
e=m}else{n=B.w(e,u)
C.c.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.aai(e)
n=B.w(w,s)
C.c.C(n,t)
n=B.w(n,s)
C.c.C(n,a4)
if(n.length!==0){a5=new A.zf(a6,n,o,a1,a6.y).iV()
if(a5!=null){C.c.C(t,a4)
C.c.C(t,a5.b)
o=a5.a
r.C(0,new B.n(o,v.gbb(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.w(e,u)
if(a1.length!==0)n.push(D.FH)
C.c.C(n,o)
e=n}C.c.C(t,a6.aaj(e,!0))
C.c.cU(t,new A.c17())},
aWB(d){var w,v,u,t=C.c.hR(d,new A.c2y())
if(t<0){w=A.uJ(d)
return!new B.n(w,new A.c2z(),B.y(w).i("n<1>")).gI(0).k()&&!C.c.B(d,new A.c2A())?D.co:d}v=C.c.jQ(d,new A.c2B(),t)
if(v<0)return D.co
u=C.c.dF(d,v)
return A.uJ(u).length===0?D.co:u},
aaj(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.dZ&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.y(d).i("n<1>")
r=B.w(new B.n(d,new A.c0B(w),v),v.i("u.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a_)v.push(q)
if(v.length===0)for(v=C.c.gI(r),p=new B.ck(v,new A.c0C()),o=g.b,n=J.am(o);p.k();){m=v.gu()
if(n.ga2(o)||e)w.push(m)}else{l=g.b01(r,v)
g.x=null
p=B.y(r).i("vY<1>")
k=B.a0(new B.n(new B.vY(r,new A.c0D(),p),new A.c0F(),p.i("n<u.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aIG(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.q4(C.c.dF(r,C.c.gG(v))).gbZ()
v=p.b.test(v)}else v=!1
if(v)s.push(C.c.gG(s).aT())
g.b0U(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.c.B(o.gj4().a,new A.c0G(h)))continue
s.push(E.bao(A.cVZ(h),p))}return s},
aai(d){return this.aaj(d,!1)},
b0U(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.q4(d).gbZ()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.y(d).i("n<1>")
u=B.aD(new B.n(d,new A.c3d(),v))
t=B.aD(new B.n(d,new A.c3e(),v))
s=t==null?null:t.z
v=B.aD(new B.n(d,new A.c3f(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.ZI(r,0)}if(q){l=u.w
m.d=l===0?o:B.ap(B.O(o),B.W(o),B.af(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b01(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c34()
v=new A.c31(new A.c32(A.dK(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.c.b0(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.c.b0(a1,0,a2[0]),C.c.b0(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.c.dF(i,f),C.c.b0(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.w(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.c.dF(C.c.gG(s),f),C.c.dF(a1,C.c.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.c.b0(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
TX(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.Ge(A.dK(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c0N(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fg(d,e){return this.TX(d,e,null)},
aIG(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.q4(a9).gbZ(),a7=B.b(" ?[.,]",!0,!1),a8=B.E(a6,a7,"")
a7=B.y(a9)
w=a7.i("n<1>")
v=B.w(new B.n(a9,new A.c1g(),w),w.i("u.E"))
u=B.a0(new B.n(a9,new A.c1h(),w))
a7=a7.i("eh<1,f8>")
t=new B.eh(new B.n(a9,new A.c1i(),w),new A.c1n(),a7)
s=B.a0(new B.n(t,new A.c1o(),a7.i("n<u.E>")))
if(s==null)s=B.a0(t)
r=B.a0(new B.n(a9,new A.c1p(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.ZI(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.b.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.aIm(a9,b0,a8)
if(m!=null){a7=new E.aM(a4.TX(b0,D.co,300),a5,"",q,a4.UU(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.p7(v)
k=l.a
j=l.b
i=l.c
h=A.dK(v)
g=A.Ge(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aQ0(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a0(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bs){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.TX(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gj4().vJ("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).q(a8)
if(d!=null){o=o.a
a0=B.a0(new B.n(o,new A.c1q(d),B.y(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aM(o,a1,j,q,a4.UU(a9),a5,a5,a5,!1,!1,a4.aWz(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.c.B(a9,new A.c1r()))a2.z=null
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
a2.c=b1.c}if(r!=null)a4.YZ(a2,r)
if(C.b.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
ZI(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.ap(B.O(w),B.W(w),B.af(w)-e,12,0,0,0)}return w},
UU(d){var w=B.y(d)
w=new B.eh(new B.n(d,new A.c3j(),w.i("n<1>")),new A.c3k(),w.i("eh<1,i>")).a9(0," ")
return B.E(w,"_"," ")},
YZ(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gj4().nm(w)
if(v!=null)d.fB(v.a)
else{d.b=null
d.y=A.cVZ(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aQ0(d,e){var w,v,u,t=$.dTr()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a0(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dTo()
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
w=A.LO(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dp(this.b)&&this.f.length===0},
aWz(d,e,f){var w=B.aD(new B.n(d,new A.c2w(),B.y(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
aIm(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga1M().a
v=a3.gb8x()
r=v==null?d:v.a
v=new A.c3x(a6,w,new A.c3w(a6))
t=new A.c3z(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.y(a4).i("n<1>")
v=B.w(new B.n(a4,new A.c3l(),v),v.i("u.E"))
o=A.Ge(A.dK(v),a4)
n=!1
if(o!=null)if(!D.eB2.j(0,B.a0(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dFq()
l=!0
if(!v.b.test(a6)){v=$.d0H()
if(!v.b.test(a6)){v=$.d0G()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.c.iP(w,new A.c3m(q)).a)
if(a2.a!=null)return new B.d(C.c.iP(w,new A.c3n(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dFC()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a0(new B.n(w,new A.c3o(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.d0G().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a0(new B.n(w,new A.c3p(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.d0H()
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
return d}w=$.dFn()
if(w.b.test(a6)&&A.uJ(a4).length<3){i=a3.gSg()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.kv.prototype={}
A.zf.prototype={
gvM(){var w,v,u=this,t=u.f
if(t===$){w=J.bJ(u.b,new A.bDX())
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
C.c.cw(t,new A.bDk())
A:{if("first"===u){t=C.c.gE(e)
break A}if("second"===u){t=B.v6(e,1)
break A}if("third"===u){t=B.v6(e,2)
break A}if("fourth"===u){t=B.v6(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.c.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.c.gG(t)
break A}t=C.c.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.b.bL(r," two")){s=s
s.toString
s=C.b.bL(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.y(e).c
q=u==="first"?B.bd(e,0,B.d6(2,"count",x.S),t).dw(0):B.bd(e,e.length-2,f,t).dw(0)}return new B.d(q,C.b.W(C.b.dg(d,v.index,w.gbp()," ref")))}}v=$.axm()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aD(new B.n(e,new A.bDl(B.as(t,f)),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.W(C.b.dg(d,v.index,p.gbp()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aD(new B.n(e,new A.bDm(),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.y(e).i("cV<1>"),e=new B.cV(e,v),e=new B.b2(e,e.gt(0),v.i("b2<aN.E>")),t=this.a.a.a,s=B.y(t).i("n<1>"),v=v.i("aN.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.Lx(r)
k=B.w(l,B.G(l).c)
C.c.cw(k,new A.bDn())
j=B.a0(new B.n(t,new A.bDo(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f2(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aQ(C.b.bz(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.b.bhl(" ref ",3)
o=B.fz(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.c.cw(n,new A.bDp())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.b.W(B.E(m,v," ")))},
oT(d){var w,v,u,t
for(w=J.aX(d),v=w.gI(d);v.k();){u=v.gu()
t=u.aT()
t.db=null
u.db=t}for(v=J.Z(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.q4(u).gbZ():null}},
iV(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.c.B(b8,new A.bDB()))return b6
w=new A.q4(b8).gbZ()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.E(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.b.F(C.b.F(C.b.W(B.E(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvM()
v=B.y(w).i("n<1>")
t=B.aD(new B.n(w,new A.bDC(),v))
if(t==null)t=B.aD(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bJ(b5.b,new A.bDD())
r=B.w(b8,b8.$ti.i("u.E"))
b8=r.length
if(b8===0)return C.b.ac(u,"undo")&&t!=null?b5.uy(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.aak(p,w)}return new A.kv(B.ec(r,B.y(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.j1().j(0,n)){s=$.axm()
s=!s.b.test(u)&&b5.DF(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.oT(B.c([t],x.R))
w=B.y(b8).i("n<1>")
k=B.w(new B.n(b8,new A.bDO(),w),w.i("u.E"))
b8=B.bd(k,k.length-l,b6,B.y(k).c)
j=new A.bx(D.dZ,new B.au(b8,new A.bDP(),b8.$ti.i("au<aN.E,i>")).a9(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cVZ(j)
t.Q=!1}else b5.a.YZ(t,j)
return new A.kv(B.aK([t],x.a),C.j)}}i=b5.YB(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.oT(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kv(B.aK([t],x.a),C.j)}s=$.dzk()
g=s.q(u)
f=b5.rH(u)
e=B.aD(new B.n(w,new A.bDQ(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.c.B(b8,new A.bDR())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.b.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.y(m).i("n<1>")
a0=B.w(new B.n(m,new A.bDS(e),d),d.i("u.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.oT(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kv(B.ec(a0,B.y(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).q(u)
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
a0=B.w(new B.n(w,new A.bDT(a7),v),v.i("u.E"))
w=$.axm()
if(w.b.test(u))return b5.uy(a0)
return b5.a7V(a0,C.b.W(C.b.F(C.b.P(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.w(new B.n(w,new A.bDU(f),v),v.i("u.E"))
return b5.uy(b8)}v=$.axm()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uy(w)
if(d)return b5.uy(f.a)
return b5.DF(C.b.F(u,v,b7)).length===0?b5.uy(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.uy(w)
if(g!=null&&m)return b5.a7V(w,C.b.W(C.b.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aX(w)
b0=B.aD(v.aV(w,new A.bDV()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.aak(b0,b8)
b8=B.aK([b0],x.a)
b8.C(0,b5.uy(a0).a)
return new A.kv(b8,C.j)}b1=C.b.ac(a9,"ref")||C.b.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bDE(),B.y(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.E(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.b.W(B.E(b8,s,b7))
b4=b5.aEg(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.DF(B.E(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gI(w);b8.k();)b8.gu().dy=!1
C.c.gG(a0).dy=!0
return new A.kv(B.H(x.a),C.j)}return b6}return b5.aEf(B.c([t],x.R),u,!1)},
aak(d,e){d.a=e.a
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
uy(d){var w,v,u
this.oT(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kv(B.ec(d,B.y(d).c),C.j)},
DF(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oK(t,t))}r=A.uJ(r)
w=B.y(r).i("n<1>")
r=B.w(new B.n(r,new A.bDj(),w),w.i("u.E"))
return r},
TZ(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.y(t).i("n<1>")
r=s.i("u.E")
q=B.w(new B.n(t,new A.bCY(),s),r)
p=B.aD(new B.n(t,new A.bCZ(),s))
o=B.w(new B.n(t,new A.bD_(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a0(o)
n=r==null?e1:r.z}m=C.c.gG(e3).z!=null&&!C.c.B(t,new A.bD9())?A.edr(e4,e0.a.gqY()):e1
l=B.aD(new B.n(t,new A.bDa(),s))
k=B.a0(new B.n(t,new A.bDb(),s))
s=m==null
r=s?e4:C.b.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1),e2)
r=B.E(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1)
i=B.E(r,j,e2)
h=C.c.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1).q(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.c.B(e3,new A.bDc())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dFj.h(0,f)
if(r==null)r=B.b_(f==null?"":f,e1)
if(r==null){r=B.a0(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.oT(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a4(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kv(B.ec(e3,B.y(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.DF(i).length===0){a1=C.c.gG(e3).aT()
a1.db=null
if(p!=null)a1.oH(p.w,e0.a.d)
return new A.kv(B.H(x.a),B.c([a1],x.R))}a2=e0.DF(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.c.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.c.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.oT(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fg(q[a6],e0.me(t)))
t.a=t.a<0?-s:s}return new A.kv(B.ec(e3,B.y(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fg(e,e0.me(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.kv(B.H(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.c.gV(a2).c.length>3)if(e4===C.c.gV(a2).c)if(q.length===0)if(A.dK(a2).length===0)if(e0.a.a.gj4().nm(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.oT(B.c([h],x.R))
h.c=A.lh(C.c.gV(a2).b)
h.as=h.y=h.b=null
return new A.kv(B.aK([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.al)b1.push(b5)}b6=A.dK(b1)
b1=e0.a.a
b4=b1.gj4()
b7=B.y(a2).i("au<1,i>")
b8=b4.nm(new B.au(a2,new A.bDd(),b7).a9(0,e2))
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
if(b5.a===D.al){b0=$.cRf()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.p7(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.c.B(b6,new A.bDe()))b2=b8
else if(b6.length!==0||b4.GS(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.oT(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.au(a2,new A.bDf(),b7).a9(0,e2)
return new A.kv(B.ec(e3,B.y(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.zR(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.oT(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f8(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.Qd(B.ap(2024,1,c7,0,0,0,0),d2.gqY())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.f2(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.ap(B.O(d3),B.W(d3),B.af(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.Qd(d7,d2.gqY())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.ZI(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.YZ(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dK(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kv(B.ec(e3,B.y(e3).c),C.j)},
a7V(d,e,f,g){return this.TZ(d,e,f,g,!1)},
aEg(d,e,f,g){return this.TZ(d,e,f,!1,g)},
aEf(d,e,f){return this.TZ(d,e,f,!1,!1)},
me(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bs)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oK(u,u))}return t},
YB(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.y(w).i("n<1>")
u=B.a0(new B.n(w,new A.bDx(),v))
if(u==null||new B.n(w,new A.bDy(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.al)v.push(r)}w=this.a
q=w.fg(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.go=q
return new A.kv(B.aK([e],x.a),C.j)}p=w.a.p7(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.oT(B.c([e],m))
e.bo(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aM(l,t,n,e.d,w.UU(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kv(B.aK([e],x.a),B.c([k],m))}}
A.Gk.prototype={
gj4(){var w=this.ch
return w===$?this.ch=new A.aGb(this.a):w},
aU(d,e,f){return A.zB(this,d,e,f==null?new B.a6(Date.now(),0,!1):f).iV()},
Fr(d,e){return this.aU(d,e,null)},
BK(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aT())
w=this.Fr(w,e).c
return w.gaI(w)},
eU(d){var w=A.dk(d).a
if(C.c.B(w,new A.aHq())||new B.n(w,new A.aHr(),B.y(w).i("n<1>")).gt(0)>=9)return!1
return A.dK(w).length!==0||this.jS(d).a!=null},
cT(d){return this.jS(d).a},
jS(d){var w=this.p7(A.dk(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
vg(d,e){var w=this.gj4().nm(d)
w=w==null?null:w.a
return w==null?this.jS(d+" "+e).a:w},
qP(d){var w,v=A.dk(d)
this.H2(v)
w=v.a
w=B.a0(new B.n(w,new A.aHx(),B.y(w).i("n<1>")))
return w==null?null:w.z.a},
gXy(){var w,v=this,u=v.CW
if(u===$){w=new A.aHk(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga1M(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.y(u).i("n<1>")
v=B.a0(new B.n(u,new A.aHs(),w))
w=v==null?B.a0(new B.n(u,new A.aHt(),w)):v
u=w==null?C.c.gE(u):w}return u},
gb8x(){var w=B.a0(J.bJ(this.gXy(),new A.aHm()))
return w==null?null:w.b},
gSg(){var w=B.a0(J.bJ(this.gXy(),new A.aHy()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a0(new B.n(w,new A.aHz(),B.y(w).i("n<1>")))}return w},
H2(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.Z(this.gXy());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f2(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.c.B(q,new A.aHv(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bS(r,new A.aHw(v,d))}},
p7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.y(d),h=new B.eh(new B.n(d,new A.aHn(),i.i("n<1>")),new A.aHo(),i.i("eh<1,i>")).a9(0," "),g=A.Ge(A.dK(d),d),f=A.uJ(d),e=A.dXr(f)
i=this.gj4()
w=i.GS(h)
if(w!=null)return new B.aQ(w,g==null?e:A.cSW(g,w),j)
for(v=f.length,u=this.a,t=B.y(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a0(new B.n(u,new A.aHp(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aQ(o,!r||f.length===1?"":A.cSW(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.f)if(B.es(m," ",0))n=B.es(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.es(m,i,0)}else i=!0
l=i?"":g.d
i=B.E(l,"_"," ")
return new B.aQ(o,i.length===0?i:i[0].toUpperCase()+C.b.a7(i,1),j)}}if(s)return new B.aQ(j,e,j)
k=i.a0H(g)
o=k.a
return new B.aQ(o,A.cSW(g,o),k.b)}}
A.c4y.prototype={
dn(d,e){var w,v,u=this,t=$.d9Z.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.d9Z.p(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.b.dg(u.b,w.b.index,w.gbp()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.E(t,v," ");++u.ch
return!0},
aIn(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dn("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4A(e))
if(e.c==null)e.dn("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c4B(e))
e.dn("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c4C(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4N(e))
e.dn("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c4Y(e))
e.dn("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c58(e))
e.dn("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c5j(e))
e.dn("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c5s(e))
e.dn("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c5t(e))
e.dn("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c5u(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c5v(e))
e.dn("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c4D())
if(!e.dn("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c4E(e)))if(!e.dn("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c4F(e)))e.dn("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c4G(e))
e.dn("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4H(e))
e.dn("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c4I(e))
if(e.f==null)e.dn("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4J(e))
if(e.f!=null)if(!(e.dn("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c4K(e))||e.dn("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c4L(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4M(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c4O(e))
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c4P(e))
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c4Q(e))
e.dn("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c4R(e))
e.dn("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c4S(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).q(e.b)
if(u!=null){e.dn("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c4T(e,u))
if(e.ax)e.dn("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c4U())}e.dn("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4V(e))
e.dn("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c4W(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4X(e))
for(t=0;t<3;++t)if(!e.dn("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c4Z(e)))break
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c5_())
e.dn("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c50())
e.dn("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c51())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dn("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c52(e)))e.dn(a0,new A.c53())
e.dn("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c54(e))
if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c55(e)))if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c56(e)))if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c57(e)))e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c59(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dn("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c5a(e))
if(e.d==null)e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c5b(e))
e.dn(a1,new A.c5c(e))
e.dn("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c5d(e))
e.dn("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c5e(e))
e.dn("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c5f(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dn(w[s],new A.c5g(e)))break
e.dn("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c5h(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dn("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c5i(e))
if(e.Q){e.dn("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c5k(e))
if(!e.dn("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c5l(e)))if(!e.dn("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c5m(e)))if(!e.dn(a1,new A.c5n(e)))if(!e.dn("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c5o(e)))e.dn("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c5p(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dFO()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dn("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c5q())
w=B.b(a2,!1,!1).b5(0,e.b)
r=B.w(w,B.G(w).i("u.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.E(w,v," ")
v=$.dFH()
w=B.E(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.E(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.b.W(B.E(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dK(A.dk(q).a)
if(p.length===0||new B.n(p,new A.c5r(),B.y(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.c([],x.s)
for(v=[C.b.P(e.b,0,C.c.gV(r).b.index),C.b.a7(e.b,C.c.gV(r).gbp())],n=v.length,s=0;s<n;++s){m=B.a0(A.dK(A.dk(v[s]).a))
m=m==null?d:B.a0(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c5w(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.c.gV(r).b[0]
n.toString
if(v.b.test(n)){v=C.c.gV(r).b[0]
v.toString
v=C.h.S(A.bD(C.b.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.c.gV(r).b[0]
v.toString
v=A.bD(C.b.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.c.gV(r).b[0]
v.toString
v=w.$1(A.bD(C.b.F(v,B.b(a3,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).b5(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.b.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.aq(h,2)}}
A.OB.prototype={
aZO(d,e,f,g){var w,v,u,t,s,r=null,q=B.aD(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dgy().q(f)
p=!0
if(w!=null)if(A.d4f(q.c)){p=w.b[2]
p.toString
p=A.d4f(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aU(e,v,g)
v=u.a
t=B.aD(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.Lh(d,v,p,g)
p=B.bv(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b4v(d,e,f){var w,v,u,t,s,r,q=this
if(q.cZ.length===0){w=$.lO()
v=q.bf
w=w.b.test(v)||J.aE(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.dk(q.bf).a
t=A.dk(f).a
w=!0
if(C.c.B(A.dK(u),new A.aIz()))if(C.c.B(A.dK(t),new A.aIA())){w=B.w(u,x.F)
C.c.C(w,t)
w=C.c.B(A.dK(w),new A.aIB(u))}if(w)return!1
s=d.eU(q.bf)?d.cT(q.bf):null
r=J.ug(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eO(){var w=this,v=A.aHA()
v.JQ(w)
v.e_=w.e_
v.i9=w.i9
v.jD=w.jD
v.jN=w.jN
v.jE=w.jE
v.qu=w.qu
return v},
JQ(d){var w,v,u,t,s=this
s.bT=d.bT
s.fY=d.fY
s.f6=d.f6
s.hO=d.hO
s.pe=d.pe
s.iN=d.iN
w=B.w(d.ia,x.S)
s.ia=w
s.mv=d.mv
s.kG=d.kG
s.mw=d.mw
s.lK=d.lK
s.tl=d.tl
s.qv=d.qv
s.qw=d.qw
s.mx=d.mx
s.iO=d.iO
s.my=d.my
s.ne=d.ne
s.dN=d.dN
s.j0=d.j0
s.bM=d.bM
s.e0=d.e0
s.mz=d.mz
s.kH=d.kH
s.ef=d.ef
s.vv=d.vv
s.tm=d.tm
s.tn=d.tn
s.vu=d.vu
s.qx=d.qx
s.lm=d.lm
s.ll=d.ll
s.lL=d.lL
s.oe=d.oe
s.bd=d.bd
w=B.c([],x.R)
for(v=d.dZ,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aT())
s.dZ=w
w=B.w(d.dJ,x.N)
s.dJ=w
s.ez=d.ez
s.fX=d.fX
s.h8=d.h8
s.i_=d.i_
s.d5=d.d5
s.ib=d.ib
s.j1=d.j1
s.bf=d.bf
s.cZ=d.cZ
s.dh=d.dh
s.e4=d.e4
s.fL=d.fL
s.qy=d.qy},
ajk(d){var w,v,u,t=this
if(t.qu==null||t.jN.length===0||t.e_.length===0)return!1
w=t.jN+" "+t.e_
if(w.length+d.length>160)return!1
if(A.bWG(w,d))return!0
v=$.lO()
u=t.jN
v=v.b
if(v.test(u)){u=t.e_
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cVS(w,d,t.jE.length===0)},
dD(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=$.dgO().q(a0)
if(f==null)w=g
else{f=f.b[1]
w=f==null?g:f.toLowerCase()}if(w!=null){f=B.H(x.a)
for(v=J.Z(e);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?g:t.toLowerCase())===w}if(t)f.D(0,u)}if(f.a!==0){for(v=B.c1(f,f.r,f.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(e,C.j,f)}}s=A.dXg(a0)
f=x.R
v=B.c([],f)
for(u=J.aX(e),t=u.gI(e);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.c([C.c.gG(v)],f)
for(f=q.length,v=s.b,p=0;p<q.length;q.length===f||(0,B.p)(q),++p){o=q[p]
n=E.EL(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.ej.ab(u)){u=C.bn.h(0,u)
u=C.bT.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(e,C.j,B.bv(q,x.a))}l=A.d4a(a0)
f=B.c([],f)
for(v=u.gI(e);v.k();)f.push(v.gu().aT())
v=l==null
k=v?g:l.a
if(k==null)k=a0
j=$.dzH().q(k)
t=!1
if(u.gaI(e))if(j!=null){r=j.b
if(r[1].length!==0||C.b.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.b.j(r," ")&&$.F1().ab(t.toLowerCase())}}if(t)k="then "+B.e(j.b[2])
if(u.gaI(e)){u=$.dzG()
u=u.b.test(k)}else u=!1
if(u)return new B.I(e,C.j,B.H(x.a))
i=A.e47(k)
if(i!=null&&this.aUt(d,e,k,i,a1))k="make it "+i
h=this.ahn(d,e,k,a1)
if(h==null)h=this.DG(d,e,k,a1)
if(!v)l.H1(f,h.a)
A.dXf(f,h)
return h},
a2_(d,e,f){return this.dD(d,e,f,null)},
aUt(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aD(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.mv){l=$.lO()
w=n.e_
if(!l.b.test(w)){l=n.e_
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.d9t(l))}else l=!1}if(l)return!1
v=A.bD(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aX(e)
t=l.cg(e,0,new A.aIb(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eO()
w=B.c([],x.R)
for(r=l.gI(e);r.k();)w.push(r.gu().aT())
q=s.ahn(d,w,f,h)
if(q==null)q=s.DG(d,w,f,h)
r=q.b
p=J.am(r)
if(p.ga2(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gV(0)===C.c.gG(w)&&Math.abs(r.gV(0).a)===C.h.a4(v)&&r.gV(0).c!==m.c&&J.aE(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aP(0,new A.aIc(w))&&J.aE(q.a)===l.gt(e)+1},
ahn(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.Gk){w=J.am(e)
if(!w.ga2(e))if(w.gG(e).e)if(!i.mv)if(i.ia.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.c.B($.d0r(),new A.aIe(f))){w=$.d0m()
if(!w.b.test(f)){w=$.d0o()
if(!w.b.test(f)){w=$.d0u()
if(!w.b.test(f)){w=$.d0s()
if(!w.b.test(f)){w=$.dgD()
if(!w.b.test(f)){w=$.cYS()
w=!w.b.test(f)}else w=!1
if(!w){w=$.lO()
v=i.e_
w=w.b
u=!1
if(!w.test(v)){v=$.dgv()
t=i.e_
if(!v.b.test(t)){v=$.dgw()
u=i.e_
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cVS(i.e_,f,i.i9.length===0))if(!i.ajk(f)){if(!w.test(f)){w=$.cQu()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dgF()
w=C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(A.E0(f),$.dgf(),""),$.dgi(),""),$.dgQ(),""),$.cQt(),"bill "),$.dgm(),""),$.dgP()," "),$.dgn(),""),$.dgk(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eO()
w=x.R
v=B.c([],w)
for(u=J.aX(e),t=u.gI(e);t.k();)v.push(t.gu().aT())
s=g.DG(d,v,f,a0)
r=u.aP(e,new A.aIf(s))
q=C.b.W(A.E0(f))!==C.b.W(f)
p=J.aE(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.aHA()
n=o.DG(d,C.j,C.b.F(f,$.cYQ(),""),a0).a
g=J.am(n)
if(g.gt(n)!==1)return h
m=g.gV(n)
l=B.ec(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.cYS()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.lO()
g=!g.b.test(f)||A.dK(A.dk(f).a).length===0}if(g)return h
if(m.a>0){g=$.dgR()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.cYX()
if(v.b.test(g)){g=$.cQt()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dK(A.dk(f).a).length===0){g=$.cQt()
if(!g.b.test(f)){g=$.dg6()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aIg(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.JQ(o)
i.e_=f
i.jD=null
g=B.w(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aM)},
DG(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.e_
v=d.jD
u=v!=null
t=!1
if(u)if(A.cVS(w,a4,d.i9.length===0)){if(d.qu!=null){s=d.jN
s=s.length!==0&&A.bWG(s+" "+w,a4)&&!A.bWG(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.ajk(a4)
else u=!1
if(u){r=d.i9
if(!t){w=d.jN+" "+w
u=d.qu
u.toString
r=d.jE
v=u}d.qu=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aT())
d.JQ(v)
d.jD=null
o=d.DG(a2,s,w+" "+A.d9F(a3,a1.a),a5)
s=B.c([],u)
for(q=J.Z(o.a),n=J.am(a3);q.k();){m=q.gu()
l=B.a0(n.aV(a3,new A.aHQ(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aM)}d.qu=d.jD
d.jN=w
d.jE=d.i9
u=A.aHA()
u.JQ(d)
d.jD=u
d.e4=w
d.e_=a4
u=x.R
s=B.c([],u)
for(q=J.aX(a3),n=q.gI(a3);n.k();)s.push(n.gu().aT())
d.i9=s
if(q.gaI(a3)){s=$.dEF()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.c.B($.d0r(),new A.aHR(a1)))s=q.gaI(a3)&&A.e4m(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dgI()
if(s.b.test(w)){s=$.dgj()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.b.A(a1.a,$.cYY(),new A.aHS())
s=!1
if(q.gaI(a3)){n=$.d0p()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dgs()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.b.A(C.b.A(C.b.F(C.b.F(C.b.F(a1.a,$.dEK(),""),$.dEv(),""),$.dF6(),"two times "),$.dEZ(),new A.aHT()),$.dDE(),new A.aHU())
a1.a=a4
s=$.d0s().q(a4)
j=s==null?a0:s.b[1]
s=B.aD(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bD(j)*200>i&&A.bD(j)*100<i)a1.a="make it "+j
a4=A.d9F(a3,A.E0(a1.a))
a1.a=a4
h=C.b.F(a4,$.d0B(),"")
if(h.length===0&&q.gaI(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.lO()
if(s.b.test(h))a1.a=h
if(q.ga2(a3)){s=$.dzL().q(a1.a)
s=s==null?a0:s.b[1]
d.fL=s==null?d.fL:s}else{s=$.dAp()
n=a1.a
if(s.b.test(n))d.fL=""}s=a1.a
g=$.dBF().q(s)
k=B.aD(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.d9C(n)
s=s[2]
s.toString
s=C.h.a4((n-A.bD(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.qy
o=A.e4y(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gI(a3);s.k();)u.push(s.gu().aT())
o=d.Mi(a2,a3,d.c6,a5)
A.e4z(d,a2,u,o,d.c6)}if(d.qy===f)d.qy=0
if(d.fL.length!==0&&J.di(o.b)){u=B.a0(a2.aU(C.j,"lunch 1 on "+d.fL,a5).b)
e=u==null?a0:u.d
for(u=J.Z(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
Mi(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.am(b9),b6=b5.gt(b9),b7=b4.pe
b4.pe=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.iN
if(w!=null)w=w>=b6||C.c.B(b4.ia,new A.aIi(b6,b9))
else w=!1
if(w){b4.iN=null
b4.ia=B.c([],x.t)
b4.mv=!1}v=new A.aIv(b4,b9)
if(b6>1){w=$.dgz()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aU(b9,"put them together",c1)
b4.bf=""
return u}t=$.dgg().q(c0)
w=b7!=null
if(w&&t!=null&&C.b.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bo(b5-C.h.a4(b5/w))
b4.pe=b7
return v.$1(B.aK([s],x.a))}r=$.dg7().q(c0)
q=!1
if(r!=null){p=$.cQv()
o=b4.bd
if(!p.b.test(o)){p=r.b[2]
if(!C.b.ac(p.toLowerCase(),"and")){q=p
q.toString
q=!C.c.B(A.dK(A.dk(q).a),new A.aIj())&&b5.B(b9,new A.aIk())}}}if(q){b5=r.b
n=b4.Mi(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.iN!=null){m=b4.Mi(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bv(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cQw()
if(w.b.test(c0)){s.bo(k)
s.go=0
return v.$1(B.aK([s],x.a))}i=$.cYW().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aIw()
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
s.go=0
p=h.gbp()
q=q[1]
q.toString
e=C.b.dg(j,w.index,p,q)
for(w=b5.gI(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aU(b9,e,c1)
for(w=b5.gI(b9);w.k();)w.gu().dy=!1
if(J.dp(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.pe=new B.aQ(l,k,e)
return v.$1(B.aK([s],x.a))}}}}f=b4.iN
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.ia.length!==0){q=$.cQw()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.c.nt(b4.ia))
s.bo(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aT()
t.e=!1
return v.$1(B.aK([s,t],x.a))}d=$.dgG().q(c0)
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
s.c=A.lh(b5)
if(w)s.fB(a1)
else s.b=null
return v.$1(B.aK([s],x.a))}a3=$.dgt().q(c0)
if(a3!=null){q=b4.ia
a4=B.a0(new B.au(q,new A.aIn(b9),B.y(q).i("au<1,aM>")).nE(0,new A.aIo(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aT()
a4.e=!1
return v.$1(B.aK([a4],x.a))}}q=$.cYU()
if(q.b.test(c0)&&b4.ia.length!==0){q=A.dk(c0).a
p=B.y(q).i("n<1>")
a5=B.w(new B.n(q,new A.aIp(),p),p.i("u.E"))
if(a5.length!==1)a6=0
else{q=b4.ia
if(C.c.gV(a5).f)p=C.c.gV(a5).d
else{p=C.c.gV(a5).e
p=(p==null?0:p)*100}a6=C.c.cg(q,p,new A.aIq(b9),x.S)}if(a6>0){s.db=null
s.db=s.aT()
s.bo(a6)
return v.$1(B.aK([s],x.a))}}q=$.cQv()
if(q.b.test(c0)){q=$.lO()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gI(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hR(b9,new A.aIr())
if(a7>=0){q=$.dgJ()
q=q.b.test(c0)}else q=!1
if(q){b4.iN=a7
b4.ia=B.c([],x.t)
b4.mv=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gI(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aOC(b8,b9,c0,c1)
a8=new A.aIh(u)
b5=B.c([],q)
o=u.a
a9=J.am(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.am(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.c.B(A.dk(c0).a,new A.aIs())
if(b4.mv&&w){b2=!1
if(b0.length===1)if(C.c.gV(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.c.gV(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.c.gV(b0))<a8.$1(f)&&!C.c.B(A.dK(A.dk(c0).a),new A.aIt())}if(b2){a9.h(o,f).bo(a8.$1(f)-a8.$1(C.c.gV(b0)))
C.c.D(b4.ia,C.c.gV(b0))
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.mv=!1}if(w&&b0.length===0&&b5.length===1){l=C.c.gV(b5)
if(C.c.j(b4.ia,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bo(a6)
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.cYU()
w=w.b.test(c0)}else w=!1
if(w){a6=C.c.cg(b4.ia,a8.$1(l),new A.aIu(a8),x.S)
if(a6>0)a9.h(o,l).bo(a6)
return u}}w=$.cQv()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.c.gV(b5)]-a8.$1(C.c.gV(b5))===C.c.cg(b0,0,new A.aIl(a8),x.S)){if(b4.iN!==C.c.gV(b5))b4.ia=B.c([],q)
b4.iN=C.c.gV(b5)
w=B.w(b4.ia,x.S)
C.c.C(w,b0)
b4.ia=w}else if(b5.length===0&&b0.length>1){b4.iN=C.c.gE(b0)
w=x.S
q=b4.ia=B.bd(b0,1,null,w).dw(0)
a6=B.bd(q,1,null,B.y(q).c).cg(0,a8.$1(C.c.gE(b0)),new A.aIm(a8),w)
w=$.dgx()
if(w.b.test(c0)&&a6>0)a9.h(o,C.c.gE(b0)).bo(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.c.gV(b5)).e){q=$.dg8()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.pe=new B.aQ(C.c.gV(b5),p[C.c.gV(b5)],c0)
return u},
aOC(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.cYR()
if(!a0.b.test(a3)){a0=!1
if(J.di(a2)){w=$.lO()
if(!w.b.test(a3))if(!C.b.j(a3.toLowerCase(),"categor")){a0=$.dga()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aX(a2),u=v.gI(a2);u.k();)w.push(u.gu().aT())
if(d.bd.length!==0&&v.gaI(a2)&&d.dh.length!==v.gt(a2)&&d.dZ.length===v.gt(a2)&&B.bh(a2,0,x.a).aP(0,new A.aHD(d))){d.bf=d.bd
d.dh=d.cZ=w}t=$.dgB().q(a3)
if(t!=null&&C.b.W(d.bd).toLowerCase()===t.b[2].toLowerCase()&&d.dZ.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bh(a2,0,x.a),w=J.Z(a0.a),a0=a0.b,v=new B.bO(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a2(B.aV())
u.b.d=d.dZ[u.a].d}d.bf=d.bd=""
a0=t.b
return d.Lh(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dgE()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bd
u=u.b.test(s)}else u=!1
if(u){r=d.bd+" "+a3
w=B.c([],a0)
for(u=d.dZ,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aT())
p=a1.aU(w,r,a4)
w=B.c([],a0)
for(u=J.Z(p.a);u.k();){s=u.gu()
o=B.a0(v.aV(a2,new A.aHE(s)))
w.push(o==null?s:o)}d.bd=r
d.bf=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bd=a3
d.dZ=w
m=d.bf.length!==0&&d.dh.length===v.gt(a2)&&B.bh(a2,0,x.a).aP(0,new A.aHF(d))
l=!0
if(!d.d5)if(!d.ib){if(d.j1==null){u=$.lO()
if(!(u.b.test(a3)&&v.B(a2,new A.aHG())))if(d.fY==null)if(d.dJ.length===0)if(d.ez.length===0)if(!d.fX)if(!d.hO)if(!d.f6){u=$.a2i()
s=d.bT
u=u.b.test(s)||C.b.ac(d.bT,"add ")||v.B(a2,new A.aHH())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.Lh(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b4v(a1,p,a3))if(!(d.ia.length!==0&&J.dh(p.b,new A.aHI())))if(d.dJ.length===0)if(d.ez.length===0)if(!d.fX)if(!v.B(a2,new A.aHJ())){if(v.gaI(a2)){v=$.a2i()
v=v.b.test(a3)}else v=!1
if(!v){v=d.bf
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
for(u=d.cZ,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aT())
k=a1.aU(v,d.bf+" "+a3,a4)
j=A.dXx(d.bf,w)
i=A.d4e(w,p,a3,d.bf,j)
h=A.d4e(d.cZ,k,d.bf+" "+a3,"",!1)
v=p.b
u=J.am(v)
if(u.ga2(v)){s=p.c
g=s.gaI(s)&&C.c.B(A.dk(a3).a,new A.aHK())}else g=!1
if(!j){f=!1
if(!g){s=$.dgp()
s=s.b.test(a3)}else s=!1
if(!s){s=$.lO()
if(!s.b.test(a3))if(u.ga2(v)){v=p.c
if(!v.ga2(v)){v=C.c.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.awU()
v=!v.b.test(a3)&&!C.c.B(w,new A.aHL(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bT=""
d.bf=d.bf+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aX(u),o=s.gI(u);o.k();)v.push(o.gu().aT())
d.dh=v
v=B.c([],a0)
for(u=s.gI(u),s=x.i;u.k();){o=u.gu()
e=B.a0(new B.n(w,new A.aHM(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.c.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaI(v)&&J.dp(p.b)}else v=!0
if(v){d.bf=w.length===0?a3:""
d.cZ=w}else if(d.bf.length===0||J.di(p.b)){d.bf=a3
d.cZ=w}else{w=p.c
v=!1
if(w.ga2(w))if(A.cyL(a3)||a3.split(" ").length<4){w=$.cQx()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.bf=d.bf+" "+a3}a0=B.c([],a0)
for(w=J.Z(p.a);w.k();)a0.push(w.gu().aT())
d.dh=a0
return p},
Lh(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.aZO(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.i_
v=$.dgH()
if(v.b.test(d4))v=2
else{v=$.dge()
v=v.b.test(d4)?1:0}c9.i_=v
if(c9.dJ.length!==0){u=A.dk(d4).a
v=x.s
t=B.c([],v)
for(s=$.dgL().b5(0,d4),s=new B.dI(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aHW(),B.y(u).i("n<1>")).gt(0)
o=t.length===c9.dJ.length
if((s===1||o)&&C.c.aP(u,new A.aHX())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.aU(l,C.c.dO(c9.dJ,0)+" "+j,d5)
l=i.a
C.c.C(m,i.b)}c9.i_=0
return new B.I(l,m,B.H(x.a))}if(!A.dXu(u))c9.dJ=B.c([],v)}h=A.cSX(d2,d4)
if(h.length>1){c9.dJ=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.ez
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.ez=o
return new B.I(d3,C.j,B.H(x.a))}c9.ez=""
return d2.aU(d3,o,d5)}v=J.aX(d3)
if(v.B(d3,new A.aHY())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.ez=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aD(v.aV(d3,new A.aI3()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.c.aP(A.dK(A.dk(t).a),new A.aI4())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aU(d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.fX){c9.fX=!1
return d2.aU(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aI5())){t=$.dgq()
t=t.b.test(d4)}else t=!1
if(t){c9.fX=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aD(v.aV(d3,new A.aI6()))
a0=c9.h8
if(a0!=null&&d!=null){t=$.dgr()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.h8=null
t=$.dgc()
if(t.b.test(d4)){v=a0.a
i=d2.aU(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dgl().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.h8=new B.d(t,d.c)}a2=B.aD(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aI7()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).q(d4).b[0]
t.toString
a3=B.as(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bo(f+a3)
return new B.I(d3,C.j,B.aK([a2],x.a))}}a4=c9.fY
a5=c9.f6
a6=c9.hO
c9.fY=null
c9.hO=c9.f6=!1
if(v.gaI(d3)){t=$.dgA()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gI(d3);v.k();)t.push(v.gu().e)
i=d2.aU(d3,d4,d5)
c9.fY=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.lO()
if(!s.b.test(d4)){t=$.dgh()
t=!t.b.test(d4)}}if(t){a7=new A.aHV(a4)
t=B.c([],x.R)
for(s=v.gI(d3);s.k();)t.push(s.gu().aT())
s="delete "+d4
i=d2.aU(a7.$1(t),s,d5)
t=i.c
if(t.gaI(t)&&J.dp(i.b))return d2.aU(a7.$1(d3),s,d5)}if(a6){t=$.cYV()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaI(d3)){t=$.dgK()
t=t.b.test(d4)}else t=!1
c9.hO=t
if(a5||v.B(d3,new A.aI8())){t=$.pP()
t=t.b.test(d4)}else t=!1
if(t)return d2.aU(d3,"no, "+d4,d5)
a8=c9.ib
c9.ib=!1
a9=c9.j1
c9.j1=null
if(v.B(d3,new A.aI9())){t=$.dgu()
if(t.b.test(d4)){c9.ib=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.dg9()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dgC().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.j1=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.b.j(n,b1.toLowerCase())
b2=a9.b
e=C.b.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aD(v.aV(d3,new A.aIa(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.lO()
t=!t.b.test(d4)}if(t){if(A.OC(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.jS(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aT()
b3.c=A.lh(b6==null?b1:b6)
if(b5!=null)b3.fB(b5)
return new B.I(d3,C.j,B.aK([b3],x.a))}}}if(v.gaI(d3)){t=$.a2i()
t=t.b.test(d4)}else t=!1
if(t){c9.bT=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bT
c9.bT=""
t=b7.length!==0
if(t){s=$.cQx()
s=s.b.test(d4)}else s=!1
if(s){c9.bT=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a2i()
if(s.b.test(b7)){s=$.pP()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.aU(C.j,v.gG(d3).c+" "+d4+" "+C.b.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.w(d3,v)
s=i.b
C.c.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.d5
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.d5=s.b.test(d4)&&v.gaI(d3)
b9=A.dk(d4)
if(b8){s=$.pP()
s=s.b.test(d4)}else s=!1
if(s)return d2.aU(d3,"no, "+d4,d5)
if(b8&&!C.c.B(b9.a,new A.aHZ())&&d2.eU(d4)){c9.f6=!0
return d2.aU(d3,"no, "+d4,d5)}c0=$.dgd().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aU(d3,t,d5)
v=v[2]
v.toString
c9.bT=v
return i}s=$.cYT()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aU(d3,b7+" "+d4,d5)
c1=B.aD(d3)
for(v=J.Z(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.db(c2)===B.db(new B.a6(r,0,!1))}}if(r){r=Date.now()
s.d=new B.a6(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aI_())){t=$.pP()
s=!0
if(!t.b.test(d4)){t=$.dgM()
if(!t.b.test(d4))t=C.c.B(b9.a,new A.aI0())&&C.c.aP(b9.a,new A.aI1())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aU(d3,b7+" "+d4,d5)
if(v.gaI(d3)){q=$.dgo().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aU(d3,"no, "+C.b.W(v),d5)}}c5=B.aD(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pP()
if(r.b.test(d4)){s=E.oR(d2.aU(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pP()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oR(d2.aU(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aU(d3,"no, "+d4,d5)}c7=$.dgS().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.Lh(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aU(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.dXw(d2,d4,d5)
i=d2.aU(d3,d4,d5)
if(c8!=null){c9.bT=". "+c8
return i}if(b8){t=i.c
t=t.gaI(t)&&!C.c.B(b9.a,new A.aI2())}else t=!1
if(t)c9.f6=!0
t=!1
if(v.gaI(d3))if(J.dp(i.b)){s=i.c
if(s.ga2(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.bT="add a tip of"
else{if(J.dp(i.b)){t=i.c
t=t.ga2(t)&&d2.eU(d4)}else t=!1
if(t)c9.bT=v.ga2(d3)?d4:". "+d4}return i}}
A.t3.prototype={
a_(){return"K."+this.b}}
A.bx.prototype={
glx(){var w,v=this,u=v.a
A:{if(D.al===u||D.bY===u||D.ft===u){w=v.c
break A}if(D.a_===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dY===u){w="^"
break A}if(D.iU===u){w="%"
break A}if(D.ym===u){w="@"
break A}if(D.dZ===u){w="*"
break A}w=null}return w}}
A.q4.prototype={
gbZ(){var w=this.a
return new B.au(w,new A.aF7(),B.y(w).i("au<1,i>")).a9(0," ")},
bS(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glx()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a0(d.rU(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.c.dk(s,new A.aF5(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.c.b0(r,j,i))
if(h==null)continue
r=B.w(C.c.b0(g.a,0,j),w)
C.c.C(r,h)
C.c.C(r,C.c.dF(g.a,i))
g.a=r
t=j<s.length?s[j]+J.wV(h,0,new A.aF6(),u):l}}}
A.oL.prototype={}
var z=a.updateTypes(["r(bx)","z<bx>(cC,z<bx>)","z<bx>?(cC,z<bx>)","r(q6)","i(bx)","r(DR)","i(em)","z<bx>(l,z<bx>)","r(z<bx>)","z<bx>?(l,l,z<bx>[l?])","z<bx>(e5,l,z<bx>{start:a6?})","z<bx>?(i,z<bx>[l])","l(bx,bx)","z<bx>?(bx,a6)","oL?()","bx?(cC,z<bx>,i?{own!r})","v(z<bx>,z<bx>)","v(z<bx>)","v(z<bx>,l,l)","f8(bx)","z<bx>?(r(aM))","bx(bx,l)","l(bx)","i?(i)","ek(ek,q6)","v(bx)","l(l,bx)","bx(l)","bH<i,oL>()","oL()","i(i)","r(i)"])
A.cyi.prototype={
$1(d){var w=this.a
return C.e.a6(B.fi(B.O(w),B.W(w),B.af(w),0,0,0,0,0).dq(B.fi(B.O(d),B.W(d),B.af(d),0,0,0,0,0)).a,864e8)},
$S:101}
A.cyJ.prototype={
$2(d,e){return B.c([new A.bx(D.dY,new B.au(e,new A.cyK(),B.y(e).i("au<1,i>")).a9(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cyK.prototype={
$1(d){return d.b},
$S:z+4}
A.cyj.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cyk.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cyl.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cyw.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.b_(t,null)
w=t==null?D.Wx.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.b.ac(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.r6(B.O(u),B.W(u)-w,B.af(u))),e)}u=u
u.toString
u=C.b.ac(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cyz.prototype={
$2(d,e){var w,v,u=d.b,t=D.kE.h(0,u[2])
t.toString
w=C.e.S(B.db(this.a)-t,7)
u=u[1]
u.toString
v=B.as(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cyA.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zR(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.r6(B.O(v),B.W(v)-1,w)),e)}return v},
$S:z+2}
A.cyB.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kE.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.db(this.b)-w+7,e)},
$S:z+1}
A.cyC.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cyD.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cyE.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cyF.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kE.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.db(this.b)-w-7,e)},
$S:z+1}
A.cym.prototype={
$2(d,e){var w,v=D.kE.h(0,d.b[1])
v.toString
w=C.e.S(v-B.db(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cyn.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cyo.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cyp.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cyI.prototype={
$1(d){var w=this.a,v=C.c.bz(w.a,C.c.gE(d))
return v<1||!D.eDO.j(0,w.a[v-1].c)},
$S:z+8}
A.cyq.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.r6(B.O(w),B.W(w)-1,B.af(w))),e)}else w=null
return w},
$S:z+2}
A.cyr.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.hg.h(0,q[2])
p.toString
w=r.a
v=p>B.W(w)?1:0
u=B.O(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.ap(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.ap(u,p+1,0,0,0,0,0)
break A}q=B.ap(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cys.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.b_(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.b.ac(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cyt.prototype={
$2(d,e){var w,v=D.kE.h(0,d.b[1])
v.toString
w=C.e.S(B.db(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cyG.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cyH(w)
u=g==null
t=A.r6(u?B.O(r.b):g,e,d)
if(u){u=r.b
s=A.r6(B.O(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.r6(B.O(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cyH.prototype={
$1(d){return J.d2q(this.a.$1(d))},
$S:101}
A.cyu.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zR(u)
if(w==null)v=null
else{u=D.hg.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b_(v==null?"":v,null))}return v},
$S:z+2}
A.cyv.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zR(u)
if(w==null)v=null
else{u=D.hg.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b_(v==null?"":v,null))}return v},
$S:z+2}
A.cyx.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.as(v,null)
w=D.hg.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cyy.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zR(u)
if(w==null)return null
u=this.a
v=A.r6(B.O(u),B.W(u),w)
if(v.eK(u))v=A.r6(B.O(u),B.W(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.csS.prototype={
$4$start(d,e,f,g){var w=new B.au(f,new A.csX(),B.y(f).i("au<1,i>")).a9(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bx(D.iU,w,"",0,null,!1,!1,0,new B.f8(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.csX.prototype={
$1(d){return d.b},
$S:z+4}
A.ct1.prototype={
$1(d){var w=this.a,v=D.kE.h(0,C.b.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fJ(B.cy(C.e.S(v-B.db(w),7),0,0,0,0,0).a)},
$S:140}
A.ct7.prototype={
$2(d,e){var w=this.a,v=A.r6(B.O(w),d,e)
return v.eb(w)?A.r6(B.O(w)+1,d,e):v},
$S:468}
A.crd.prototype={
$2(d,e){return B.c([new A.bx(D.iU,new B.au(e,new A.cr0(),B.y(e).i("au<1,i>")).a9(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cr0.prototype={
$1(d){return d.b},
$S:z+4}
A.csJ.prototype={
$3(d,e,f){var w=A.zR(d)
return w==null?null:this.a.$4$start(C.aD,f,e,A.cXz(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cre.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.crf.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.crq.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.crB.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.crM.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.as(w,null))},
$S:z+2}
A.crX.prototype={
$2(d,e){var w=d.b,v=D.hg.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zR(w)
if(w==null)w=1}return this.a.$4$start(C.bs,1,e,this.b.$2(v,w))},
$S:z+1}
A.cs7.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hg.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zR(v)
if(v==null)v=1
return this.a.$4$start(C.bs,1,e,this.b.$2(u,v))},
$S:z+1}
A.csi.prototype={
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
return this.a.$4$start(C.aL,w,e,this.b.$1(u))},
$S:z+1}
A.cst.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aL,1,e,this.b.$1(w))},
$S:z+1}
A.ct0.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.e7
break
case"w":w=C.aL
break
case"m":w=C.aD
break
default:w=C.bs
break}return w},
$S:1254}
A.csD.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.b_(w,null)
if(w==null){v=D.Wx.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.crg.prototype={
$2(d,e){this.a.bS(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cr_(this.c,e))},
$S:151}
A.cr_.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.crh.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zR(t)
v=C.c.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bx(D.iU,C.c.gE(e).b,"",0,u,!1,!1,0,new B.f8(v.a,v.b,A.cXz(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cri.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.c.gE(e)],t)
C.c.cw(s,new A.cqZ())
return B.c([C.c.gE(s)],t)},
$S:z+1}
A.cqZ.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.csE.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bx(D.iU,d.b,"",0,null,!1,!1,0,new B.f8(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.crj.prototype={
$2(d,e){var w,v=d.b,u=D.hg.h(0,v[1])
u.toString
v=v[2]
w=B.b_(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.W(v)?B.O(v)+1:B.O(v)}return this.b.$2(C.c.gE(e),B.ap(w,u+1,0,0,0,0,0))},
$S:z+2}
A.crk.prototype={
$2(d,e){var w=C.c.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.ap(B.as(v,null),12,31,0,0,0,0))},
$S:z+2}
A.crl.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.as(t,null)
t=C.c.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.c.gE(e)
switch(u[2]){case"weeks":u=v.fJ(B.cy(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.ap(B.O(v)+w,B.W(v),B.af(v)-1,0,0,0,0)
break
default:u=B.ap(B.O(v),B.W(v)+w,B.af(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cyM.prototype={
$1(d){return d.a!==D.al},
$S:z+0}
A.cyN.prototype={
$1(d){return d.c},
$S:z+4}
A.cyO.prototype={
$1(d){return d.b},
$S:z+4}
A.cma.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dLZ(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dch(q,u))return r.b}return null},
$S:z+14}
A.aGc.prototype={
$1(d){return!d.f},
$S:6}
A.aGo.prototype={
$1(d){return A.xp(d)===this.a},
$S:3}
A.aGp.prototype={
$1(d){return A.xp(d)===this.a},
$S:3}
A.aGq.prototype={
$1(d){return d.length>3&&C.b.j(this.a," "+A.xp(d)+" ")},
$S:3}
A.aGf.prototype={
$1(d){return this.a.gDE().h(0,d.a)===A.xp(this.b.c)},
$S:6}
A.aGg.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aGh.prototype={
$1(d){var w=A.cSR(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aGi.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aGj.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aGk.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGm.prototype={
$1(d){return J.q(B.a0(d.e.a),"eat")},
$S:z+3}
A.aGn.prototype={
$1(d){return J.q(B.a0(d.e.a),"food")},
$S:z+3}
A.aGl.prototype={
$1(d){return d.a===D.al&&$.dTn().j(0,d.c)},
$S:z+0}
A.aGd.prototype={
$1(d){return J.q(B.a0(d.e.a),"gifts")},
$S:z+3}
A.aGe.prototype={
$1(d){var w=d.c
return!D.eDz.j(0,w)&&!D.eCk.j(0,w)},
$S:z+3}
A.cyQ.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga4o();++w)v.push(w)
return new B.hZ(d.a4p(v),x.X).hp(0)},
$S:0}
A.cyR.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cyS.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cyT.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cyU.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aGs.prototype={
$2(d,e){return e.length-d.length},
$S:60}
A.aGz.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.awS().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.LV(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d49(d.h(0,3))
u=d.h(0,5)==null?0:A.d49(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qt.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.b.bP(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aGA.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aGG.prototype={
$3(d,e,f){var w,v,u=$.awT().h(0,f.toLowerCase())
u.toString
w=A.d47(e)
this.a.push(new B.d(w,u))
v=$.dg1()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d48(w,u)
return u},
$S:1256}
A.aGB.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aGC.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aGD.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cST(t)
s.toString
if(!E.LV(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.b.ac(t,"pound")){w=$.dg2()
v=C.b.a7(this.a.a,d.gbp())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d47(w)
v=d.h(0,3)
v=B.b_(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.awS().ab(t)||d.h(0,3)!=null)s=A.d48(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aGE.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.as(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aGF.prototype={
$1(d){var w=E.EL(d.b),v=$.rH
if(v.length===0)v=$.hu
return w.a===v},
$S:106}
A.aGw.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aGx.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:106}
A.aGy.prototype={
$1(d){return d.b},
$S:1257}
A.aGt.prototype={
$1(d){return d.a===this.a},
$S:106}
A.aGu.prototype={
$1(d){return d.ch==null},
$S:2}
A.aGv.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.c3_.prototype={
$1(d){var w=this.a
return A.zB(w.a,w.b,d,w.d).iV()},
$S:1258}
A.c2Y.prototype={
$1(d){return this.a.fg(C.c.iP(A.dk(d).a,new A.c2Z()),D.co)},
$S:76}
A.c2Z.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c30.prototype={
$1(d){return C.h.aq(d/100,2)},
$S:39}
A.c2U.prototype={
$1(d){var w,v=A.dk(d)
A.a1X(v,this.a.d,!1)
w=v.a
w=B.a0(new B.n(w,new A.c2V(),B.y(w).i("n<1>")))
return w==null?null:w.w},
$S:231}
A.c2V.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c2T.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gqY()
u=d.d
t=C.e.a6(v.dq(B.ap(B.O(u),B.W(u),B.af(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aT()
v.db=null
v.oH(s,w.d)
f.push(v)},
$S:1259}
A.c2R.prototype={
$1(d){return d.e},
$S:2}
A.c2W.prototype={
$1(d){return A.dK(A.dk(d).a).length!==0},
$S:3}
A.c2X.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.Z(A.zB(w.a,B.c([],x.R),d,w.d).iV().b);w.k();)v.push(w.gu().c)
return v},
$S:210}
A.c2S.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:106}
A.c3M.prototype={
$1(d){return this.a.fg(C.c.iP(A.dk(d).a,new A.c3N()),D.co)},
$S:76}
A.c3N.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c3B.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c3C.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c3G.prototype={
$1(d){return J.bJ(d,new A.c3I()).cg(0,0,new A.c3J(),x.S)},
$S:107}
A.c3I.prototype={
$1(d){return d.e},
$S:2}
A.c3J.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.c1G.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c1H.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c3P.prototype={
$1(d){return d.e},
$S:2}
A.c3Q.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c3R.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c3S.prototype={
$1(d){return d.e},
$S:2}
A.c3T.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c0x.prototype={
$1(d){return d.e},
$S:2}
A.c0y.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1Q.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c1R.prototype={
$2(d,e){return B.c([C.c.kL(e,new A.c1O())],x.U)},
$S:z+1}
A.c1O.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1S.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c1U.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.b.W(C.b.P(this.a.gbZ(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c1V.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c1W.prototype={
$2(d,e){var w
if(!C.c.gG(e).f){w=d.b[1]
w.toString
w=B.as(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c1X.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c1J(),B.y(r).i("n<1>")).gt(0)<=1||C.c.gG(e).f||C.c.gG(e).a!==D.a_)return t
r=s.a
if(!B.bd(r,C.c.bz(r,C.c.gG(e))+1,t,B.y(r).c).B(0,new A.c1K())){r=C.c.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.c.gE(e).c==="bus"||C.c.gE(e).c==="flight"){r=s.a
r=B.bd(r,C.c.bz(r,C.c.gG(e))+1,t,B.y(r).c).a5J(0,new A.c1L())
w=B.w(r,r.$ti.i("u.E"))
if(C.c.B(w,new A.c1M())||A.dK(w).length!==0)return t
v=C.c.bz(s.a,C.c.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a_||s===D.bY||u.c==="and"}else s=!1
if(s)return t}s=new B.au(e,new A.c1N(),B.y(e).i("au<1,i>")).a9(0," ")
if(A.LO(C.c.gE(e).c)!=null||C.c.gE(e).c==="iphone"||C.c.gE(e).c==="ps"||C.c.gE(e).c==="galaxy"||C.c.gE(e).c==="ipad")r=C.c.gE(e).c==="ps"?"playstation":C.c.gE(e).c
else r="number_name"
return B.c([A.oK(s,r)],x.U)},
$S:z+2}
A.c1J.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1K.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1L.prototype={
$1(d){return d.a!==D.a_},
$S:z+0}
A.c1M.prototype={
$1(d){return d.a===D.bY||d.c==="and"},
$S:z+0}
A.c1N.prototype={
$1(d){return d.b},
$S:z+4}
A.c2n.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.j1().j(0,t)||!this.b.j(0,t))return null
if(!(J.dh(this.a.b,new A.c2l(t))||A.LO(t)!=null))return null
t=this.c
w=C.b.W(C.b.a7(t.gbZ(),d.gbp()))
v=C.b.W(C.b.P(t.gbZ(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.alh)
return t},
$S:z+2}
A.c2l.prototype={
$1(d){return d.e&&A.Lx(d).j(0,this.a)},
$S:2}
A.c2M.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.as(p,q)
v=C.c.kL(e,new A.c2K())
if(w<2||w>30)return q
p=B.y(e).i("n<1>")
p=B.w(new B.n(e,new A.c2L(),p),p.i("u.E"))
p=B.c([new A.bx(D.a_,v.b,"",this.a.fg(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.al){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c2K.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2L.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c2N.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.c2O.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.as(t,u)
v=C.c.kL(e,new A.c2J())
return B.c([new A.bx(D.a_,v.b,"",this.a.fg(v,D.co)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c2J.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2P.prototype={
$1(d){var w,v
if(d.a===D.al){w=d.c
v=$.j1().j(0,w)
w=!v&&C.b.bL(w,"s")}else w=!1
return w},
$S:z+0}
A.c2Q.prototype={
$1(d){return J.q(B.a0(d.e.a),"eat")},
$S:z+3}
A.c28.prototype={
$1(d){return d.e},
$S:2}
A.c29.prototype={
$2(d,e){var w=null,v=d.b,u=B.bd(e,e.length-v[1].split(" ").length,w,B.y(e).c),t=new B.au(u,new A.c21(),u.$ti.i("au<aN.E,i>")).a9(0," ")
if($.j1().j(0,v[1])||C.c.B(e,new A.c22()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bx(D.dZ,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c21.prototype={
$1(d){return d.b},
$S:z+4}
A.c22.prototype={
$1(d){return d.a!==D.al},
$S:z+0}
A.c2a.prototype={
$2(d,e){return B.c([D.ale],x.U)},
$S:z+1}
A.c2h.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.b.F(C.b.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.au(e,new A.c2j(),B.y(e).i("au<1,i>")).a9(0," ")
s=t.length
if(s!==0){v=C.b.nk(w.toLowerCase(),t)
if(v>=0)t=C.b.P(w,v,v+s)}return new A.bx(D.dZ,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c2j.prototype={
$1(d){return d.b},
$S:z+4}
A.c24.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.b.oC(C.b.P(e,0,t.index)),r=C.b.a7(e,d.gbp()),q=B.b("\\d",!0,!1),p=q.b.test(s)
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
A.c26.prototype={
$2(d,e){var w=this.a
return w.bS(d,new A.c27(w,e,this.b,this.c))},
$S:1261}
A.c27.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gbZ(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.b.W(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbp()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.b.oC(q)
p.toString
if(C.b.bL(q,C.b.W(p)))if(A.LO(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.b.P(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.b.a7(r,d.gbp())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bx(D.dZ,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.c.gG(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c2b.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c2c.prototype={
$2(d,e){return B.c([new A.bx(D.dZ,C.c.gE(e).b,C.c.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c2d.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c1y.prototype={
$2(d,e){return C.c.b0(e,0,e.length-1)},
$S:z+1}
A.c1z.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.y(e).c
v=B.bd(e,0,B.d6(t,"count",x.S),w)
v=B.c([new A.bx(D.ft,new B.au(v,new A.c1x(),v.$ti.i("au<aN.E,i>")).a9(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.c.C(v,B.bd(e,t,u,w))
return v},
$S:z+2}
A.c1x.prototype={
$1(d){return d.b},
$S:z+4}
A.c1A.prototype={
$2(d,e){return B.c([new A.bx(D.ft,new B.au(e,new A.c1w(),B.y(e).i("au<1,i>")).a9(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c1w.prototype={
$1(d){return d.b},
$S:z+4}
A.c1B.prototype={
$2(d,e){return B.c([new A.bx(D.ft,"",C.c.B(e,new A.c1v())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c1v.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c0P.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c0Q.prototype={
$1(d){var w=d.a
return w===D.al||w===D.ft},
$S:z+0}
A.c0R.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c11.prototype={
$1(d){return d.glx()},
$S:z+4}
A.c12.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dZ)if(w!==D.bY)w=w===D.al&&$.j1().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c13.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c14.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c16.prototype={
$1(d){var w=d.a
if(w!==D.dY)w=w===D.ym&&!C.c.B(this.a,new A.c0O())
else w=!0
return w},
$S:z+0}
A.c0O.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c15.prototype={
$1(d){return d.a===D.bY},
$S:z+0}
A.c17.prototype={
$1(d){return!d.e},
$S:2}
A.c2y.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2z.prototype={
$1(d){var w=$.cRf()
return!w.b.test(d.c)},
$S:z+0}
A.c2A.prototype={
$1(d){return d.z!=null||d.a===D.dZ},
$S:z+0}
A.c2B.prototype={
$1(d){var w
if(d.a!==D.bY){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c0B.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:z+0}
A.c0C.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c0D.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dY)if(w!==D.bY)w=w===D.al&&$.j1().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c0F.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c0G.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c1I.prototype={
$1(d){return d==="and"||d==="&"?d:A.lh(d)},
$S:25}
A.c3d.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c3e.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c3f.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c32.prototype={
$1(d){return C.c.B(this.a,new A.c33(d))},
$S:17}
A.c33.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c34.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c3b(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.c.B(d,new A.c35())||C.c.B(e,new A.c36())?2.5:4)
else w=0
v=A.dK(d)
u=A.dK(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a2H()
s=C.c.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.c.B(v,new A.c37())
s=C.c.B(u,new A.c38())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a2H()
s=C.c.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.c.aV(t[q],new A.c39()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bY){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.c.b0(p,0,o))>0&&k.$1(C.c.dF(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aD(new B.n(d,new A.c3a(),B.y(d).i("n<1>")))
if(l!=null){t=$.cRl()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c3b.prototype={
$1(d){var w=A.uJ(d).length
return w+(J.dh(d,new A.c3c())?1:0)},
$S:z+17}
A.c3c.prototype={
$1(d){return d.z!=null||d.a===D.dZ},
$S:z+0}
A.c35.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c36.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c37.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c38.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c39.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c3a.prototype={
$1(d){return d.a!==D.bY},
$S:z+0}
A.c31.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bY){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.dZ)w=(q==null?null:q.a)!==D.bY
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bY||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a2H()
u=C.c.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a2H()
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
if(p)if(r){w=$.a2H()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dY&&q.a!==D.bY)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cRl()
w=C.c.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cRl()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c0N.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:194}
A.c1g.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c1h.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.c1i.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c1n.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c1o.prototype={
$1(d){return d.e},
$S:472}
A.c1p.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c1q.prototype={
$1(d){var w,v
if(!d.f){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.b.W(v)
w=v}else w=!1
return w},
$S:6}
A.c1r.prototype={
$1(d){return d.y},
$S:z+0}
A.c3j.prototype={
$1(d){return d.a!==D.bY},
$S:z+0}
A.c3k.prototype={
$1(d){return d.b},
$S:z+4}
A.c2w.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c3w.prototype={
$1(d){return C.b.b5("@",C.b.P(this.a,0,d)).gt(0)},
$S:26}
A.c3x.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbp()-1)].a},
$S:78}
A.c3z.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lh(w)}return w},
$S:78}
A.c3l.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c3m.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c3n.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c3o.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c3p.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bDX.prototype={
$1(d){return d.e},
$S:2}
A.bDk.prototype={
$2(d,e){return C.e.bs(Math.abs(d.a),Math.abs(e.a))},
$S:132}
A.bDl.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a6(w,100)===v},
$S:2}
A.bDm.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bDn.prototype={
$2(d,e){return C.e.bs(e.length,d.length)},
$S:60}
A.bDo.prototype={
$1(d){return d.a===this.a.b&&!d.f},
$S:6}
A.bDp.prototype={
$2(d,e){return C.e.bs(d.a,e.a)},
$S:1263}
A.bDB.prototype={
$1(d){return d.Q},
$S:z+0}
A.bDC.prototype={
$1(d){return d.dy},
$S:2}
A.bDD.prototype={
$1(d){return d.db!=null},
$S:2}
A.bDO.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bDP.prototype={
$1(d){return d.b},
$S:z+4}
A.bDQ.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bDR.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bDS.prototype={
$1(d){return d!==this.a},
$S:2}
A.bDT.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:2}
A.bDU.prototype={
$1(d){return!C.c.j(this.a.a,d)},
$S:2}
A.bDV.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bDE.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bDj.prototype={
$1(d){var w=$.cRf()
return!w.b.test(d.c)},
$S:z+0}
A.bCY.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bCZ.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.bD_.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bD9.prototype={
$1(d){return d.a===D.iU},
$S:z+0}
A.bDa.prototype={
$1(d){return d.a===D.iU},
$S:z+0}
A.bDb.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.bDc.prototype={
$1(d){return d.at},
$S:2}
A.bDd.prototype={
$1(d){return d.c},
$S:z+4}
A.bDe.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bDf.prototype={
$1(d){return A.lh(d.c)},
$S:z+4}
A.bDx.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bDy.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bFJ.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oK(w,w))}return v},
$S:z+1}
A.bFK.prototype={
$1(d){return!d.e&&A.Lx(d).j(0,this.a.b[1])},
$S:2}
A.bFL.prototype={
$1(d){return d.e},
$S:2}
A.bFW.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bG3.prototype={
$1(d){return d.dy},
$S:2}
A.bGb.prototype={
$1(d){var w=this.a.rH(d)
return w==null?null:B.aD(w.a)},
$S:133}
A.bGd.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.b.W(d)
return w.b.test(v)},
$S:3}
A.bGa.prototype={
$2(d,e){this.a.oT(d)
J.rj(d,e)
this.b.r.C(0,d)
return!0},
$S:1264}
A.bG4.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bG5.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bGc.prototype={
$1(d){return this.a.fg(this.b,this.c.me(d))},
$S:1265}
A.bG6.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bG7.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bo(w.b)},
$S:9}
A.bG8.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bG9.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bFM.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bFN.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bFO.prototype={
$1(d){return d.bo(Math.abs(d.a)+this.a)},
$S:9}
A.bFP.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bFQ.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bo(Math.abs(w)*v)},
$S:9}
A.bFR.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a.fg(this.b,D.co))},
$S:9}
A.bFS.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a4(w*this.a/100),u=this.b
if(u&&C.b.j(this.c,"tip"))d.go=v
d.bo(w+(u?v:-v))},
$S:9}
A.bFT.prototype={
$1(d){return d.bo(C.h.a4(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bFU.prototype={
$1(d){return d.bo(Math.abs(d.a)*this.a)},
$S:9}
A.bFV.prototype={
$1(d){return d.bo(this.a.$1(d))},
$S:9}
A.bFX.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bo(w)},
$S:9}
A.bFY.prototype={
$1(d){return d.bo(Math.abs(d.a)-this.a)},
$S:9}
A.bFZ.prototype={
$1(d){return Math.abs(d.a)===this.a.fg(this.b[0],this.c.me(d))},
$S:2}
A.bG_.prototype={
$1(d){return d.bo(this.a.fg(this.b[1],this.c.me(d)))},
$S:9}
A.bG0.prototype={
$1(d){return C.e.a6(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bG1.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bo(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bG2.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bo(this.a.fg(w,this.c.me(d)))},
$S:9}
A.bGF.prototype={
$1(d){var w,v=C.c.hR(this.a,d)
if(v<0||v>3)return null
w=D.OB[v]
return B.c([D.uZ,A.oK(w,w),D.FJ],x.U)},
$S:z+20}
A.bGx.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.dk(u)
u=this.a
A.a1X(w,u.d,!1)
t=w.a
t=B.a0(new B.n(t,new A.bGv(),B.y(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bGw(u,v))},
$S:z+2}
A.bGv.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.bGw.prototype={
$1(d){var w=this.a.gqY(),v=d.d
return C.e.a6(w.dq(B.ap(B.O(v),B.W(v),B.af(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bGy.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qP(v)
return w==null?null:this.b.$1(new A.bGu(w))},
$S:z+2}
A.bGu.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bGz.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bGA.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bGB.prototype={
$2(d,e){return this.a.length===2?D.dbL:D.cH4},
$S:z+1}
A.bGC.prototype={
$2(d,e){return B.c([e[0],e[1],D.FI],x.U)},
$S:z+1}
A.bGD.prototype={
$2(d,e){var w=this.a,v=C.c.hR(w,new A.bGt(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.OB[u]
return B.c([D.uZ,A.oK(w,w),D.FJ],x.U)},
$S:z+2}
A.bGt.prototype={
$1(d){return A.Lx(d).j(0,this.a.b[2])},
$S:2}
A.bGE.prototype={
$2(d,e){var w=C.c.hR(e,new A.bGs()),v=B.c([C.c.gE(e)],x.U)
C.c.C(v,C.c.dF(e,w))
v.push(D.FK)
C.c.C(v,C.c.b0(e,2,w))
return v},
$S:z+1}
A.bGs.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bFI.prototype={
$1(d){var w,v=d==null?null:this.a.rH(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.c.gV(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.c.gV(v.a):null},
$S:1266}
A.bFr.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFs.prototype={
$1(d){return d.bo(C.h.f2(Math.abs(d.a)/100)*100)},
$S:9}
A.bFt.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFA.prototype={
$1(d){return d.bo(d===this.a?this.b:this.c)},
$S:9}
A.bFB.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fg(this.b[0],this.c.me(d))
else w=!1
return w},
$S:2}
A.bFC.prototype={
$1(d){return d.bo(this.a.fg(this.b[1],this.c.me(d)))},
$S:9}
A.bFD.prototype={
$1(d){return d.bo(this.a.fg(this.b,this.c.me(d)))},
$S:9}
A.bFE.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bFF.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bFG.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bFH.prototype={
$1(d){return d.bo(Math.abs(d.a)*this.a)},
$S:9}
A.bFu.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bFv.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bo(Math.abs(w)+v)},
$S:9}
A.bFw.prototype={
$1(d){return d.bo(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bFx.prototype={
$1(d){return d.bo(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bFy.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bo(w)},
$S:9}
A.bFz.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bo(Math.abs(u)+w)},
$S:9}
A.bGe.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bGf.prototype={
$1(d){d.fB(this.a.a)
d.y=null
return d},
$S:9}
A.bGg.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bGk.prototype={
$1(d){return d.a===D.dY},
$S:z+0}
A.bGl.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGm.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bGn.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGo.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGp.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGq.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bGr.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bGh.prototype={
$2(d,e){return d+e.a},
$S:33}
A.bGi.prototype={
$1(d){var w
if(d!==C.c.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lh(w)}},
$S:9}
A.bGj.prototype={
$1(d){return d.bo(d===this.a?this.b:this.c)},
$S:9}
A.bGX.prototype={
$2(d,e){return new A.bx(D.a_,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bGY.prototype={
$1(d){var w=this.b.a,v=B.y(w).i("n<1>")
w=B.w(new B.n(w,new A.bGZ(),v),v.i("u.E"))
return this.a.fg(d,w)},
$S:z+22}
A.bGZ.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bGL.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bGM.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bGN.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.as(v,null)
return w>1&&!C.c.gG(e).f?B.c([this.a.$2(C.c.gE(e),this.b.$1(C.c.gE(e))*w)],x.U):null},
$S:z+2}
A.bGP.prototype={
$2(d,e){var w,v=this.a.$1(C.c.gE(e)),u=d.b,t=u[3]
t.toString
w=B.as(t,null)
t=C.c.gE(e)
return B.c([this.b.$2(t,C.h.a4(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bGQ.prototype={
$2(d,e){var w=B.y(e).i("n<1>"),v=B.w(new B.n(e,new A.bGK(),w),w.i("u.E")),u=this.a.$1(C.c.gE(v))-this.b.fg(C.c.gG(v),D.co)
return u>0?B.c([this.c.$2(C.c.gE(v),u)],x.U):null},
$S:z+2}
A.bGK.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGR.prototype={
$2(d,e){var w,v=B.y(e).i("n<1>"),u=B.w(new B.n(e,new A.bGJ(),v),v.i("u.E"))
v=d.b[2]
v.toString
w=B.as(v,null)
return w>1?B.c([this.a.$2(C.c.gE(u),this.b.$1(C.c.gE(u))*w)],x.U):null},
$S:z+2}
A.bGJ.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGS.prototype={
$2(d,e){var w=C.c.kL(e,new A.bGI()),v=C.c.gE(e),u=this.b.fg(C.c.gE(e),D.co),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.as(t,null))],x.U)
if(w===C.c.gE(e))t.push(w)
return t},
$S:z+1}
A.bGI.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGT.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.as(p,null)
p=!0
if(w>=2)if(!C.c.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.c.kL(e,new A.bGH())
if(u!==C.c.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.c.b0(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.al){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bGH.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGU.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGV.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.c.kL(e,new A.bGG())
return B.c([],x.U)},
$S:z+2}
A.bGG.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGW.prototype={
$2(d,e){var w=this,v=w.a.$1(C.c.gE(e))-w.b.fg(w.c,D.co)
return v>0?B.c([w.d.$2(C.c.gE(e),v)],x.U):null},
$S:z+2}
A.bGO.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aHq.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHr.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.aHx.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aHk.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aHl(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.b.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.b.bL(s," account"))j.$2(C.b.P(s,0,s.length-8),t)
r=C.c.gE(s.split(" "))
if(B.es(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.es(s," ",0)&&s.length>6)j.$2(C.b.P(s,0,3)+" "+C.b.a7(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cz_[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.b.c0(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.c.B(l,new A.aHi(q))){for(o=J.Z(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.c.cw(k,new A.aHj())
return k},
$S:473}
A.aHl.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:259}
A.aHi.prototype={
$1(d){return J.dh(this.a.a,new A.aHh(d))},
$S:3}
A.aHh.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.b.ac(w,d)},
$S:3}
A.aHj.prototype={
$2(d,e){return C.e.bs(e.a.length,d.a.length)},
$S:474}
A.aHs.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aHt.prototype={
$1(d){return d.d},
$S:12}
A.aHm.prototype={
$1(d){return d.a==="cash"},
$S:475}
A.aHy.prototype={
$1(d){return d.a==="savings"},
$S:475}
A.aHz.prototype={
$1(d){return!d.d},
$S:12}
A.aHv.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aHw.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.LO(u.b)!=null&&!D.eDG.j(0,u.b),s=this.b,r=C.b.oC(C.b.P(s.gbZ(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.b.a7(s.gbZ(),d.gbp())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bx(D.ym,new B.au(e,new A.aHu(),B.y(e).i("au<1,i>")).a9(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aHu.prototype={
$1(d){return d.b},
$S:z+4}
A.aHn.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.aHo.prototype={
$1(d){return d.c},
$S:z+4}
A.aHp.prototype={
$1(d){return!d.f&&A.xp(d.b)===A.xp(this.a.c)},
$S:6}
A.aHf.prototype={
$1(d){var w=$.dg5()
return!w.b.test(d.c)},
$S:z+0}
A.aHg.prototype={
$1(d){return d.b},
$S:z+4}
A.bSD.prototype={
$1(d){return d.length!==0},
$S:3}
A.bVK.prototype={
$1(d){return!C.b.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bVs.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bWF.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.b.W(B.E(d,w," "))},
$S:25}
A.bWE.prototype={
$1(d){return this.a.$1(C.b.F(A.E0(d),$.d0B(),""))},
$S:25}
A.bWD.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bD(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.aq(w,2)
else{v=v[0]
v.toString}return v},
$S:1270}
A.bVL.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bVM.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bVN.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bVO.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bVP.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bVQ.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bVR.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bW1.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bWc.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bWn.prototype={
$1(d){var w=$.d0p(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bWy.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWz.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWA.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bWB.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWC.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bVS.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bVT.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bVU.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bD(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bD(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.b.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bVV.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bVW.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bVX.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bD(u)
w=v[2]
w.toString
if(u>A.iK(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bVY.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bD(u)
w=v[1]
w.toString
if(u<A.bD(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bVZ.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bD(u)
w=v[1]
w.toString
if(u<A.bD(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bW_.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bW0.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bW2.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bW3.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dK(A.dk(v).a).length!==0){v=w[2]
v.toString
v=A.dK(A.dk(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bW4.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bW5.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bW6.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bW7.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bW8.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bW9.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bWa.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bWb.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bWd.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bWe.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bD(u)
w=v[1]
w.toString
if(u>A.bD(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bWf.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bWg.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bWh.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWi.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bWj.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bWk.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bWl.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bWm.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bWo.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bWp.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bWq.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bWr.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.aq(A.bD(w)/2,2)},
$S:0}
A.bWs.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bWt.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bWu.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bWv.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bWw.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWx.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.aq(A.bD(w)/2,2)},
$S:0}
A.bVJ.prototype={
$2(d,e){return d+" "+C.h.aq(e,2)},
$S:1271}
A.bVI.prototype={
$1(d){var w=this.a
return w.gSf().j(0,d)?w.j5(d):null},
$S:78}
A.bVt.prototype={
$1(d){return C.b.W(d).length!==0},
$S:3}
A.bVH.prototype={
$2(d,e){var w
d.db=null
d.db=d.aT()
d.bo(e)
w=this.a
w.bd=w.bf=w.bT=""
return new B.I(this.b,C.j,B.aK([d],x.a))},
$S:1272}
A.bVu.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bVv.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bVx.prototype={
$1(d){return!d.e},
$S:2}
A.bVy.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bVz.prototype={
$1(d){return d.b===C.c.gE(this.a)+d.a},
$S:464}
A.bVA.prototype={
$1(d){return d.b.test(this.a)},
$S:85}
A.bVF.prototype={
$1(d){var w=this.a
return B.aD(new B.n(w,new A.bVG(C.b.W(d).toLowerCase()),B.y(w).i("n<1>")))},
$S:133}
A.bVG.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.c.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bVB.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bVC.prototype={
$1(d){return d.y!=null},
$S:2}
A.bVD.prototype={
$1(d){return d.y},
$S:1273}
A.bVE.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bVw.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bXk.prototype={
$1(d){return d.b.test(this.a)},
$S:85}
A.bXt.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.bXu.prototype={
$1(d){return d.a},
$S:1274}
A.bXv.prototype={
$2(d,e){return e},
$S:23}
A.bWK.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bX5.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dc(B.E(d,w,""))
return w==null?0:w},
$S:73}
A.bWN.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bWO.prototype={
$1(d){return d<J.aE(this.a)},
$S:17}
A.bWP.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.bWY.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bWL.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.Z(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1275}
A.bWM.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aT()
e.$1(u)}w=this.a
w.bd=w.bf=w.bT=""
return new B.I(this.b,C.j,B.bv(d,x.a))},
$S:1276}
A.bWZ.prototype={
$1(d){return d.d=this.a},
$S:9}
A.bX_.prototype={
$1(d){return d.e},
$S:2}
A.bX0.prototype={
$1(d){return d.fB(this.a)},
$S:9}
A.bX1.prototype={
$1(d){return d.e=!1},
$S:9}
A.bX2.prototype={
$1(d){return d.bo(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.bX3.prototype={
$1(d){return d.bo(this.a)},
$S:9}
A.bX6.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.c.h1(w)
return C.c.hp(w)},
$S:39}
A.bX4.prototype={
$1(d){var w=this.a
return d.bo((C.e.S(w,10)*10+C.e.a6(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.bWQ.prototype={
$1(d){return d.bo(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.bWR.prototype={
$1(d){return d.fB(this.a)},
$S:9}
A.bWS.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lh(w)},
$S:9}
A.bWT.prototype={
$1(d){return d.e=!1},
$S:9}
A.bWU.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.bWV.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.E1(d,w)===Math.abs(d.a)}return w},
$S:2}
A.bWW.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bWX.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXy.prototype={
$1(d){return C.c.B(this.a,new A.bXz(d))},
$S:3}
A.bXz.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.bXw.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXx.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bXp.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.bXq.prototype={
$1(d){return d.e},
$S:2}
A.bXr.prototype={
$1(d){return d.a===0},
$S:z+3}
A.bXs.prototype={
$1(d){return d.e},
$S:2}
A.bX7.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bh(this.a,0,x.a),v=J.Z(w.a),w=w.b,u=new B.bO(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aV())
r=s.a
q=s.b
p.push(A.B_(q,t.iO[r])?q:t.iO[r])}return p},
$S:228}
A.bX8.prototype={
$1(d){return A.OC(d,this.a)},
$S:2}
A.bX9.prototype={
$1(d){return d.e},
$S:2}
A.bXa.prototype={
$1(d){return A.OC(d,this.a)},
$S:2}
A.bXl.prototype={
$1(d){return d.length>2},
$S:3}
A.bXm.prototype={
$1(d){var w=this.a
return C.c.B(C.b.c0(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gbb(w))},
$S:2}
A.bXn.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bXo.prototype={
$1(d){return d.e},
$S:2}
A.bXi.prototype={
$1(d){return C.b.W(C.b.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:25}
A.bXj.prototype={
$1(d){return d.length!==0},
$S:3}
A.bXh.prototype={
$1(d){return C.c.B(this.a,new A.bXg(d))},
$S:3}
A.bXg.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.bXc.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.ap(B.O(v),B.W(v),B.af(v),0,0,0,0)}d.bo(C.h.a4(e/f))
v=B.ap(B.O(u),B.W(u)+f,B.af(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f8(C.aD,1,u,v,w===!0)},
$S:1277}
A.bXb.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bXf.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aT()
v.bo(Math.abs(v.a)*d)
w=this.b
w.bd=w.bf=w.bT=""
return new B.I(this.c,C.j,B.aK([v],x.a))},
$S:445}
A.bXd.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXe.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c5x.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c5y.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.b.W(u))
return" "},
$S:0}
A.c4A.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4B.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4C.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c4N.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4Y.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c58.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c5j.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.b.bL(v,"off")){v=B.b("\\d",!1,!1)
w=C.b.P(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c5s.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c5t.prototype={
$1(d){var w=this.a,v=w.y,u=D.kz.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c5u.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c5v.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4D.prototype={
$1(d){},
$S:10}
A.c4E.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4F.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4G.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4H.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bD(C.b.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4I.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4J.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4K.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4L.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4M.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4O.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4P.prototype={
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
A.c4Q.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c4R.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c4S.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4T.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iK(C.b.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c4U.prototype={
$1(d){},
$S:10}
A.c4V.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4W.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4X.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bD(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4Z.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iK(C.b.W(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bD(C.b.F(q,B.b(s,!1,!1),""))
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
t.a.d=A.bD(C.b.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bD(C.b.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bD(C.b.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c5_.prototype={
$1(d){},
$S:10}
A.c50.prototype={
$1(d){},
$S:10}
A.c51.prototype={
$1(d){},
$S:10}
A.c52.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c53.prototype={
$1(d){},
$S:10}
A.c54.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c55.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c56.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c57.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c59.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bD(C.b.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c5a.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bD(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c5b.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kz.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c5c.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iK(C.b.W(v))+1
w.Q=!0},
$S:10}
A.c5d.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c5e.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.b.c0(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c4z(),B.y(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c4z.prototype={
$1(d){return!D.eAx.j(0,d)},
$S:3}
A.c5f.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c5g.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iK(C.b.W(w))},
$S:10}
A.c5h.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c5i.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iK(C.b.W(w))}},
$S:10}
A.c5k.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iK(C.b.W(w))}},
$S:10}
A.c5l.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iK(C.b.W(v))+1}return w.z=v},
$S:10}
A.c5m.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c5n.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iK(C.b.W(v))+1}return w.z=v},
$S:10}
A.c5o.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c5p.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c5q.prototype={
$1(d){},
$S:10}
A.c5r.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c5w.prototype={
$1(d){return A.ji(this.a,C.h.aq(d,d===C.h.ie(d)?0:2))},
$S:4}
A.aHC.prototype={
$1(d){var w=d.a
if(w!==D.bY)w=w===D.al&&$.j1().j(0,d.c)&&w!==D.a_
else w=!0
return w},
$S:z+0}
A.aHN.prototype={
$1(d){return d.b},
$S:z+4}
A.aHO.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHP.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aIz.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIA.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aIB.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aIb.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:33}
A.aIc.prototype={
$1(d){return d===C.c.gG(this.a)&&!d.e},
$S:2}
A.aIe.prototype={
$1(d){return d.b.test(this.a)},
$S:85}
A.aIf.prototype={
$1(d){return J.dh(this.a.a,new A.aId(d))},
$S:2}
A.aId.prototype={
$1(d){return A.B_(this.a,d)},
$S:2}
A.aIg.prototype={
$1(d){var w=this.a
return C.c.B(B.c(d.c.toLowerCase().split(" "),x.s),w.gbb(w))},
$S:2}
A.aHQ.prototype={
$1(d){return A.B_(d,this.a)},
$S:2}
A.aHR.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:85}
A.aHS.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.dk(t).a
if(w.length!==1||C.c.gV(w).a!==D.a_){u=u[0]
u.toString
return u}v=C.c.gV(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.aq(v.d/100,2):v.e)},
$S:0}
A.aHT.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aHU.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aIi.prototype={
$1(d){return d>=this.a||!J.cl(this.b,d).e},
$S:17}
A.aIv.prototype={
$1(d){var w=this.a
w.bd=w.bf=""
return new B.I(this.b,C.j,d)},
$S:1279}
A.aIj.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIk.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aIw.prototype={
$1(d){var w=A.dk(d).a,v=B.y(w)
return B.a0(new B.eh(new B.n(w,new A.aIx(),v.i("n<1>")),new A.aIy(),v.i("eh<1,v>")))},
$S:227}
A.aIx.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIy.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aIn.prototype={
$1(d){return J.cl(this.a,d)},
$S:1280}
A.aIo.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aIp.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIq.prototype={
$2(d,e){return d-Math.abs(J.cl(this.a,e).a)},
$S:23}
A.aIr.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aIh.prototype={
$1(d){return Math.abs(J.cl(this.a.a,d).a)},
$S:26}
A.aIs.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIt.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIu.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:23}
A.aIl.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:23}
A.aIm.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:23}
A.aHD.prototype={
$1(d){return A.B_(d.b,this.a.dZ[d.a])},
$S:28}
A.aHE.prototype={
$1(d){return A.B_(d,this.a)},
$S:2}
A.aHF.prototype={
$1(d){return A.B_(d.b,this.a.dh[d.a])},
$S:28}
A.aHG.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aHH.prototype={
$1(d){return d.dy},
$S:2}
A.aHI.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aHJ.prototype={
$1(d){return d.dy},
$S:2}
A.aHK.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHL.prototype={
$1(d){return A.OC(d,this.a)},
$S:2}
A.aHM.prototype={
$1(d){return A.B_(d,this.a)},
$S:2}
A.aHB.prototype={
$1(d){var w
if(d.a===D.al){w=$.j1().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aHW.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHX.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bY)w=w===D.al&&$.j1().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aHY.prototype={
$1(d){return d.e},
$S:2}
A.aI3.prototype={
$1(d){return d.e},
$S:2}
A.aI4.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aI5.prototype={
$1(d){return d.e},
$S:2}
A.aI6.prototype={
$1(d){return d.e},
$S:2}
A.aI7.prototype={
$1(d){return d.dy},
$S:2}
A.aHV.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bh(d,0,x.a),v=J.Z(w.a),w=w.b,u=new B.bO(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.aV())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:127}
A.aI8.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aI9.prototype={
$1(d){return d.e},
$S:2}
A.aIa.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.OC(d,w.a)||A.OC(d,w.b)}else w=!1
return w},
$S:2}
A.aHZ.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aI_.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aI0.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aI1.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bY)w=w===D.al&&$.j1().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aI2.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cyV.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aF7.prototype={
$1(d){return d.glx()},
$S:z+4}
A.aF5.prototype={
$1(d){return d>=this.a.b.index},
$S:17}
A.aF6.prototype={
$2(d,e){return d+e.glx().length+1},
$S:z+26}
A.cuX.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zp.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fA.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fA.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:477}
A.cuW.prototype={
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
A.cyZ.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.E(v,d,e)},
$S:165}
A.cz_.prototype={
$1(d){return D.fA.ab(d)||D.zp.ab(d)||d==="hundred"},
$S:3}
A.cwa.prototype={
$1(d){return new A.bx(D.a_,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cvW.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:39}
A.cw4.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a_}else w=!1
return w},
$S:17}
A.cvV.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cyX.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cyY(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cyY.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.b.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.b.bz(r,":")
p=C.b.P(r,0,q).split("=")
o=B.c([],t)
for(n=C.b.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oL(o,B.cF(C.b.W(p[1])),e)
for(o=C.b.a7(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.b.W(o[l])
if(m.length!==0)u.cI(m,new A.cyW(j))}}},
$S:417}
A.cyW.prototype={
$0(){return this.a},
$S:z+29}
A.cyP.prototype={
$2(d,e){return C.b.b5(" ",e).gt(0)+1>d?C.b.b5(" ",e).gt(0)+1:d},
$S:187};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"ddy","dXe",30)
w(A,"eds","eaP",6)
v(A.Gk.prototype,"gH4","cT",23)
w(A,"edu","e4l",6)
w(A,"edt","e4j",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iP,[A.cyi,A.cyK,A.cyp,A.cyI,A.cyG,A.cyH,A.csS,A.csX,A.ct1,A.cr0,A.csJ,A.ct0,A.cyM,A.cyN,A.cyO,A.aGc,A.aGo,A.aGp,A.aGq,A.aGf,A.aGg,A.aGh,A.aGi,A.aGj,A.aGk,A.aGm,A.aGn,A.aGl,A.aGd,A.aGe,A.cyQ,A.cyR,A.cyS,A.cyT,A.cyU,A.aGz,A.aGA,A.aGG,A.aGB,A.aGC,A.aGD,A.aGE,A.aGF,A.aGw,A.aGx,A.aGy,A.aGt,A.aGu,A.c3_,A.c2Y,A.c2Z,A.c30,A.c2U,A.c2V,A.c2T,A.c2R,A.c2W,A.c2X,A.c2S,A.c3M,A.c3N,A.c3B,A.c3C,A.c3G,A.c3I,A.c1G,A.c1H,A.c3P,A.c3Q,A.c3R,A.c3S,A.c3T,A.c0x,A.c0y,A.c1O,A.c1J,A.c1K,A.c1L,A.c1M,A.c1N,A.c2l,A.c2K,A.c2L,A.c2J,A.c2P,A.c2Q,A.c28,A.c21,A.c22,A.c2h,A.c2j,A.c1x,A.c1w,A.c1v,A.c0P,A.c0Q,A.c0R,A.c11,A.c12,A.c13,A.c14,A.c16,A.c0O,A.c15,A.c17,A.c2y,A.c2z,A.c2A,A.c2B,A.c0B,A.c0C,A.c0D,A.c0F,A.c0G,A.c1I,A.c3d,A.c3e,A.c3f,A.c32,A.c33,A.c3b,A.c3c,A.c35,A.c36,A.c37,A.c38,A.c39,A.c3a,A.c31,A.c0N,A.c1g,A.c1h,A.c1i,A.c1n,A.c1o,A.c1p,A.c1q,A.c1r,A.c3j,A.c3k,A.c2w,A.c3w,A.c3x,A.c3z,A.c3l,A.c3m,A.c3n,A.c3o,A.c3p,A.bDX,A.bDl,A.bDm,A.bDo,A.bDB,A.bDC,A.bDD,A.bDO,A.bDP,A.bDQ,A.bDR,A.bDS,A.bDT,A.bDU,A.bDV,A.bDE,A.bDj,A.bCY,A.bCZ,A.bD_,A.bD9,A.bDa,A.bDb,A.bDc,A.bDd,A.bDe,A.bDf,A.bDx,A.bDy,A.bFK,A.bFL,A.bFW,A.bG3,A.bGb,A.bGd,A.bG4,A.bG5,A.bGc,A.bG6,A.bG7,A.bG8,A.bG9,A.bFM,A.bFN,A.bFO,A.bFP,A.bFQ,A.bFR,A.bFS,A.bFT,A.bFU,A.bFV,A.bFX,A.bFY,A.bFZ,A.bG_,A.bG0,A.bG1,A.bG2,A.bGF,A.bGv,A.bGw,A.bGu,A.bGz,A.bGA,A.bGt,A.bGs,A.bFI,A.bFr,A.bFs,A.bFt,A.bFA,A.bFB,A.bFC,A.bFD,A.bFE,A.bFG,A.bFH,A.bFu,A.bFv,A.bFw,A.bFx,A.bFy,A.bFz,A.bGe,A.bGf,A.bGg,A.bGk,A.bGl,A.bGm,A.bGn,A.bGo,A.bGp,A.bGq,A.bGr,A.bGi,A.bGj,A.bGY,A.bGZ,A.bGK,A.bGJ,A.bGI,A.bGH,A.bGU,A.bGG,A.aHq,A.aHr,A.aHx,A.aHi,A.aHh,A.aHs,A.aHt,A.aHm,A.aHy,A.aHz,A.aHv,A.aHu,A.aHn,A.aHo,A.aHp,A.aHf,A.aHg,A.bSD,A.bVK,A.bVs,A.bWF,A.bWE,A.bVL,A.bVM,A.bVN,A.bVO,A.bVP,A.bVQ,A.bVR,A.bW1,A.bWc,A.bWn,A.bWy,A.bWz,A.bWA,A.bWB,A.bWC,A.bVS,A.bVT,A.bVU,A.bVV,A.bVW,A.bVX,A.bVY,A.bVZ,A.bW_,A.bW0,A.bW2,A.bW3,A.bW4,A.bW5,A.bW6,A.bW7,A.bW8,A.bW9,A.bWa,A.bWb,A.bWd,A.bWe,A.bWf,A.bWg,A.bWh,A.bWi,A.bWj,A.bWk,A.bWl,A.bWm,A.bWo,A.bWp,A.bWq,A.bWr,A.bWs,A.bWt,A.bWu,A.bWv,A.bWw,A.bWx,A.bVI,A.bVt,A.bVu,A.bVv,A.bVx,A.bVy,A.bVz,A.bVA,A.bVF,A.bVG,A.bVB,A.bVC,A.bVD,A.bVE,A.bXk,A.bXt,A.bXu,A.bWK,A.bX5,A.bWN,A.bWO,A.bWY,A.bWL,A.bWZ,A.bX_,A.bX0,A.bX1,A.bX2,A.bX3,A.bX6,A.bX4,A.bWQ,A.bWR,A.bWS,A.bWT,A.bWU,A.bWV,A.bWW,A.bWX,A.bXy,A.bXz,A.bXw,A.bXx,A.bXp,A.bXq,A.bXr,A.bXs,A.bX8,A.bX9,A.bXa,A.bXl,A.bXm,A.bXn,A.bXo,A.bXi,A.bXj,A.bXh,A.bXg,A.bXc,A.bXb,A.bXf,A.bXd,A.bXe,A.c5x,A.c5y,A.c4A,A.c4B,A.c4C,A.c4N,A.c4Y,A.c58,A.c5j,A.c5s,A.c5t,A.c5u,A.c5v,A.c4D,A.c4E,A.c4F,A.c4G,A.c4H,A.c4I,A.c4J,A.c4K,A.c4L,A.c4M,A.c4O,A.c4P,A.c4Q,A.c4R,A.c4S,A.c4T,A.c4U,A.c4V,A.c4W,A.c4X,A.c4Z,A.c5_,A.c50,A.c51,A.c52,A.c53,A.c54,A.c55,A.c56,A.c57,A.c59,A.c5a,A.c5b,A.c5c,A.c5d,A.c5e,A.c4z,A.c5f,A.c5g,A.c5h,A.c5i,A.c5k,A.c5l,A.c5m,A.c5n,A.c5o,A.c5p,A.c5q,A.c5r,A.c5w,A.aHC,A.aHN,A.aHO,A.aIz,A.aIA,A.aIB,A.aIc,A.aIe,A.aIf,A.aId,A.aIg,A.aHQ,A.aHR,A.aHS,A.aHT,A.aHU,A.aIi,A.aIv,A.aIj,A.aIk,A.aIw,A.aIx,A.aIy,A.aIn,A.aIo,A.aIp,A.aIr,A.aIh,A.aIs,A.aIt,A.aHD,A.aHE,A.aHF,A.aHG,A.aHH,A.aHI,A.aHJ,A.aHK,A.aHL,A.aHM,A.aHB,A.aHW,A.aHX,A.aHY,A.aI3,A.aI4,A.aI5,A.aI6,A.aI7,A.aHV,A.aI8,A.aI9,A.aIa,A.aHZ,A.aI_,A.aI0,A.aI1,A.aI2,A.cyV,A.aF7,A.aF5,A.cz_,A.cwa,A.cvW,A.cw4,A.cvV])
w(B.ld,[A.cyJ,A.cyj,A.cyk,A.cyl,A.cyw,A.cyz,A.cyA,A.cyB,A.cyC,A.cyD,A.cyE,A.cyF,A.cym,A.cyn,A.cyo,A.cyq,A.cyr,A.cys,A.cyt,A.cyu,A.cyv,A.cyx,A.cyy,A.ct7,A.crd,A.cre,A.crf,A.crq,A.crB,A.crM,A.crX,A.cs7,A.csi,A.cst,A.csD,A.crg,A.cr_,A.crh,A.cri,A.cqZ,A.csE,A.crj,A.crk,A.crl,A.aGs,A.aGv,A.c3J,A.c1Q,A.c1R,A.c1S,A.c1U,A.c1V,A.c1W,A.c1X,A.c2n,A.c2M,A.c2N,A.c2O,A.c29,A.c2a,A.c24,A.c26,A.c27,A.c2b,A.c2c,A.c2d,A.c1y,A.c1z,A.c1A,A.c1B,A.c34,A.bDk,A.bDn,A.bDp,A.bFJ,A.bGa,A.bGx,A.bGy,A.bGB,A.bGC,A.bGD,A.bGE,A.bFF,A.bGh,A.bGX,A.bGL,A.bGM,A.bGN,A.bGP,A.bGQ,A.bGR,A.bGS,A.bGT,A.bGV,A.bGW,A.bGO,A.aHl,A.aHj,A.aHw,A.bWD,A.bVJ,A.bVH,A.bVw,A.bXv,A.bWP,A.bWM,A.aHP,A.aIb,A.aIq,A.aIu,A.aIl,A.aIm,A.aF6,A.cyZ,A.cyY,A.cyP])
w(B.at,[A.q6,A.DR,A.aGb,A.aGr,A.aqx,A.kv,A.zf,A.c4y,A.bx,A.q4,A.oL])
w(B.mL,[A.cma,A.aHk,A.bX7,A.cuX,A.cuW,A.cyX,A.cyW])
v(A.Gk,E.qh)
v(A.OB,E.pi)
v(A.t3,B.wh)})()
B.u3(b.typeUniverse,JSON.parse('{"Gk":{"qh":[]},"OB":{"pi":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))"}
var x=(function rtii(){var w=B.a7
return{w:w("X<i,i>"),I:w("X<i,l>"),M:w("a3<i>"),F:w("bx"),e:w("oL"),U:w("F<bx>"),k:w("F<q6>"),g:w("F<z<bx>>"),R:w("F<aM>"),O:w("F<cd>"),l:w("F<+(d5,i)>"),o:w("F<+(i,cd)>"),m:w("F<+(i,l)>"),c:w("F<+(v,z<l>)>"),f:w("F<+(l,i)>"),A:w("F<+(l,l,aM)>"),s:w("F<i>"),u:w("F<r>"),t:w("F<l>"),q:w("F<i?>"),B:w("qh"),v:w("bH<i,wk>"),C:w("au<i,i>"),X:w("hZ<i>"),a:w("aM"),d:w("cC"),N:w("i"),i:w("n<aM>"),p:w("n<cd>"),D:w("io<i>"),V:w("v"),S:w("l"),T:w("i?"),H:w("ek")}})();(function constants(){var w=a.makeConstList
D.al=new A.t3(0,"word")
D.ale=new A.bx(D.al,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bY=new A.t3(2,"sep")
D.FH=new A.bx(D.bY,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uZ=new A.bx(D.al,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.FI=new A.bx(D.al,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.alg=new A.bx(D.al,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.ft=new A.t3(3,"fix")
D.alh=new A.bx(D.ft,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.FJ=new A.bx(D.al,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.ali=new A.bx(D.al,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.FK=new A.bx(D.al,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.alj=new A.bx(D.al,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a_=new A.t3(1,"num")
D.dY=new A.t3(4,"date")
D.iU=new A.t3(5,"rhythm")
D.ym=new A.t3(6,"pot")
D.dZ=new A.t3(7,"cat")
D.cMJ=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cKa=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.euL=new B.aQ("account_balance_rounded",D.cMJ,D.cKa)
D.cZ0=w(["bargeld","bar","cash","wallet"],x.s)
D.cBx=w(["cash","wallet","cash wallet","in hand"],x.s)
D.evC=new B.aQ("mdi_cash",D.cZ0,D.cBx)
D.d0c=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cS_=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.evb=new B.aQ("",D.d0c,D.cS_)
D.cYG=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.euE=new B.aQ("",K.mp,D.cYG)
D.cyL=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.cub=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.ev7=new B.aQ("",D.cyL,D.cub)
D.dca=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cTI=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.evj=new B.aQ("",D.dca,D.cTI)
D.cz_=w([D.euL,D.evC,D.evb,D.euE,D.ev7,D.evj],B.a7("F<+(i,z<i>,z<i>)>"))
D.alf=new A.bx(D.al,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cH4=w([D.uZ,D.alf,D.FI],x.U)
D.co=w([],x.U)
D.OB=w(["first","second","third","fourth"],x.s)
D.alk=new A.bx(D.al,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dbL=w([D.alk],x.U)
D.dJT={half:0,third:1,quarter:2,fifth:3}
D.kz=new B.X(D.dJT,[2,3,4,5],x.I)
D.dMY={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dBP=new B.X(D.dMY,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.w)
D.dJ5={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fA=new B.X(D.dJ5,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dL5={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dCy=new B.X(D.dL5,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.w)
D.dNr={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hg=new B.X(D.dNr,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dJ0={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zp=new B.X(D.dJ0,[20,30,40,40,50,60,70,80,90],x.I)
D.dMM={two:0,three:1}
D.dCQ=new B.X(D.dMM,[2,3],x.I)
D.dIW={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dEk=new B.X(D.dIW,[10,15,20,30,40,50,10,5,100],x.I)
D.dLE={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.Wx=new B.X(D.dLE,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dI5={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dEK=new B.X(D.dI5,["Lidl","Target","Shell","Subway","Asda"],x.w)
D.dLS={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.WE=new B.X(D.dLS,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dJi={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zu=new B.X(D.dJi,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.w)
D.dHv={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kE=new B.X(D.dHv,[1,2,3,4,5,6,7],x.I)
D.dI0={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qt=new B.X(D.dI0,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dMl={h:0,t:1,q:2,fo:3,fi:4}
D.WK=new B.X(D.dMl,[2,3,4,4,5],x.I)
D.dJy={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dF8=new B.X(D.dJy,[G.kY,G.kZ,G.kX,G.f9,G.kW,G.kV,G.l_,G.f9],B.a7("X<i,+(e5,l)>"))
D.dJ1={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.WN=new B.X(D.dJ1,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dKN={two:0,three:1,four:2}
D.dFj=new B.X(D.dKN,[2,3,4],x.I)
D.dZ7=new B.d("every month","")
D.dZe=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e43=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.e5Z=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.e66=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.e7t=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.e8b=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.e8z=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.ebw=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.ecM=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.efx=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.efC=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.egv=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.egz=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.eib=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eiw=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eje=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.ejU=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.ent=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.esA=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.etA=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dLj={"":0,and:1,my:2,the:3}
D.eAx=new B.a3(D.dLj,4,x.M)
D.dMu={it:0,that:1,this:2,one:3,first:4,second:5}
D.eAA=new B.a3(D.dMu,6,x.M)
D.dLz={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eAG=new B.a3(D.dLz,14,B.a7("a3<at?>"))
D.dMA={savings:0,gov:1}
D.eB2=new B.a3(D.dMA,2,x.M)
D.dJh={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eBf=new B.a3(D.dJh,11,x.M)
D.dJt={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eC5=new B.a3(D.dJt,7,x.M)
D.dIS={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eCk=new B.a3(D.dIS,35,x.M)
D.eCK=new B.eG([5,10,20,50,100,200],B.a7("eG<l>"))
D.dIz={says:0,said:1,thinks:2,remembers:3}
D.eDs=new B.a3(D.dIz,4,x.M)
D.dIb={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eDz=new B.a3(D.dIb,30,x.M)
D.dN4={cash:0,paypal:1,savings:2}
D.eDG=new B.a3(D.dN4,3,x.M)
D.dMy={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eDO=new B.a3(D.dMy,11,x.M)})();(function staticFields(){$.e9u=B.D(x.N,B.a7("oL?"))
$.ddw=!1
$.wo=!1
$.cW2=!1
$.d9Z=B.D(x.N,B.a7("d5"))
$.dXv=B.aK(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eVX","axy",()=>{var v=D.hg.gck()
return"(?:"+v.a9(v,"|")+")"})
w($,"eVx","dLZ",()=>{var v,u,t,s=B.c([],B.a7("F<bB<i,oL>>"))
for(v=$.F1().gdr(),v=v.gI(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.b.j(t," "))s.push(u)}return s})
w($,"eSr","cRq",()=>{var v=B.a7("F<DR>")
return B.bs(["pets",B.c([A.nn("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nn("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nn("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nn("Birds","birds?|v\xf6gel","bird"),A.nn("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nn("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.c([A.nn("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nn("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nn("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nn("Parking","parking|parken","park")],v),"transit",B.c([A.nn("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nn("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.nn("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nn("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nn("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a7("z<DR>"))})
w($,"eP7","dGu",()=>{var v,u,t=B.c([],x.l)
for(v=D.dBP.gdr(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"eYC","dOG",()=>{var v,u,t=B.c([],x.l)
for(v=D.dEK.gdr(),v=v.gI(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"f_g","dQ8",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"f14","dRN",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"ePY","dHg",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eTm","dKb",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"eWA","dMN",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"eX8","dNi",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"ej3","awS",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.d20().gdr().gI(0);v.k();){u=v.gu()
t=u.a
if(!$.awT().ab(t)&&!D.zu.ab(t)&&t!=="bucks")r.p(0,t,u.b)}r.p(0,"franc",s)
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
w($,"ej7","awT",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.d20().gdr().gI(0);v.k();){u=v.gu()
t=u.a
if(C.b.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.p(0,t,u.b)}return s})
w($,"ej_","awR",()=>{var v=B.d5x(D.zu.gck(),!0,x.N)
C.c.C(v,$.awS().gck())
return A.cSS(v)})
w($,"ej6","cYO",()=>A.xq("(?<![a-z])("+A.cSS($.awT().gck())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eiZ","dfX",()=>A.xq("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cSS($.awT().gck())+")(?!\\d)"))
w($,"ej5","dg1",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"ej8","cYP",()=>{var v=$.awR()
return A.xq("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"ej1","dfZ",()=>A.xq("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"ej2","dg_",()=>A.xq("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"ej9","dg2",()=>A.xq("^\\s+(?:of\\s)"))
w($,"ej0","dfY",()=>A.xq("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.awR()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"ej4","dg0",()=>A.xq("^\\W*("+$.awR()+")\\s(\\d\\d)\\W*$"))
w($,"ejb","dg4",()=>{var v=D.qt.gck()
return v.a9(v,"|")})
w($,"eja","dg3",()=>{var v=$.dg4()
return A.xq("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.awR()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eNX","dFx",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eO0","dFA",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eNZ","dFz",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eNR","dFs",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eO1","dFB",()=>A.zC("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNY","dFy",()=>A.zC("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNJ","dFm",()=>A.zC("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNT","dFu",()=>A.zC("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eNW","dFw",()=>A.zC("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eNO","dFp",()=>A.zC("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eNQ","dFr",()=>A.zC("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eNU","dFv",()=>A.zC("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eNM","dFo",()=>A.zC("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eNS","dFt",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eNV","a2H",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eNN","cRl",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eO2","dFC",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eNL","d0G",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eO_","d0H",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eNP","dFq",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eNK","dFn",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eH3","dzk",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eH4","axm",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eH5","cRf",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eHc","d0c",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eHd","dzr",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"ejf","dg5",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eHC","dzF",()=>C.c.aV(C.b.c0("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bSD()).iv(0))
w($,"eHy","dzB",()=>A.B("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eHx","dzA",()=>A.B("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eHE","dzH",()=>A.B("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eHB","dzE",()=>A.B("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eHA","dzD",()=>A.B("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eHz","dzC",()=>A.B("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eHD","dzG",()=>A.B("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eIf","dAi",()=>A.B("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eKp","dCj",()=>A.B("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eI0","dA3",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIL","dAM",()=>A.B("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eLd","dD5",()=>A.B("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eIc","dAf",()=>A.B("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eJ7","dB6",()=>A.B("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eJH","dBD",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eKB","dCu",()=>A.B("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eKA","dCt",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eHV","dzY",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eIW","dAW",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eLl","dDd",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eL2","dCW",()=>A.B("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eIq","dAs",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eIg","dAj",()=>A.B("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eJm","d0q",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eKm","dCg",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLo","dDg",()=>A.B("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eKq","dCk",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJt","dBq",()=>A.B("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eLA","dDs",()=>A.B("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eLf","dD7",()=>A.B("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJW","dBQ",()=>A.B("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eIk","dAn",()=>A.B("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eIn","dAq",()=>A.B("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eIM","dAN",()=>A.B("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eKZ","dCS",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eKy","dCr",()=>A.B("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eKz","dCs",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eIy","dAA",()=>A.B("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eJE","dBB",()=>A.B("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eJb","dBa",()=>A.B("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eIE","dAG",()=>A.B("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eKE","dCx",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eKd","dC7",()=>A.B("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eLB","dDt",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eLz","dDr",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eIt","dAv",()=>A.B("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eJe","dBd",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eLa","dD2",()=>A.B("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eJA","dBx",()=>A.B("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eIw","dAy",()=>A.B("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eHO","dzR",()=>A.B("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eId","dAg",()=>A.B("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIY","dAY",()=>A.B("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eKQ","dCJ",()=>A.B(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eKL","dCE",()=>A.B("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eIA","dAC",()=>A.B("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eJo","dBl",()=>A.B("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eLx","dDp",()=>A.B("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eHS","dzV",()=>A.B("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eKn","dCh",()=>A.B("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eJN","dBI",()=>A.B("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eJi","dBh",()=>A.B("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eI3","dA6",()=>A.B("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eKR","dCK",()=>A.B("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eJQ","dBL",()=>A.B("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eLs","dDk",()=>A.B("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eJv","dBs",()=>A.B("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJs","dBp",()=>A.B("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eL6","dD_",()=>A.B("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eLE","dDw",()=>A.B("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eKl","dCf",()=>A.B("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eJk","dBi",()=>A.B("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eIl","dAo",()=>A.B("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eJ9","dB8",()=>A.B("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eKa","dC4",()=>A.B("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eKh","dCb",()=>A.B("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eKJ","dCC",()=>A.B("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eIH","dAI",()=>A.B("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eJL","dBH",()=>A.B("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eJ6","dB5",()=>A.B("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eL5","dCZ",()=>A.B("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eLw","dDo",()=>A.B("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eLv","dDn",()=>A.B("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eI1","dA4",()=>A.B("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eJf","dBe",()=>A.B("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eJn","dBk",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.B("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.B("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.l)})
w($,"eJc","dBb",()=>A.B("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eJa","dB9",()=>A.B("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eJF","d0r",()=>B.c([A.B("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.B("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.B("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.B("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.B("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.B("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.B("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.B("\\b\\d (?:nil|to nothing|all)\\W*$"),A.B("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.B("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.B("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.B("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.B("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.B("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.B("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.B("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.B("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.B("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.B("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.B("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.B("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.B("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.B("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.B("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.B("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.B("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.B("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.B("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.B("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.B("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.B("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a7("F<d5>")))
w($,"eI8","dAb",()=>B.c([A.B("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.B("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.B("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.B("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.B("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.B("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.B("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.B("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.B("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.B("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a7("F<d5>")))
w($,"eJ8","dB7",()=>A.B("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eK_","dBU",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKk","dCe",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eLu","dDm",()=>A.B("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eKc","dC6",()=>A.B("\\b(?:each|per|a head|apiece)\\b"))
w($,"eIR","dAR",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJD","dBA",()=>A.B("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eHK","dzN",()=>A.B("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eJp","dBm",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eLb","dD3",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eKr","dCl",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eLm","dDe",()=>A.B("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLG","dDy",()=>A.B("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eLF","dDx",()=>A.B("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eLy","dDq",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eLC","dDu",()=>A.B("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKM","dCF",()=>A.B("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eKW","dCP",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eJ2","dB1",()=>A.B("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eKN","dCG",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eIP","d0n",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eIK","dAL",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eIj","dAm",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eJy","dBv",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKY","dCR",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLn","dDf",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eL8","dD0",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eLr","dDj",()=>A.B("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eIr","dAt",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eIo","dAr",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLt","dDl",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eHH","dzK",()=>A.B("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eJw","dBt",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJx","dBu",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eL_","dCT",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eJu","dBr",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eHL","dzO",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eKV","dCO",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eK1","dBW",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eKu","d0u",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKs","dCm",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eKO","dCH",()=>A.B("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eKi","dCc",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eKo","dCi",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eL3","dCX",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eJC","dBz",()=>A.B("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eJY","dBS",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eJV","dBP",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eKv","dCo",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eID","dAF",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eKb","dC5",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHF","dzI",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eHN","dzQ",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJd","dBc",()=>A.B("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eIe","dAh",()=>A.B("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eHR","dzU",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eIS","dAS",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eKF","dCy",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJ1","d0o",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eL7","d0v",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eHW","dzZ",()=>A.B("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eHT","dzW",()=>A.B("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eJg","dBf",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eIF","d0m",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eJG","dBC",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eI_","dA2",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eLk","dDc",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eL4","dCY",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLj","dDb",()=>A.B("^(?:electric|gas|heating|power|energy)"))
w($,"eHM","dzP",()=>A.B("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eII","dAJ",()=>A.B("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eJM","d0s",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eLp","dDh",()=>A.B("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHX","dA_",()=>A.B("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eJI","dBE",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eIC","dAE",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eIG","dAH",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eLq","dDi",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eJK","dBG",()=>A.B("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eJ3","dB2",()=>A.B("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eKC","dCv",()=>A.B("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eIs","dAu",()=>A.B("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eKf","dC9",()=>A.B("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eJT","d0t",()=>A.B("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eJl","dBj",()=>A.B("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eHJ","dzM",()=>A.B("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eHQ","dzT",()=>A.B("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eK2","dBX",()=>A.B("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eJ5","dB4",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eHP","dzS",()=>A.B("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eIp","d0l",()=>A.B("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eL0","dCU",()=>A.B("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eI4","dA7",()=>A.B("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eIh","dAk",()=>A.B("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eIi","dAl",()=>A.B("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eKj","dCd",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eK7","dC1",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eK5","dC_",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJX","dBR",()=>A.B("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eIO","dAP",()=>A.B("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIQ","dAQ",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eLD","dDv",()=>A.B("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eJJ","dBF",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eKU","dCN",()=>A.B("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eHG","dzJ",()=>A.B("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eJU","dBO",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eIb","dAe",()=>A.B("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eIm","dAp",()=>A.B("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eKP","dCI",()=>A.B("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eK0","dBV",()=>A.B("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eHI","dzL",()=>A.B("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eJr","dBo",()=>A.B("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eKX","dCQ",()=>A.B("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eLi","dDa",()=>A.B("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eK3","dBY",()=>A.B("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eIT","dAT",()=>A.B("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eKS","dCL",()=>A.B("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eI6","dA9",()=>A.B("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eIv","dAx",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eIx","dAz",()=>A.B("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eJz","dBw",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eKH","dCA",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eIX","dAX",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eI9","dAc",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIB","dAD",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eIa","dAd",()=>A.B("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eKG","dCz",()=>A.B("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eKw","dCp",()=>A.B("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eLe","dD6",()=>A.B("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eLh","dD9",()=>A.B("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eJB","dBy",()=>A.B("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eJj","d0p",()=>A.B("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eKt","dCn",()=>A.B("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eL9","dD1",()=>A.B("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eKx","dCq",()=>A.B("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eI2","dA5",()=>A.B("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIN","dAO",()=>A.B("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIV","dAV",()=>A.B("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eK8","dC2",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eJZ","dBT",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eIu","dAw",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eKK","dCD",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eKe","dC8",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eKg","dCa",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eI5","dA8",()=>A.B("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eJ0","dB0",()=>A.B("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eK6","dC0",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eKI","dCB",()=>A.B("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIU","dAU",()=>A.B("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eI7","dAa",()=>A.B("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eKD","dCw",()=>A.B("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIZ","dAZ",()=>A.B("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eK9","dC3",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.l)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.e5Z,D.ent,D.egz,D.e8z,D.e43,D.e66,D.ebw,D.esA,D.egv,D.eje,D.etA,D.eiw,D.efx,D.e8b,D.eib,D.efC,D.ecM,D.dZe,D.e7t,D.ejU],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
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
w($,"eKT","dCM",()=>A.B("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eIJ","dAK",()=>A.B("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eJ_","dB_",()=>A.B("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eK4","dBZ",()=>A.B("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eJR","dBM",()=>A.B("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eJS","dBN",()=>A.B("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eJO","dBJ",()=>A.B("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eJ4","dB3",()=>A.B("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eLg","dD8",()=>A.B("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eL1","dCV",()=>A.B("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eHZ","dA1",()=>A.B("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eJh","dBg",()=>A.B("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eIz","dAB",()=>A.B("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eLc","dD4",()=>A.B("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eJq","dBn",()=>A.B("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eHU","dzX",()=>A.B("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eHY","dA0",()=>A.B("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eJP","dBK",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eLR","dDI",()=>A.B("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eNn","d0E",()=>A.B("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eMr","dEf",()=>A.B("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eMI","d0z",()=>A.B("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eMy","d0y",()=>A.B("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eMa","cRh",()=>A.B("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eNt","dF8",()=>A.B("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eM7","dDY",()=>A.B("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eMM","dEy",()=>A.B("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eNc","dEW",()=>A.B("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eNv","dFa",()=>A.B("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eMh","d0x",()=>A.B("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eLI","dDA",()=>A.B("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eMY","dEI",()=>A.B("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eMo","dEc",()=>A.B("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eM8","dDZ",()=>A.B("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eMz","dEm",()=>A.B("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eNa","dEU",()=>A.B("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eMt","dEh",()=>A.B("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eMO","d0A",()=>A.B("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eNo","dF4",()=>A.B("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eLV","dDM",()=>A.B("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eMm","dEa",()=>A.B("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eN3","dEO",()=>A.B("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eM5","dDW",()=>A.B("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eNy","dFd",()=>A.B("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eLT","dDK",()=>A.B("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMB","dEo",()=>A.B("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eLZ","dDQ",()=>A.B("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNA","dFf",()=>A.B("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eMg","dE5",()=>A.B("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eM6","dDX",()=>A.B("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eMv","dEj",()=>A.B("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eNE","dFj",()=>A.B("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eND","dFi",()=>A.B("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eMG","dEt",()=>A.B("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eMn","dEb",()=>A.B("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eMi","dE6",()=>A.B("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eNm","d0D",()=>A.B("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eN0","dEL",()=>A.B("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eMN","dEz",()=>A.B("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMp","dEd",()=>A.B("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eN8","dES",()=>A.B("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eMb","dE0",()=>A.B("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eNz","dFe",()=>A.B("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eMP","dEA",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eLN","dDF",()=>A.B("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eMx","dEl",()=>A.B("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eMe","dE3",()=>A.B("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eLX","dDO",()=>A.B("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eMQ","dEB",()=>A.B("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eLH","dDz",()=>A.B("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eNu","dF9",()=>A.B("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eN_","dEK",()=>A.B("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eMJ","dEv",()=>A.B("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eMC","dEp",()=>A.B("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eNg","dF_",()=>A.B("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eNw","dFb",()=>A.B("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eNk","d0C",()=>A.B("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eMF","dEs",()=>A.B("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eLU","dDL",()=>A.B("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eLW","dDN",()=>A.B("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eN9","dET",()=>A.B("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eMW","dEG",()=>A.B("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eMV","dEF",()=>A.B("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eMf","dE4",()=>A.B("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eNd","dEX",()=>B.c([A.B("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.B("\\d # (?:a|per) head\\W*$"),A.B("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.B("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.B("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.B("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.B("\\bfound .* in # my "),A.B("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.B("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.B("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.B("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.B("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.B("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.B("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\bice # cream\\b|^\\W*paid # with \\d"),A.B("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\b(?:first|second|third) class # ticket\\b"),A.B("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.B("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.B("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.B("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.B("\\bless than # (?:usual|normal|before)\\W*$"),A.B("\\bblack # friday\\b"),A.B("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.B("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.B("^\\W*size \\d+ # [a-z]"),A.B("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.B("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.B("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.B("\\blast (?:night|week|weekend)'?s # [a-z]"),A.B("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.B("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.B("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.B("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.B("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.B("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\bthe day after # tomorrow\\b"),A.B("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\bnew category for # (?:it|that|this|them)\\W*$"),A.B("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.B("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.B("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.B("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.B("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.B("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.B("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.B("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.B("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.B("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.B("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.B("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.B("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.B("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.B("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.B("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.B("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.B("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.B("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.B("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.B("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.B("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.B("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.B("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.B("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.B("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.B("^\\W*half (?:of )?(?:the )?# "),A.B("\\bcategory for # (?:it|that)\\W*$"),A.B("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.B("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.B("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.B("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a7("F<d5>")))
w($,"eMU","dEE",()=>A.B("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eMd","dE2",()=>A.B("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eNj","dF2",()=>A.B("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eMl","dE9",()=>A.B("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eNe","dEY",()=>A.B("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eMH","dEu",()=>A.B("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eNx","dFc",()=>A.B("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eM4","dDV",()=>A.B("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eLS","dDJ",()=>A.B("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eMc","dE1",()=>A.B("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eMR","dEC",()=>A.B("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eNl","dF3",()=>A.B("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eMj","dE7",()=>A.B("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eMk","dE8",()=>A.B("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eLY","dDP",()=>A.B("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eMq","dEe",()=>A.B("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eMX","dEH",()=>A.B("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eML","dEx",()=>A.B("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eMw","dEk",()=>A.B("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eMu","dEi",()=>A.B("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eMA","dEn",()=>A.B("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eNq","dF6",()=>A.B("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eNf","dEZ",()=>A.B("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eLM","dDE",()=>A.B("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eN6","d0B",()=>A.B("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eNb","dEV",()=>A.B("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eLP","dDG",()=>A.B("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eN4","dEP",()=>A.B("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eM3","a2G",()=>B.b("\\d",!0,!1))
w($,"eNr","dF7",()=>A.B("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eM_","dDR",()=>A.B("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eLO","d0w",()=>A.B("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eME","dEr",()=>A.B("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eNs","d0F",()=>A.B("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eLL","dDD",()=>A.B("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eNi","dF1",()=>A.B("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eNh","dF0",()=>A.B("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eLQ","dDH",()=>A.B("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eMZ","dEJ",()=>A.B("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eMT","cRi",()=>A.B("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eM2","dDU",()=>A.B("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eN5","dEQ",()=>A.B("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eLK","dDC",()=>A.B("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eLJ","dDB",()=>A.B("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eN7","dER",()=>A.B("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eNp","dF5",()=>A.B("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eMS","dED",()=>A.B("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eMD","dEq",()=>A.B("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eM9","dE_",()=>A.B("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eNC","dFh",()=>A.B("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eNB","dFg",()=>A.B("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eM0","dDS",()=>A.B("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eM1","dDT",()=>A.B("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eN2","dEN",()=>A.B("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eMs","dEg",()=>A.B("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eMK","dEw",()=>A.B("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eN1","dEM",()=>A.B("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eO9","axn",()=>A.B("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eOl","dFR",()=>A.B("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eOd","dFK",()=>A.B("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eO8","dFG",()=>A.B("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eOb","dFI",()=>A.B("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eOe","dFL",()=>A.B("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eOf","dFM",()=>A.B("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eOk","dFQ",()=>A.B("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eOj","dFP",()=>A.B("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eOg","dFN",()=>A.B("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eOc","dFJ",()=>A.B("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eOm","dFS",()=>A.B("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eOh","d0I",()=>A.B("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eOi","dFO",()=>A.B("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eOa","dFH",()=>A.B("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"ejj","pP",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"eki","cQx",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"eka","dgM",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"ejH","dgo",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"ekj","dgS",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"ek5","dgH",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"ejw","dge",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"ek9","dgL",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"eju","cYT",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"ejX","dgB",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"ek0","dgE",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"ejJ","dgq",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"ejE","dgl",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"ejK","dgr",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"ejr","dgc",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"ejt","dgd",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"ejW","dgA",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"ejz","dgh",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"ejL","cYV",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"ek8","dgK",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"ejZ","a2i",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"ekc","dgN",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"ejU","dgy",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"ekd","dgO",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1))
w($,"ek2","dgF",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"ek_","dgD",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"ejs","cYS",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"ejA","dgi",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"ejx","dgf",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"ejk","cQt",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"ekf","dgQ",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"ejh","dg6",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"ejD","dgk",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"ekh","dgR",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"ejG","dgn",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"ejF","dgm",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"eke","dgP",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"ejg","cYQ",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"ejR","cQu",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"ejQ","dgw",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cQu().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"ejP","dgv",()=>B.b($.cQu().a+"\\W*$",!1,!1))
w($,"ek6","dgI",()=>A.B("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"ejC","dgj",()=>A.B("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"ekb","cYY",()=>A.B("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"ejM","dgs",()=>A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"ejl","dg8",()=>A.B("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"ek1","cYW",()=>A.B("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"ekg","cQw",()=>A.B("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"ek7","dgJ",()=>A.B("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"ek3","dgG",()=>A.B("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"ejV","dgz",()=>A.B("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"ejy","dgg",()=>A.B("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"eji","dg7",()=>A.B("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"ejN","dgt",()=>A.B("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"ejT","dgx",()=>A.B("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"ejS","cQv",()=>A.B("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"ejB","cYU",()=>A.B("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"ejO","dgu",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"ejm","dg9",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"ejY","dgC",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"ejp","cYR",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"ejo","dga",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"ejv","lO",()=>B.b("\\d",!0,!1))
w($,"ejn","awU",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"ejq","dgb",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"ejI","dgp",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"ek4","cYX",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"eVW","a2K",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eQE","cRn",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"eYt","dOx",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"f3c","F1",()=>new A.cyX().$0())
w($,"f39","dTp",()=>{var v=$.F1().gck()
return v.cg(v,0,new A.cyP(),x.S)})
w($,"f3a","dTq",()=>{var v,u,t=B.D(B.a7("d5"),x.N)
for(v=D.dCy.gdr(),v=v.gI(v);v.k();){u=v.gu()
t.p(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"f36","dTn",()=>H.cXi("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"f37","j1",()=>H.cXi("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"f38","dTo",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received|receive|income|incoming|earnings|won|winnings|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"f3b","dTr",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"f3e","d20",()=>{var v,u="kr",t=x.N
t=B.ih($.d1D(),t,t)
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
t.C(0,E.dv("USD",B.c(["american"],v),F.eh,C.bm))
t.C(0,E.dv("AUD",B.c(["australian","aussie"],v),F.eh,C.bm))
t.C(0,E.dv("CAD",B.c(["canadian"],v),F.eh,C.bm))
t.C(0,E.dv("HKD",B.c(["hong kong"],v),F.eh,C.bm))
t.C(0,E.dv("NZD",B.c(["new zealand","kiwi"],v),F.eh,C.bm))
t.C(0,E.dv("SGD",B.c(["singapore"],v),F.eh,C.bm))
t.C(0,E.dv("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bm))
t.C(0,E.dv("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bm))
t.C(0,E.dv("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bm))
t.C(0,E.dv("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bm))
t.C(0,E.dv("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bm))
t.C(0,E.dv("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bm))
t.C(0,E.dv("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bm))
t.C(0,E.dv("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bm))
t.C(0,E.dv("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bm))
t.C(0,E.dv("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bm))
t.C(0,E.dv("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bm))
t.C(0,E.dv("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bm))
t.C(0,E.dv("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bm))
t.C(0,E.dv("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bm))
t.C(0,E.dv("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bm))
t.C(0,E.dv("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bm))
t.C(0,E.dv("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bm))
t.C(0,E.dv("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bm))
t.C(0,E.dv("THB",B.c(["thai"],v),B.c(["baht"],v),C.bm))
t.C(0,E.dv("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bm))
t.C(0,E.dv("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bm))
t.p(0,"euro","EUR")
t.p(0,"euros","EUR")
t.p(0,"\u20ac","EUR")
return t})})()};
(a=>{a["hGEFfmpMOIVMC4I2b7zIevpkqIQ="]=a.current})($__dart_deferred_initializers__);