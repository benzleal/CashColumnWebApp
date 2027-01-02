((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
Ar(d){var w,v,u,t=B.c("^\\d+",!0,!1,!1).p(d),s=d.split(" ")
if(s.length===2){w=B.ar(s[0],null)
v=D.Y3.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.Y3.h(0,d)
else{w=t.b[0]
w.toString
u=B.ar(w,null)}return u!=null&&u>=1&&u<=31?u:null},
rv(d,e,f){var w=B.a9(B.ak(d,e+1,0,0,0,0,0))
return B.ak(d,e,f>w?w:f,0,0,0,0)},
d73(d,e){var w=B.ak(B.C(d),B.H(d),B.a9(d),0,0,0,0),v=A.rv(B.C(d),B.H(d),e)
return v.dA(w)?A.rv(B.C(d),B.H(d)+1,e):v},
eq3(d,e){var w,v,u,t=B.c("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.azI()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).p(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ak(B.ar(w,null),12,31,0,0,0,0)}v=D.hl.h(0,w[1])
v.toString
w=w[2]
u=B.b2(w==null?"":w,null)
if(u==null)u=v<B.H(e)?B.C(e)+1:B.C(e)
return B.ak(u,v+1,0,0,0,0,0)},
a3A(d,e,f){var w,v,u,t,s=B.ak(B.C(e),B.H(e),B.a9(e),0,0,0,0)
A.emM(d,s)
w=new A.cHr(s)
v=new A.cHS()
d.bX(B.c("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1,!1),new A.cHs(v))
d.bX(B.c("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1,!1),new A.cHt(v))
d.bX(B.c("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1,!1),new A.cHu(v))
d.bX(B.c("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1,!1),new A.cHF(v,w,s))
d.bX(B.c("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1,!1),new A.cHI(s,v))
d.bX(B.c("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1,!1),new A.cHJ(v,w,s))
d.bX(B.c("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1,!1),new A.cHK(v,s))
d.bX(B.c("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1,!1),new A.cHL(v))
d.bX(B.c("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1,!1),new A.cHM(v))
d.bX(B.c("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1,!1),new A.cHN(v))
d.bX(B.c("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1,!1),new A.cHO(v,s))
d.bX(B.c("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1,!1),new A.cHv(s,v))
d.bX(B.c("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1,!1),new A.cHw(v))
d.bX(B.c("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1,!1),new A.cHx(v))
if(!C.a.u(d.a,new A.cHy())){u=new A.cHR(d)
d.bX(B.c("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1,!1),new A.cHz(u,v,w,s))
d.bX(B.c("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.azI()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1,!1),new A.cHA(s,w,u,v))}d.bX(B.c("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1,!1),new A.cHB(v))
d.bX(B.c("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1,!1),new A.cHC(s,v))
u=new A.cHP(w,s,v)
t=$.azI()
d.bX(B.c("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cHD(u))
d.bX(B.c("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cHE(u))
d.bX(B.c("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1,!1),new A.cHG(u))
d.bX(B.c("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1,!1),new A.cHH(s,v,w))},
emM(d,e){var w,v=new A.cC_(e),u=new A.cC9(e),t=new A.cCf(e)
d.bX(B.c("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1,!1),new A.cAl())
w=new A.cBR(v,e)
d.bX(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cAm(w))
d.bX(B.c("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cAn(w))
d.bX(B.c("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cAy(w))
d.bX(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1,!1),new A.cAJ(w))
d.bX(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1),new A.cAU(w))
w=$.azI()
d.bX(B.c("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1,!1),new A.cB4(v,t))
d.bX(B.c("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1,!1),new A.cBf(v,t))
d.bX(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1,!1),new A.cBq(v,u))
d.bX(B.c("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1,!1),new A.cBB(v,u))
d.bX(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.cBL(v,new A.cC8()))
D.dRC.aQ(0,new A.cAo(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bX(B.c("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cAp(e))
d.bX(B.c("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1,!1),new A.cAq())
v=new A.cBM()
d.bX(B.c("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cAr(e,v))
d.bX(B.c("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1,!1),new A.cAs(v))
d.bX(B.c("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1,!1),new A.cAt(e,v))},
cHr:function cHr(d){this.a=d},
cHS:function cHS(){},
cHT:function cHT(){},
cHs:function cHs(d){this.a=d},
cHt:function cHt(d){this.a=d},
cHu:function cHu(d){this.a=d},
cHF:function cHF(d,e,f){this.a=d
this.b=e
this.c=f},
cHI:function cHI(d,e){this.a=d
this.b=e},
cHJ:function cHJ(d,e,f){this.a=d
this.b=e
this.c=f},
cHK:function cHK(d,e){this.a=d
this.b=e},
cHL:function cHL(d){this.a=d},
cHM:function cHM(d){this.a=d},
cHN:function cHN(d){this.a=d},
cHO:function cHO(d,e){this.a=d
this.b=e},
cHv:function cHv(d,e){this.a=d
this.b=e},
cHw:function cHw(d){this.a=d},
cHx:function cHx(d){this.a=d},
cHy:function cHy(){},
cHR:function cHR(d){this.a=d},
cHz:function cHz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cHA:function cHA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cHB:function cHB(d){this.a=d},
cHC:function cHC(d,e){this.a=d
this.b=e},
cHP:function cHP(d,e,f){this.a=d
this.b=e
this.c=f},
cHQ:function cHQ(d){this.a=d},
cHD:function cHD(d){this.a=d},
cHE:function cHE(d){this.a=d},
cHG:function cHG(d){this.a=d},
cHH:function cHH(d,e,f){this.a=d
this.b=e
this.c=f},
cC_:function cC_(d){this.a=d},
cC4:function cC4(){},
cC9:function cC9(d){this.a=d},
cCf:function cCf(d){this.a=d},
cAl:function cAl(){},
cA8:function cA8(){},
cBR:function cBR(d,e){this.a=d
this.b=e},
cAm:function cAm(d){this.a=d},
cAn:function cAn(d){this.a=d},
cAy:function cAy(d){this.a=d},
cAJ:function cAJ(d){this.a=d},
cAU:function cAU(d){this.a=d},
cB4:function cB4(d,e){this.a=d
this.b=e},
cBf:function cBf(d,e){this.a=d
this.b=e},
cBq:function cBq(d,e){this.a=d
this.b=e},
cBB:function cBB(d,e){this.a=d
this.b=e},
cC8:function cC8(){},
cBL:function cBL(d,e){this.a=d
this.b=e},
cAo:function cAo(d,e,f){this.a=d
this.b=e
this.c=f},
cA7:function cA7(d,e){this.a=d
this.b=e},
cAp:function cAp(d){this.a=d},
cAq:function cAq(){},
cA6:function cA6(){},
cBM:function cBM(){},
cAr:function cAr(d,e){this.a=d
this.b=e},
cAs:function cAs(d){this.a=d},
cAt:function cAt(d,e){this.a=d
this.b=e},
dmu(d){return new B.iz(A.eky(d),x.D)},
eky(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dmu(e,f,g){if(f===1){t.push(g)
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
MW(d){var w,v,u
for(w=new B.mI(A.dmu(d).a());w.q();){v=w.b
u=$.FT().h(0,v)
if(u!=null)return u}return null},
di(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.d([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.an){++w
continue}u=Math.min($.e48(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.a.b6(a0,w,w+u)
if(C.a.u(m,new A.cHV()))break A
l=B.r(m).i("am<1,j>")
k=new B.am(m,new A.cHW(),l).ac(0," ")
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
if(u===1){i=C.a.gD(m)
i=i.a===D.an&&$.jf().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.a.gD(m)
i=$.FT().h(0,"birthday card")
i.toString
n=new A.qt(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.c("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.a.gD(m)
i=$.FT().h(0,"superdrug")
i.toString
n=new A.qt(w,1,k,l.b,i)
break A}i=B.c("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.MW(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.MW(k)
if(f==null)break A
e=new B.am(m,new A.cHX(),l).ac(0," ")
l=B.c("^(?:the|a|an|my|our)\\s+",!1,!1,!1)
n=new A.qt(w,u,k,B.h7(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.elQ(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
elQ(d,e){var w,v
if(d.a===D.an&&$.jf().j(0,d.c))return null
w=d.c
v=$.elY.cN(w,new A.cvc(w))
return v==null?null:new A.qt(e,1,w,d.b,v)},
dnd(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dnd(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.aa(d,v)===C.c.aa(e,v):C.c.aa(d,v)===C.c.aa(e,w)},
nH(d,e,f){return new A.EF(d,B.c("^(?:"+e+")$",!0,!1,!1),B.c("\\b(?:"+e+"|"+f+")",!0,!1,!1))},
d28(d){var w=B.E(d.toLowerCase(),"&","and"),v=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
return C.c.X(B.E(w,v," "))},
e88(d){var w=d.length
return w>3&&C.c.bJ(d,"s")&&!C.c.bJ(d,"ss")?C.c.R(d,0,w-1):d},
y2(d){var w=C.c.bZ(A.d28(d),B.c("\\s+",!0,!1,!1))
return new B.am(w,A.dow(),B.r(w).i("am<1,j>")).ac(0," ")},
H6(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.r(d).i("k<1>")
v=w.i("w.E")
u=B.y(new B.k(d,new A.aIZ(),w),v)
t=B.y(new B.k(d,new A.aJ_(),w),v)
w=new A.aJ1()
v=new A.aJ2()
if(t.length!==0){s=C.a.gD(t)
if(u.length===0)return s
r=A.deO(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.a.gD(w)===B.a2(r.e.a)&&D.f_K.j(0,C.a.gD(w))||D.eZN.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.deO(u)
if(v.$1(r))v=C.a.u(u,w)||C.a.u(e,new A.aJ0())
else v=!1
if(v){w=B.a2(new B.k(u,w,B.r(u).i("k<1>")))
return w==null?r:w}return r},
deO(d){var w=B.r(d).i("k<1>"),v=new B.k(d,new A.aIT(),w)
if(!v.gap(0))return v.gD(0)
w=B.a2(new B.k(d,new A.aIU(),w))
return w==null?C.a.gD(d):w},
qt:function qt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cHV:function cHV(){},
cHW:function cHW(){},
cHX:function cHX(){},
cvc:function cvc(d){this.a=d},
EF:function EF(d,e,f){this.a=d
this.b=e
this.c=f},
aIR:function aIR(d){this.a=d
this.b=$},
aIS:function aIS(){},
aJ3:function aJ3(d){this.a=d},
aJ4:function aJ4(d){this.a=d},
aJ5:function aJ5(d){this.a=d},
aIV:function aIV(d,e){this.a=d
this.b=e},
aIW:function aIW(d){this.a=d},
aIX:function aIX(d){this.a=d},
aIY:function aIY(d){this.a=d},
aIZ:function aIZ(){},
aJ_:function aJ_(){},
aJ1:function aJ1(){},
aJ2:function aJ2(){},
aJ0:function aJ0(){},
aIT:function aIT(){},
aIU:function aIU(){},
enk(d){var w,v,u,t,s,r,q,p=d.h(0,2)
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
return p}}if(w<=12)t=$.dou&&v<=12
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
dov(d){var w,v,u,t=null,s=B.aq(B.aq(d,$.e0R(),A.eq4(),t),$.e2v(),new A.cHZ(),t),r=$.dSU(),q=B.aq(B.aq(B.aq(B.E(s,r,"a hundred"),$.dVU(),new A.cI_(),t),$.dYv(),new A.cI0(),t),$.dZ0(),new A.cI1(),t)
for(s=$.dS7(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.E(q,v.a,v.b)}for(s=$.e_o(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.aq(q,u.a,new A.cI2(v),t)}return q},
cHZ:function cHZ(){},
cI_:function cI_(){},
cI0:function cI0(){},
cI1:function cI1(){},
cI2:function cI2(d){this.a=d},
d29(d){var w=J.Nz(d)
C.a.cc(w,new A.aJ7())
return new B.am(w,B.ayk(),B.r(w).i("am<1,j>")).ac(0,"|")},
y3(d){return B.c(d,!1,!1,!1)},
d2a(d){var w=B.c("\\s+",!0,!1,!1),v=B.E(d.toLowerCase(),w," ")
w=D.A1.h(0,v)
return w==null?$.az1().h(0,v):w},
deR(d){var w,v,u
if(d==null)return null
w=C.c.bZ(d.toLowerCase(),B.c("[\\s-]",!0,!1,!1))
v=D.qJ.h(0,C.a.gD(w))
v.toString
if(w.length<2)return v
u=D.qJ.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
deP(d){var w=B.dk(C.c.F(B.E(d,",","")," ","."))
return C.h.a6((w==null?0:w)*100)},
e8a(d){var w,v,u,t=$.dra().p(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.FG(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.d2a(v)
v.toString
u=B.c("\\b(?:all|both|every)",!1,!1,!1)
w=w[1]
w.toString
return new B.a_3(u.b.test(w),v)},
deQ(d,e){var w=C.e.S(d,100)===0&&!E.d6W(E.xm(e).a)?0:2
return C.h.az(d/100,w)+" dollars"},
e8b(d){var w,v,u,t=null,s={},r=B.d([],x.f),q=B.aq(d,$.drg(),new A.aJe(),t)
s.a=q
q=B.aq(q,$.drb(),new A.aJf(),t)
s.a=q
w=new A.aJl(r)
q=B.aq(B.aq(q,$.d8m(),new A.aJg(w),t),$.dr9(),new A.aJh(w),t)
s.a=q
q=B.aq(q,$.d8n(),new A.aJi(s,r),t)
s.a=q
q=B.aq(q,$.drc(),new A.aJj(r),t)
s.a=q
v=$.drd().p(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.FG(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.d2a(u)
u.toString
r.push(new B.b(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.a.aP(r,new A.aJk()))return t
return new A.aJ6(s.a,r)},
e89(d,e){var w,v,u,t,s,r,q,p,o,n,m
for(w=e.a,v=x.a,u=B.bk(w,0,v),t=J.ao(u.a),u=u.b,s=new B.bR(t,u);s.q();){r=s.c
r=r>=0?new B.b(u+r,t.gE()):B.a4(B.aZ())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.d([],x.m)
for(v=B.bk(d,0,v),t=J.ao(v.a),v=v.b,s=new B.bR(t,v);s.q();){r=s.c
r=r>=0?new B.b(v+r,t.gE()):B.a4(B.aZ())
q=r.a
o=r.b
r=o.ch
if(r!=null&&q<w.length&&Math.abs(w[q].a)<Math.abs(o.a))u.push(new B.b(r,Math.abs(o.a)-Math.abs(w[q].a)))}if(u.length!==1)return
w=e.b
v=B.r(w).i("k<1>")
n=B.y(new B.k(w,new A.aJ9(),v),v.i("w.E"))
if(C.a.ca(n,0,new A.aJa(),x.S)===C.a.gZ(u).b)for(w=n.length,m=0;m<n.length;n.length===w||(0,B.p)(n),++m)n[m].ch=C.a.gZ(u).a},
aJ6:function aJ6(d,e){this.a=d
this.b=e},
aJ7:function aJ7(){},
aJe:function aJe(){},
aJf:function aJf(){},
aJl:function aJl(d){this.a=d},
aJg:function aJg(d){this.a=d},
aJh:function aJh(d){this.a=d},
aJi:function aJi(d,e){this.a=d
this.b=e},
aJj:function aJj(d){this.a=d},
aJk:function aJk(){},
aJb:function aJb(d){this.a=d},
aJc:function aJc(d){this.a=d},
aJd:function aJd(){},
aJ8:function aJ8(d){this.a=d},
aJ9:function aJ9(){},
aJa:function aJa(){},
Ad(d,e,f,g){return new A.asE(d,e,f,g,B.d([],x.R),B.K(x.a))},
Ae(d){return B.c(d,!1,!1,!1)},
ehe(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a4||u===D.c2||v.c==="and")return!1
if(u===D.an){v=$.jf().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
d5t(d){return C.c.X(new B.am(B.d(d.b.split(" "),x.s),new A.c9l(),x.C).ac(0," "))},
ME(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.K(x.N)
if(s.length!==0)r.B(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.jf().j(0,t))r.B(0,t)}w=d.y
if(w!=null)r.B(0,w.toLowerCase())
return r},
efK(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bX(B.c("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1,!1),new A.bKL())
w=B.c("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1,!1).p(c5.gc4())
if(w!=null){v=c4.b
u=B.aE(new B.k(v,new A.bKM(w),B.r(v).i("k<1>")))
if(u!=null){u.e=!0
c4.r.B(0,u)
return!0}}v=c4.b
t=B.r(v).i("k<1>")
s=B.y(new B.k(v,new A.bKN(),t),t.i("w.E"))
if(s.length===0)return!1
A.efM(c4,c5,s)
t=c5.gc4()
r=B.c(" [.,](?= |$)",!0,!1,!1)
q=C.c.X(C.c.F(B.E(t,r,""),$.daS(),""))
t=c5.a
r=B.r(t).i("k<1>")
p=B.y(new B.k(t,new A.bKY(),r),r.i("w.E"))
t=B.r(s).i("k<1>")
o=B.aE(new B.k(s,new A.bL5(),t))
if(o==null)o=C.a.gG(s)
r=c5.a
n=new A.zT(c4,v,r,"!!",!1)
m=new A.bLd(n)
l=new A.bLc(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.a.gG(r).a===D.an){r=B.c("\\$?\\d+ (?:too|also|as well)$",!0,!1,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.d([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.an)r.push(g)}f=c4.a.px(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.di(c5.a).length!==0
else r=!0
else r=!1
if(r){v=c5.a
e=B.d(v.slice(0),B.r(v))
e.pop()
C.a.cJ(e,new A.bL6())
c4.aa8(e)
for(v=c4.f,t=v.length,h=0;h<t;++h){u=v[h]
u.z=k
u.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.c("^(?:make|split|turn|divide)\\b",!0,!1,!1)
r=r.b.test(q)}if(r){d=c4.fm(p[p.length-2],n.mD(o))
a0=c4.fm(C.a.gG(p),n.mD(o))
if(d+a0===Math.abs(o.a)){u=o.aX()
u.db=null
u.bv(a0)
c4.f.push(u)
return l.$2(B.d([o],x.R),new A.bL7(d))}}if(A.efJ(c4,c5.gc4(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.efL(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.c("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1,!1)
if(r.b.test(q)){r=B.c("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.a.gZ(p)
a2=new A.bLe(c4,a1,n)
t=B.c("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=B.c("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bL8(a2))
t=B.c("^(?:i )?gave (?:them |him |her )?\\$?\\d+$|^\\$?\\d+ with (?:the )?tip$",!0,!1,!1)
a3=t.b.test(q)
if(!(o.x!=null&&o.w!=null))if(!a3){t=B.c("^(?:(?:(?:that's|that was) a )?typo(?: (?:it's|it was|should be))?|(?:i )?round(?:ed)?(?: it)?(?: up)? to|or(?: was it| maybe)?) \\$?\\d+$",!0,!1,!1)
t=t.b.test(q)}else t=!0
else t=!1
if(t){a4=a2.$1(o)
a5=Math.abs(o.a)
if(a3)v=a4<=a5||a4>a5*1.35
else v=!1
if(v)return a3&&a4>a5
return l.$2(B.d([o],x.R),new A.bL9(a3,a4,a5))}t=B.c("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fm(a1,D.cu)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bLa(a4))}t=B.c("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fm(a1,D.cu)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bLb(a4))}if(B.c("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1,!1).p(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.a.mf(c5.a,new A.bKO())
a7=n.a_p("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.A(0,a7.a)
v=B.d([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){u=t[h]
u.c=i?j:j[0].toUpperCase()+C.c.aa(j,1)
if(u.b==null)u.b=o.b
v.push(u)}C.a.A(c4.f,v)
return!0}}a8=c4.fm(a1,D.cu)
t=B.c("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bKP(a8))
t=B.c("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1,!1)
if(t.b.test(q))return!0
t=B.c("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fm(a1,D.cu)
return l.$2(B.d([o],x.R),new A.bKQ(a4))}t=B.c("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKR(a2))
t=B.c("^(?:times|x) \\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bKS(a1))
t=B.c("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1,!1)
if(t.b.test(q)&&c4.fm(a1,D.cu)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKT(c4,a1))
a9=B.c("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1,!1).p(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){v=a9.b[2]
v.toString
b0=B.ar(v,c3)
v=B.c("minus|less",!0,!1,!1)
v=v.b.test(q)
return l.$2(B.d([o],x.R),new A.bKU(b0,!v,q))}b1=B.c("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1,!1).p(q)
if(b1!=null){v=b1.b
t=v[1]
t.toString
a9=B.ar(t,c3)
v=m.$1(C.c.R(q,0,v.index))
return l.$2(B.d([v==null?o:v],x.R),new A.bKV(a9))}b2=B.c("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1,!1).p(q)
if(b2!=null){v=b2.b[1]
v.toString
b0=B.ar(v,c3)
return l.$2(B.d([o],x.R),new A.bKW(b0))}t=B.c("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1,!1)
if(t.b.test(q)){u=m.$1(q)
return l.$2(B.d([u==null?o:u],x.R),new A.bKX(a2))}t=B.c("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKZ(a4))}b3=B.c("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1,!1).p(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bLf().$1(r))u=o
else{t=t[1]
t.toString
u=m.$1(t)}a4=c4.fm(a1,D.cu)
if(u!=null&&a4<Math.abs(u.a))return l.$2(B.d([u],x.R),new A.bL_(a4))}t=B.c("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1,!1)
r=n.t6(q)
r=r==null?c3:r.b
if(t.p(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.ME(t)
r=B.d([a1,D.aqo,D.aql],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.an){b6=g.c
if(!b4.j(0,b6)){b5=B.c("^(?:also|includ|contain|has|had)",!0,!1,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zT(c4,v,r,"",!1).a_p(new A.qr(r).gc4(),t)
if(a7!=null){c4.r.A(0,a7.a)
C.a.A(c4.f,a7.b)
return!0}}return!1}r=B.c("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1,!1)
b7=r.b.test(q)
if(b7){u=B.aE(new B.k(s,new A.bL0(c4,p,n),t))
if(u!=null)return l.$2(B.d([u],x.R),new A.bL1(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){u=B.aE(new B.k(s,new A.bL2(p),t))
if(u!=null)return l.$2(B.d([u],x.R),new A.bL3(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.a.bn(c5.a,a1)
t=new A.qr(C.a.b6(c5.a,b9,c0)).gc4()
j=B.c("(?:^| )[.,](?= |$)",!0,!1,!1)
t=B.E(t,j,"")
j=$.daS()
c1=C.c.X(B.h7(t,j,"",0))
c2=new A.zT(c4,v,c5.a,"!!",!1).t6(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.c("^ref(?: (?:was|is|were))?$",!0,!1,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.m(0,C.a.gZ(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
v=b8.$ti.i("bd<1>")
v=B.y(new B.bd(b8,v),v.i("w.E"))
return l.$2(v,new A.bL4(c4,b8,n))}return!1},
efM(d,e,f){var w,v,u,t,s,r,q,p=new A.bLH(f)
e.bX(B.c("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1,!1),new A.bLz(d,p))
e.bX(B.c("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1,!1),new A.bLA(d,p))
w=B.r(f).i("k<1>")
v=B.y(new B.k(f,new A.bLB(),w),w.i("w.E"))
w=!1
if(v.length===1)if(C.a.gZ(v).c.length!==0){w=B.c("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1,!1)
u=e.gc4()
w=w.b.test(u)}if(w){t=C.a.du(e.a,new A.bLC())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a4)++t
w=B.d([D.aqn],x.U)
C.a.A(w,C.a.dK(e.a,t))
w.push(D.GW)
for(u=C.a.gZ(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.p5(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bX(B.c("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1,!1),new A.bLD(f))
e.bX(B.c("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1,!1),new A.bLE())
e.bX(B.c("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1,!1),new A.bLF(f))
e.bX(B.c("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1,!1),new A.bLG())},
efJ(a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=new A.bKK(b2),a6=b0.length
if(a6===0){a6=B.c("(?:^|[ .,])no [a-z]",!0,!1,!1)
if(a6.b.test(a8)&&J.q(a5.$1(a9),b1))return b3.$2(B.d([b1],x.R),new A.bKt())
w=B.c("^round (?:up )?(.+?)(?: up)?$",!0,!1,!1).p(a9)
if(w!=null){v=a5.$1(w.b[1])
if(v==null)return!1
return b3.$2(B.d([v],x.R),new A.bKu())}u=B.c("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1,!1).p(a9)
if(u!=null){a6=u.b
t=a6[1]
v=a5.$1(t==null?a6[2]:t)
if(v==null)return!1
return b3.$2(B.d([v],x.R),new A.bKv())}s=B.c("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1,!1).p(a9)
if(s!=null){v=a5.$1(s.b[1])
if(v==null)return!1
for(a6=a7.b,t=a6.length,r=0;r<t;++r){q=a6[r]
q.dy=q===v}return!0}a6=B.c("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1,!1)
t=B.c("!+",!0,!1,!1)
p=a6.p(B.E(a9,t,"wrong"))
if(p!=null){a6=p.b
t=a6[1]
v=a5.$1(t==null?a6[2]:t)
if(v==null)return!1
for(a6=a7.b,t=a6.length,r=0;r<t;++r){q=a6[r]
q.dy=q===v}return!0}o=B.c("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1,!1).p(a9)
if(o!=null){a6=o.b
t=a6[1]
n=a5.$1(t==null?a6[3]:t)
t=a6[2]
m=a5.$1(t==null?a6[4]:t)
if(n==null||m==null||n===m)return!1
a6=n.a
t=m.a
return b3.$2(B.d([n,m],x.R),new A.bKC(n,Math.abs(t),Math.abs(a6)))}return!1}if(a6===2){a6=B.c("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1,!1)
if(a6.b.test(a9)){for(a6=a7.b,t=a6.length,r=0;r<t;++r){q=a6[r]
q.dy=q===b1}return!0}a6=B.c("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1,!1)
if(!a6.b.test(a9))return!1
a6=a7.b
v=B.aE(new B.k(a6,new A.bKD(a7,b0,b2),B.r(a6).i("k<1>")))
if(v==null)return!1
return b3.$2(B.d([v],x.R),new A.bKE(a7,b0,b2))}if(a6!==1)return!1
l=C.a.gZ(b0)
k=B.c("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1,!1).p(a9)
if(k!=null){v=a5.$1(k.b[1])
if(v==null)return!1
return b3.$2(B.d([v],x.R),new A.bKF(a7,l,b2))}a6=$.dKO()
if(a6.b.test(a9)&&a7.fm(l,D.cu)<Math.abs(b1.a))return!0
a6=a7.b
t=B.r(a6).i("k<1>")
j=B.y(new B.k(a6,new A.bKG(),t),t.i("w.E"))
if(j.length>1){a6=B.c("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1,!1)
a6=a6.b.test(a9)&&C.a.ca(j,0,new A.bKH(),x.S)===a7.fm(l,D.cu)}else a6=!1
if(a6)return!0
a6=B.c("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1,!1)
if(a6.b.test(a9)&&a7.fm(l,b2.mD(b1))===Math.abs(b1.a))return!0
a6=B.c("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1,!1)
if(a6.b.test(a9)){a6=B.c("\\b(?:everyone|everybody|each)\\b",!0,!1,!1)
a6=a6.b.test(a9)}else a6=!1
if(a6){i=a7.fm(l,b2.mD(b1))
if(i<Math.abs(b1.a))return b3.$2(B.d([b1],x.R),new A.bKI(i))}a6=B.c("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1,!1)
if(a6.b.test(a9)){h=l.e
if(h==null)h=0
if(h<2||h>30)return!1
return b3.$2(B.d([b1],x.R),new A.bKJ(h))}a6=B.c("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1,!1)
w=a6.b.test(a9)
a6=B.c("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1,!1)
g=a6.b.test(a9)
if(w||g){i=a7.fm(l,D.cu)
if(g&&C.a.u(j,new A.bKw(i)))return!1
return b3.$2(j,new A.bKx(w,i))}a6=B.c("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1,!1)
if(a6.b.test(a9)){h=l.e
if(h==null)h=0
if(h<2||h>30)return!1
return b3.$2(B.d([b1],x.R),new A.bKy(h))}f=B.c("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1,!1).p(a9)
if(f!=null){v=a5.$1(f.b[1])
h=l.e
if(h==null)h=0
if(v==null||h<2||h>30)return!1
return b3.$2(B.d([v],x.R),new A.bKz(h))}e=B.c("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1,!1).p(a9)
if(e!=null){v=a5.$1(e.b[1])
if(v==null)return!1
i=a7.fm(l,b2.mD(v))
d=Math.abs(v.a)
if(i<=d||i>d*1.6)return!1
return b3.$2(B.d([v],x.R),new A.bKA(i,d))}i=a7.fm(l,D.cu)
a0=B.c("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1,!1).p(a9)
a1=B.c("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1,!1).p(a9)
a6=a0==null
a2=a6?a1:a0
if(a2==null)return!1
t=B.d([],x.q)
for(a3=a2.b,a4=1;a4<=a3.length-1;++a4)t.push(a3[a4])
v=a5.$1(B.a2(new B.i7(t,x.X)))
if(v!=null)a6=!a6&&i>=Math.abs(v.a)
else a6=!0
if(a6)return!1
return b3.$2(B.d([v],x.R),new A.bKB(a9,i,a0))},
efL(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.c("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1,!1).p(a2)
if(a0==null)w=null
else{v=a1.a.gjd()
u=a0.b[1]
u.toString
w=v.nO(u)}if(w!=null)return a7.$2(new B.k(a4,new A.bLg(),B.r(a4).i("k<1>")),new A.bLh(w))
if(B.c("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1,!1).p(a2)!=null){t=C.a.ij(a3.a,new A.bLi())
v=B.d([],x.U)
for(u=a3.a,u=B.b0(u,t+1,null,B.r(u).c),s=u.$ti,u=new B.b6(u,u.gC(0),s.i("b6<aN.E>")),s=s.i("aN.E");u.q();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.an)v.push(r)}q=a1.a.px(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aX()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fF(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.c("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1,!1)
if(v.b.test(a2)){v=a6.t6(a2)
o=v==null?null:B.aE(v.a)
v=B.y(a3.a,x.F)
n=new A.qr(v)
v=a1.d
A.a3A(n,v,!1)
u=n.a
m=B.a2(new B.k(u,new A.bLm(),B.r(u).i("k<1>")))
if(o!=null&&m!=null){u=o.aX()
u.db=null
u.p8(m.w,v)
a1.f.push(u)
return!0}}v=B.c("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1,!1)
l=v.b.test(a2)
v=B.c("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.d([a5],x.R),new A.bLn())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.c("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1,!1)
v=v.b.test(a2)?new B.k(a4,new A.bLo(),B.r(a4).i("k<1>")):B.d([a5],x.R)
return a7.$2(v,new A.bLp())}k=B.c("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1,!1).p(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.t6(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bLq())}i=B.c("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1,!1).p(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.t6(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bLr())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.c("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1,!1)
if(v.b.test(a2)&&h.z!=null&&C.a.gG(a4).z==null)return a7.$2(B.d([C.a.gG(a4)],x.R),new A.bLs(h))
g=B.c("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1,!1).p(a2)
if(g!=null&&C.a.aP(a4,new A.bLt())){f=C.a.ca(a4,0,new A.bLj(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bLk(a4,f,C.c.F(v,B.c("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.c("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1,!1)
if(u.b.test(a2)){v=B.c("round|revers|versa|swap|switch|mix",!0,!1,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.a.gG(a4)
v=e.a
u=d.a
return a7.$2(B.d([e,d],x.R),new A.bLl(e,Math.abs(u),Math.abs(v)))}return!1},
efN(d,e){var w,v,u=new A.bLZ(),t=new A.bM_(d,e)
e.bX(B.c("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bLN())
e.bX(B.c("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bLO())
e.bX(B.c("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1,!1),new A.bLP(u,t))
e.bX(B.c("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1,!1),new A.bLR(t,u))
e.bX(B.c("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1,!1),new A.bLS(t,d,u))
e.bX(B.c("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1,!1),new A.bLT(u,t))
e.bX(B.c("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1,!1),new A.bLU(u,d))
e.bX(B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1,!1),new A.bLV(u,t))
w=e.a
if(new B.k(w,new A.bLW(),B.r(w).i("k<1>")).gC(0)===2){w=B.c("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1,!1)
v=e.gc4()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bX(B.c("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1,!1),new A.bLX(w))
w=w.a
if(w!=null){e.bX(B.c("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1,!1),new A.bLY(t,d,w,u))
e.bX(B.c("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1,!1),new A.bLQ())}}},
e8k(d,e){var w=x.N,v=x.v
return new A.Hc(d,e,B.D(w,x.B),B.d([],x.s),C.j,B.D(w,v),B.D(w,v))},
lA(d){return d.length===0?d:d[0].toUpperCase()+C.c.aa(d,1)},
e8m(d){var w,v,u,t,s,r=A.d2(d)
A.a3A(r,new B.Z(Date.now(),0,!1),!1)
w=A.H6(A.di(r.a),r.a)
if(w!=null)return B.d([C.c.F(w.c,B.c("^(?:the|a|an|my) ",!0,!1,!1),"")],x.s)
v=B.d([],x.s)
for(u=A.vk(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.b0(v,0,B.cC(3,"count",x.S),x.N).dJ(0)},
e8n(d){var w=A.d2(d).a,v=A.H6(A.di(w),w),u=v==null?null:B.a2(v.e.a)
return u==null?"":$.AR().h(0,u).a},
d2d(d,e){if(e!=null&&A.y2(e.b)===A.y2(d.c))return""
return A.lA(B.E(d.d,"_"," "))},
vk(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.an){t=u.c
s=$.jf().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e8l(d){var w=B.r(d).i("k<1>")
w=B.JH(new B.k(d,new A.aJV(),w),3,w.i("w.E"))
w=B.iu(w,new A.aJW(),B.J(w).i("w.E"),x.N).ac(0," ")
return A.lA(B.E(w,"_"," "))},
asE:function asE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
caD:function caD(d){this.a=d},
caB:function caB(d){this.a=d},
caC:function caC(){},
caE:function caE(){},
cax:function cax(d){this.a=d},
cay:function cay(){},
caw:function caw(d,e){this.a=d
this.b=e},
cau:function cau(){},
caz:function caz(){},
caA:function caA(d){this.a=d},
cav:function cav(d){this.a=d},
cbp:function cbp(d){this.a=d},
cbq:function cbq(){},
cbe:function cbe(d){this.a=d},
cbf:function cbf(){},
cbj:function cbj(){},
cbl:function cbl(){},
cbm:function cbm(){},
c9j:function c9j(){},
c9k:function c9k(){},
cbs:function cbs(){},
cbt:function cbt(){},
cbu:function cbu(){},
cbv:function cbv(){},
cbw:function cbw(d){this.a=d},
c8a:function c8a(){},
c8b:function c8b(){},
c9t:function c9t(){},
c9u:function c9u(){},
c9r:function c9r(){},
c9v:function c9v(){},
c9x:function c9x(d){this.a=d},
c9y:function c9y(){},
c9z:function c9z(){},
c9A:function c9A(d){this.a=d},
c9m:function c9m(){},
c9n:function c9n(){},
c9o:function c9o(){},
c9p:function c9p(){},
c9q:function c9q(){},
ca0:function ca0(d,e,f){this.a=d
this.b=e
this.c=f},
c9Z:function c9Z(d){this.a=d},
cap:function cap(d){this.a=d},
can:function can(){},
cao:function cao(){},
caq:function caq(){},
car:function car(d){this.a=d},
cam:function cam(){},
cas:function cas(){},
cat:function cat(){},
c9M:function c9M(){},
c9N:function c9N(){},
c9F:function c9F(){},
c9G:function c9G(){},
c9O:function c9O(){},
c9V:function c9V(){},
c9X:function c9X(){},
c9I:function c9I(){},
c9K:function c9K(d,e,f){this.a=d
this.b=e
this.c=f},
c9L:function c9L(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c9P:function c9P(d){this.a=d},
c9Q:function c9Q(){},
c9R:function c9R(){},
c9b:function c9b(){},
c9c:function c9c(){},
c9a:function c9a(){},
c9d:function c9d(){},
c99:function c99(){},
c9e:function c9e(){},
c98:function c98(){},
c8s:function c8s(d){this.a=d},
c8t:function c8t(){},
c8u:function c8u(d){this.a=d},
c8F:function c8F(){},
c8G:function c8G(){},
c8H:function c8H(){},
c8I:function c8I(){},
c8K:function c8K(d){this.a=d},
c8r:function c8r(){},
c8J:function c8J(){},
c8L:function c8L(){},
cab:function cab(){},
cac:function cac(){},
cad:function cad(){},
cae:function cae(){},
c8e:function c8e(d){this.a=d},
c8f:function c8f(){},
c8g:function c8g(){},
c8i:function c8i(){},
c8j:function c8j(d){this.a=d},
c9l:function c9l(){},
caR:function caR(){},
caS:function caS(){},
caT:function caT(){},
caG:function caG(d){this.a=d},
caH:function caH(d){this.a=d},
caI:function caI(){},
caP:function caP(){},
caQ:function caQ(){},
caJ:function caJ(){},
caK:function caK(){},
caL:function caL(){},
caM:function caM(){},
caN:function caN(){},
caO:function caO(){},
caF:function caF(d){this.a=d},
c8q:function c8q(d){this.a=d},
c8U:function c8U(){},
c8V:function c8V(){},
c8W:function c8W(){},
c90:function c90(){},
c91:function c91(){},
c92:function c92(){},
c93:function c93(d){this.a=d},
c94:function c94(){},
caX:function caX(){},
caY:function caY(){},
ca9:function ca9(){},
cb9:function cb9(d){this.a=d},
cba:function cba(d,e,f){this.a=d
this.b=e
this.c=f},
cbc:function cbc(d){this.a=d},
caZ:function caZ(){},
cb_:function cb_(d){this.a=d},
cb0:function cb0(d){this.a=d},
cb1:function cb1(d){this.a=d},
cb2:function cb2(d){this.a=d},
kI:function kI(d,e){this.a=d
this.b=e},
zT:function zT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bIl:function bIl(){},
bHJ:function bHJ(){},
bHK:function bHK(d){this.a=d},
bHL:function bHL(){},
bHM:function bHM(){},
bHN:function bHN(d){this.a=d},
bHO:function bHO(){},
bI_:function bI_(){},
bI0:function bI0(){},
bI1:function bI1(){},
bIc:function bIc(){},
bId:function bId(){},
bIe:function bIe(){},
bIf:function bIf(){},
bIg:function bIg(d){this.a=d},
bIh:function bIh(d){this.a=d},
bIi:function bIi(d){this.a=d},
bIj:function bIj(){},
bI2:function bI2(){},
bHI:function bHI(){},
bHm:function bHm(){},
bHn:function bHn(){},
bHo:function bHo(){},
bHy:function bHy(){},
bHz:function bHz(){},
bHA:function bHA(){},
bHB:function bHB(){},
bHC:function bHC(){},
bHD:function bHD(){},
bHE:function bHE(){},
bHW:function bHW(){},
bHX:function bHX(){},
bKL:function bKL(){},
bKM:function bKM(d){this.a=d},
bKN:function bKN(){},
bKY:function bKY(){},
bL5:function bL5(){},
bLd:function bLd(d){this.a=d},
bLf:function bLf(){},
bLc:function bLc(d,e){this.a=d
this.b=e},
bL6:function bL6(){},
bL7:function bL7(d){this.a=d},
bLe:function bLe(d,e,f){this.a=d
this.b=e
this.c=f},
bL8:function bL8(d){this.a=d},
bL9:function bL9(d,e,f){this.a=d
this.b=e
this.c=f},
bLa:function bLa(d){this.a=d},
bLb:function bLb(d){this.a=d},
bKO:function bKO(){},
bKP:function bKP(d){this.a=d},
bKQ:function bKQ(d){this.a=d},
bKR:function bKR(d){this.a=d},
bKS:function bKS(d){this.a=d},
bKT:function bKT(d,e){this.a=d
this.b=e},
bKU:function bKU(d,e,f){this.a=d
this.b=e
this.c=f},
bKV:function bKV(d){this.a=d},
bKW:function bKW(d){this.a=d},
bKX:function bKX(d){this.a=d},
bKZ:function bKZ(d){this.a=d},
bL_:function bL_(d){this.a=d},
bL0:function bL0(d,e,f){this.a=d
this.b=e
this.c=f},
bL1:function bL1(d,e,f){this.a=d
this.b=e
this.c=f},
bL2:function bL2(d){this.a=d},
bL3:function bL3(d){this.a=d},
bL4:function bL4(d,e,f){this.a=d
this.b=e
this.c=f},
bLH:function bLH(d){this.a=d},
bLz:function bLz(d,e){this.a=d
this.b=e},
bLx:function bLx(){},
bLy:function bLy(d,e){this.a=d
this.b=e},
bLA:function bLA(d,e){this.a=d
this.b=e},
bLw:function bLw(d){this.a=d},
bLB:function bLB(){},
bLC:function bLC(){},
bLD:function bLD(d){this.a=d},
bLE:function bLE(){},
bLF:function bLF(d){this.a=d},
bLv:function bLv(d){this.a=d},
bLG:function bLG(){},
bLu:function bLu(){},
bKK:function bKK(d){this.a=d},
bKt:function bKt(){},
bKu:function bKu(){},
bKv:function bKv(){},
bKC:function bKC(d,e,f){this.a=d
this.b=e
this.c=f},
bKD:function bKD(d,e,f){this.a=d
this.b=e
this.c=f},
bKE:function bKE(d,e,f){this.a=d
this.b=e
this.c=f},
bKF:function bKF(d,e,f){this.a=d
this.b=e
this.c=f},
bKG:function bKG(){},
bKH:function bKH(){},
bKI:function bKI(d){this.a=d},
bKJ:function bKJ(d){this.a=d},
bKw:function bKw(d){this.a=d},
bKx:function bKx(d,e){this.a=d
this.b=e},
bKy:function bKy(d){this.a=d},
bKz:function bKz(d){this.a=d},
bKA:function bKA(d,e){this.a=d
this.b=e},
bKB:function bKB(d,e,f){this.a=d
this.b=e
this.c=f},
bLg:function bLg(){},
bLh:function bLh(d){this.a=d},
bLi:function bLi(){},
bLm:function bLm(){},
bLn:function bLn(){},
bLo:function bLo(){},
bLp:function bLp(){},
bLq:function bLq(){},
bLr:function bLr(){},
bLs:function bLs(d){this.a=d},
bLt:function bLt(){},
bLj:function bLj(){},
bLk:function bLk(d,e,f){this.a=d
this.b=e
this.c=f},
bLl:function bLl(d,e,f){this.a=d
this.b=e
this.c=f},
bLZ:function bLZ(){},
bM_:function bM_(d,e){this.a=d
this.b=e},
bM0:function bM0(){},
bLN:function bLN(){},
bLO:function bLO(){},
bLP:function bLP(d,e){this.a=d
this.b=e},
bLR:function bLR(d,e){this.a=d
this.b=e},
bLS:function bLS(d,e,f){this.a=d
this.b=e
this.c=f},
bLM:function bLM(){},
bLT:function bLT(d,e){this.a=d
this.b=e},
bLL:function bLL(){},
bLU:function bLU(d,e){this.a=d
this.b=e},
bLK:function bLK(){},
bLV:function bLV(d,e){this.a=d
this.b=e},
bLJ:function bLJ(){},
bLW:function bLW(){},
bLX:function bLX(d){this.a=d},
bLI:function bLI(){},
bLY:function bLY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLQ:function bLQ(){},
Hc:function Hc(d,e,f,g,h,i,j){var _=this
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
aK5:function aK5(){},
aK6:function aK6(){},
aKc:function aKc(){},
aK_:function aK_(d){this.a=d},
aK0:function aK0(d,e){this.a=d
this.b=e},
aJY:function aJY(d){this.a=d},
aJX:function aJX(d){this.a=d},
aJZ:function aJZ(){},
aK7:function aK7(){},
aK8:function aK8(){},
aK1:function aK1(){},
aKd:function aKd(){},
aKe:function aKe(){},
aKa:function aKa(d){this.a=d},
aKb:function aKb(d,e){this.a=d
this.b=e},
aK9:function aK9(){},
aK2:function aK2(){},
aK3:function aK3(){},
aK4:function aK4(d){this.a=d},
aJV:function aJV(){},
aJW:function aJW(){},
bXE(d,e){var w,v,u=A.di(A.d2(d).a),t=A.di(A.d2(e).a),s=B.c("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.K(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.p)(u),++v)s.A(0,u[v].e.a)
if(!C.a.u(t,new A.bXF(s)))s=s.j(0,"home")&&C.a.u(t,new A.bXG())
else s=!0
return s},
egk(d){var w=B.c("\\d",!1,!1,!1)
return w.b.test(d)&&C.a.u(A.di(A.d2(d).a),new A.bXB())},
dki(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
egm(d,e){var w,v,u,t=B.E(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.c("\\d",!1,!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.db0()
if(w.b.test(t)){if(e!=null){w=B.c("\\b(?:the|my|a|of)\\W*$",!1,!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dL4()
if(w.b.test(t))return e!=null
w=$.db_()
if(w.b.test(t)){w=$.azw()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.d5e(t)
u=A.dki(e)
w=!1
if(v!=null)if(A.di(A.d2(v).a).length!==0)w=u==null||u.length===0||!A.bXE(u,v)
return w},
egl(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.db0()
if(u.b.test(w))return A.egk(v)?null:d+" "+e
u=B.c("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1,!1)
if(!u.b.test(w)){u=B.c("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.c("\\d",!1,!1,!1)
if(u.b.test(v)){u=B.c("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1,!1)
u=A.di(A.d2(B.E(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
dkj(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.E(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dL1().p(g).b[0]
v=w.length
if(v!==0){u=A.dkj(C.c.aa(g,v))
return u==null?h:w+u}t=$.d5f
if(t==="")t=h
v=!1
if($.dkk){s=$.azv()
if(s.b.test(g)){v=$.azw()
v=!v.b.test(g)}}if(v){r=$.dL0().p(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.c("\\d",!1,!1,!1)
if(!v.b.test(g))return h
v=$.dL9()
s=C.c.F(g,v," ")
q=B.c("\\byet\\b(?=.*\\d)",!1,!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dL8(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dL5()
if(B.ew(p,n,0))break
p=B.AJ(p,q.a,new A.bYv(s),0)}if(p!==g){v=B.c("\\s+",!1,!1,!1)
return C.c.X(B.E(p,v," "))}v=$.dL_()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.c("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dL3().p(p)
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
return B.e(v[1])+C.h.az(s-q,2)}for(s=$.dL7(),o=0;o<51;++o){q=s[o]
r=q.a.p(p)
if(r!=null){n=$.azw()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.bZ(p,B.c("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1,!1))
s=l.length
if(s>1&&s<5&&C.a.aP(l,new A.bYw())){for(k=1;k<l.length;++k){v=B.c("^(?:the|my) ",!1,!1,!1)
s=l[k]
if(v.b.test(s)&&A.ap7(l[k])==null&&A.ap7(l[k-1])!=null)l[k]="returned "+l[k]}v=B.d([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o)v.push(A.ap7(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bXE(l[s],l[k])}else s=!1
if(s)return h}v=B.d([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o){j=l[o]
q=A.ap7(j)
v.push(q==null?j:q)}return C.a.ac(v,", ")===C.a.ac(l,", ")?h:C.a.ac(v,", ")}i=A.ap7(p)
if(i!=null&&v&&A.bXE(t,i))return h
return i},
ap7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.azw(),h=B.c("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1,!1)
h=B.E(d,h," ")
if(i.b.test(h))return j
i=$.db_()
w=i.b.test(d)
i=$.dLa()
v=i.b.test(d)
i=$.dKW()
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
d=C.c.v(C.c.F(C.c.F(d,B.c("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1,!1),""),B.c("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1,!1),""),$.dKY(),new A.bXC())
i=new A.bXD()
s=$.dL6().p(d)
h=!1
if(s!=null){t=$.azv()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.ar(t,j))/100
o=C.c.dj(d,h.index,q.gbp()," ")}else{n=$.dL2().p(d)
h=!1
if(n!=null){h=$.azv()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.dj(d,h.index,q.gbp()," "+B.e(h[2])+" ")}else{h=$.d0v().ba(0,d)
l=B.y(h,B.J(h).i("w.E"))
if(l.length!==1)return j
q=C.a.gZ(l)
h=q.b
t=h.index
if(A.di(A.d2(C.c.R(d,0,t)).a).length!==0&&A.di(A.d2(C.c.aa(d,q.gbp())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.dj(d,t,q.gbp()," ")
if(p===C.h.hK(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.d5e(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.d5e(o)
return k==null?j:"refund "+k+" "+C.h.az(p,2)},
d5e(d){var w,v=$.dKX(),u=v.p(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.E(d,v," ")
u=$.dLb()
v=B.E(v,u," ")
u=B.c("[^a-z&' -]",!1,!1,!1)
v=B.E(v,u," ")
u=B.c("\\s+",!1,!1,!1)
w=C.c.X(B.E(v,u," "))
return w.split(" ").length>5?null:C.c.X(w+" "+t)},
egn(d){var w,v=null,u=$.dLg().ba(0,d),t=B.y(u,B.J(u).i("w.E"))
if(t.length===1){u=$.dLf()
u=u.b.test(d)}else u=!1
if(u)return C.a.gZ(t).b[0]
if(t.length===1){u=$.dLe()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dLd().p(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.FT().af(w))return v
u=$.dLh()
if(!u.b.test(d)&&A.di(A.d2(d).a).length!==0)return v
return A.dkm(C.c.dj(d,C.a.gZ(t).b.index,C.a.gZ(t).gbp()," "))?C.a.gZ(t).b[0]:v},
dkm(d){var w,v,u,t,s,r=B.d([],x.s)
for(w=B.c("[a-z'\u2019]+",!1,!1,!1).ba(0,d),w=new B.dB(w.a,w.b,w.c),v=x.d;w.q();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.E(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.f19.j(0,r[1])?1:0
r=B.b0(r,s,null,x.N)
w=$.dLi()
return r.aP(0,w.gbd(w))},
egD(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.bZ(p,B.c("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
p=x.s
v=B.d([],p)
u=B.c("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1,!1)
t=q[2]
t.toString
t=u.ba(0,t)
t=new B.dB(t.a,t.b,t.c)
u=x.d
while(t.q()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.d(C.a.ac(w," ").split(" "),p)
if(w.length===2){u=B.c("\\d \\d",!1,!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.a.aP(w,A.eq5())){q=q[0]
q.toString
return q}q=B.d([],p)
for(p=B.bk(w,0,x.N),u=J.ao(p.a),p=p.b,t=new B.bR(u,p);t.q();){r=t.c
r=r>=0?new B.b(p+r,u.gE()):B.a4(B.aZ())
q.push(r.b+" "+v[r.a])}return C.a.ac(q,", ")},
dkw(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.Y0.h(0,C.c.R(u,0,2))
if(t==null){w=D.Y0.h(0,u[0])
w.toString
t=w}v=D.dP9.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
egE(d,e){var w,v=$.dMN().p(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eZ2.j(0,w)&&C.a.aP(d,new A.c21(w))},
dku(d,e){return C.a.u(d.a,new A.c1K(e))},
dkv(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bv(v)
break A}return w},
bv(d){var w=B.c("[^\\d.]",!1,!1,!1)
w=B.dk(B.E(d,w,""))
return w==null?0:w},
egG(d,e){var w=new A.c2X(),v=new A.c2W(w),u=d+" "+e,t=$.db7(),s=!1
if(t.b.test(u)){t=$.lq()
if(!t.b.test(u)){t=$.dN1()
if(!t.b.test(d)){t=B.c("^\\W*and\\b",!1,!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lq()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.egH(d,e,u,w,v)},
egH(d,e,f,g,h){var w=$.dOt()
if(w.b.test(d)){w=$.dOO()
w=!w.b.test(e)}else w=!1
$.uy=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.uy=!1}},
egF(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c2V(),j=$.dMc().p(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dMa().p(d)
if(w!=null){v=B.c("each|apiece|head|person",!1,!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.c("\\b(?:each|all)\\b",!1,!1,!1)
t=u[2]
s=t
s.toString
t=C.c.aa(d,C.c.bn(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iY(v)}v=u[4]
v.toString
v=A.bv(v)
return k.$2(w,v*(r?q:1))}p=$.dMA().p(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bv(v)/2)}o=$.dN9().p(d)
if(o!=null){v=B.c(",|\\band\\b",!1,!1,!1)
u=o.b
t=u[3]
t.toString
q=v.ba(0,B.E(t,", and"," and")).gC(0)
v=u[4]
v.toString
return k.$2(o,A.bv(v)*(q+1))}n=$.dOd().p(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bv(v))}m=$.dLQ().p(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bv(v))}l=$.dMg().p(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bv(v)
k=k[2]
k.toString
k=v<A.bv(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
dky(d,e){var w,v,u,t,s=B.aE(d),r=s==null||!s.e?null:$.dO2().p(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.ar(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.dj(e,0,r.gbp(),B.e(v[1])+B.e(v[2])+".00"):e},
EQ(d){var w,v,u,t,s,r,q
d=C.c.v(C.c.v(C.c.v(C.c.v(d,$.dOV(),new A.c22()),$.dLD(),new A.c23()),$.dLs(),new A.c24()),$.dMm(),new A.c25())
w=$.uy?null:A.dkj(d)
if(w!=null)return w
v=$.uy?null:A.F8(d)
u=A.dkx(v==null?d:v)
if(u!==d)return u
t=$.d8o().p(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.aa(d,s.length)
q=A.dkx(r)
return q===r?u:s+q},
dkx(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.avb(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(A.dov(d),$.dLW(),new A.c26()),$.dLT(),""),$.dLE(),""),$.dLA(),new A.c27()),$.dN0(),""),$.dOK(),new A.c28()),$.dON(),new A.c2j()),$.dMy(),new A.c2u()),$.dNb(),new A.c2F()),$.dO0(),new A.c2Q()),$.dOF(),new A.c2R()),$.dO3(),new A.c2S()),$.dLJ(),new A.c2T()),$.dMr(),new A.c2U()),$.dOI(),new A.c29()),$.dMe(),new A.c2a()),$.dMU(),""),$.dLF(),new A.c2b()),$.dOy(),new A.c2c()),$.dOM(),new A.c2d()),$.dMH(),""),$.dOJ(),""),$.dMp(),new A.c2e()),$.dMK(),""),$.dNX(),new A.c2f()),$.dOU(),new A.c2g()),$.dN3(),"create it"),$.dM0(),new A.c2h()),$.dOl(),new A.c2i()),$.dNt(),new A.c2k()),$.dOL(),new A.c2l())),j=$.dLS().p(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.E("make those "+w+" into one","  "," ")}k=C.c.v(k,$.dMt(),new A.c2m())
v=$.dP8().p(k)
if(v!=null){w=v.b[1]
w.toString
w=A.di(A.d2(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.dkv(u)
t=w[3]
t.toString
s=u-A.bv(t)
if(s>0)k=B.e(w[1])+" "+C.h.az(s,2)}r=$.dOv().p(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dO4().p(k)
if(q!=null){w=q.b[3]
w.toString
w=A.di(A.d2(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dM3().p(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.F(A.egF(C.c.v(k,$.dMq(),new A.c2n())),$.dNk(),""),$.dMl(),"on the 1st"),$.dOf(),new A.c2o()),$.dNP(),new A.c2p()),$.dMM(),new A.c2q()),$.dNI(),new A.c2r()),$.dM1(),new A.c2s()),$.dMW(),new A.c2t()),$.dP9(),new A.c2v()),$.dNT(),new A.c2w()),$.dNo(),new A.c2x()),$.dOY(),new A.c2y()),$.dN5(),new A.c2z())
u=$.dMZ()
w=C.c.v(C.c.v(C.c.v(B.aq(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(B.aq(C.c.F(C.c.F(C.c.v(B.E(w,u,""),$.dP2(),new A.c2A()),$.dLy(),""),$.dNV(),"gas "),$.dNl(),new A.c2B(),null),$.dMV(),new A.c2C()),$.dOn(),"split it "),$.dLK(),"between "),$.dOh(),new A.c2D()),$.dMf(),"split it in half"),$.dMJ(),new A.c2E()),$.dNa(),A.eq6()),$.dMb(),new A.c2G()),$.dLu(),new A.c2H()),$.dLU(),new A.c2I()),$.dMB(),new A.c2J(),null),$.dOm(),new A.c2K()),$.dOG(),new A.c2L()),$.dOC(),new A.c2M())
u=$.dP1()
w=B.E(w,u,"last Saturday")
u=$.dP0()
k=C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(B.E(w,u,"weekly shop"),$.dLI(),"refund for bottles"),$.dMS(),"every month on the 31st"),$.dNB(),new A.c2N()),$.dLN(),"cashback"),$.dMw(),new A.c2O()),$.dOo(),new A.c2P())
if(!$.uy)k=A.aq3(k)
o=$.dNg().p(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dLH().p(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dO7().p(k)
if(m!=null){w=m.b[3]
w.toString
w=A.di(A.d2(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.az(A.bv(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
aq3(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.c20(),b3=$.dNG().p(b4)
if(b3==null)b3=$.dNw().p(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.di(A.d2(w).a).length!==0}else w=!1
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
return b2.$2(w,t)}}s=$.dM9().p(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.di(A.d2(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jv(v,w)/2)}r=$.dOg().p(b4)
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
return b2.$2(u,q/A.iY(w))}p=$.dNM().p(b4)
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
return b2.$2(u,q*(100-A.aq2(w))/100)}o=$.dNO().p(b4)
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
return b2.$2(u,q*(100+A.aq2(w))/100)}n=$.dLM().p(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bv(v)
u=w[1]
u.toString
t=v-A.bv(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dME().p(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bv(v)
u=w[3]
u.toString
t=v-A.bv(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dNE().p(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bv(v)
v=t>0?t:A.aq2(v)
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
return b2.$2(u,A.jv(v,w))}k=$.dOe().p(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dMx().p(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bv(v)
u=w[2]
u.toString
t=v-A.bv(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dLO().p(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bv(v)
u=w[3]
u.toString
t=v-A.bv(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dO9().p(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dMC().p(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dOp().p(b4)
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
return b2.$2(u,q/A.iY(w))}e=$.dMn().p(b4)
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
return b2.$2(w,t)}}d=$.dMD().p(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jv(v,w)/2)}a0=$.dNC().p(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jv(v,q)
w=D.kQ.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dNp().p(b4)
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
return b2.$2(u,a2*(100-A.aq2(w))/100)}a3=$.dNq().p(b4)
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
return b2.$2(u,a2*(100-A.aq2(w))/100)}a4=$.dNm().p(b4)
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
return b2.$2(w,t)}}for(w=$.dNH(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.p(b4)
if(a6==null)continue
a7=new A.c2_(a6)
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
b0=B.b2(a8,null)
a8=b0==null?D.XV.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kQ.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.f0n.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dNn().p(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.di(A.d2(w).a).length===0}else w=!1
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
return b2.$2(w,t)}}w=A.F8(b4)
return w==null?b4:w},
ZN(d){var w,v,u,t,s=B.K(x.V)
for(w=B.c("\\d+(?:\\.\\d+)?",!1,!1,!1).ba(0,d),w=new B.dB(w.a,w.b,w.c),v=x.d;w.q();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.B(0,B.cH(t))}return s},
c2Y(d,e){var w,v,u,t,s,r,q=$.dKZ()
if(q.b.test(d)){q=$.d0v()
q=q.b.test(e)&&A.di(A.d2(e).a).length!==0}else q=!1
if(q)return!1
w=$.uy
$.d5x=$.uy=!0
q=d+" "+e
v=A.EQ(q)
u=A.aq3(v)
t=A.aq3(A.EQ(d))
s=A.aq3(A.EQ(e))
$.uy=w
$.d5x=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.eht(d,e))return!0
r=A.ZN(q)
return r.Pq(A.ZN(t))&&r.Pq(A.ZN(s))&&!r.Pq(A.ZN(u))},
aq2(d){var w=B.b2(d,null)
if(w==null)w=D.dQG.h(0,d.toLowerCase())
return w==null?0:w},
jv(d,e){var w=A.bv(e),v=A.di(A.d2(d).a),u=B.c("^\\D*\\d{3,4}\\D*$",!1,!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.a.gG(v).e.b*12?w/100:w},
egB(d){return A.di(A.d2(d).a).length!==0},
egC(k9,l0,l1,l2,l3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3=null,k4="same again",k5="delete that",k6="swap them",k7=$.db7().p(l2),k8=k7==null?k3:k7.b[1]
if(k8!=null){k7=C.c.bZ(k8,B.c("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
w=B.r(k7).i("k<1>")
v=B.y(new B.k(k7,new A.c1L(),w),w.i("w.E"))
if(v.length>1){u=B.d([],x.R)
for(k7=v.length,w=x.a,t=l1,s=0;s<v.length;v.length===k7||(0,B.p)(v),++s,t=q){r=l0.b_(C.j,"create a category "+v[s],l3)
q=B.y(t,w)
p=r.b
C.a.A(q,p)
C.a.A(u,p)}k9.bV=k9.b2=k9.bk=""
return new E.L(t,u,F.aR)}}k7=B.d([],x.R)
for(w=l1.length,s=0;s<l1.length;l1.length===w||(0,B.p)(l1),++s){o=l1[s]
if(o.e)q=!(o.x!=null&&o.w!=null)&&!o.at
else q=!1
if(q)k7.push(o)}n=new A.c1Z(k9,l1)
m=$.dNU().p(l2)
l=m==null?k3:l0.rf("move 1 to "+B.e(m.b[1]))
if(l!=null){w=B.r(l1).i("k<1>")
o=B.aE(new B.k(new B.k(l1,new A.c1M(),w),new A.c1N(l),w.i("k<w.E>")))
if(o!=null){k7=m.b[2]
k7.toString
return n.$2(o,C.h.a6(A.bv(k7)*100))}}w=$.dMO()
if(w.b.test(l2)){k=B.aE(new B.k(l1,new A.c1P(),B.r(l1).i("k<1>")))
if(k==null)return new E.L(l1,C.j,B.K(x.a))
k.e=!0
k.db=null
k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.aM([k],x.a))}j=B.aE(l1)
i=B.aE(k9.jW)
w=!1
if(j!=null)if(i!=null)if(j.e)if(i.e)if(l1.length===k9.jW.length)if(j.a===i.a){q=j.c
p=i.c
if(q!==p)if(p.length!==0){q=B.c("\\d",!0,!1,!1)
p=k9.eq
if(!q.b.test(p)){w=$.dLz()
w=w.b.test(l2)}}}if(w){j.db=null
j.db=j.aX()
j.c=i.c
j.b=i.b
k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.aM([j],x.a))}h=B.aE(l1)
w=!1
if(h!=null){if(h.e)w=!(h.x!=null&&h.w!=null)
o=h}else o=k3
if(w){g=$.dMT().p(l2)
if(g==null)g=$.db3().p(l2)
if(g!=null){w=o.a
q=g.b[1]
q.toString
q=Math.abs(w)>A.bv(q)*100
w=q}else w=!1
if(w)k9.bS="minus "+B.e(g.b[1])
w=$.dOB().p(l2)
f=w==null?k3:w.b[1]
if(f!=null){w=$.dOP()
q=o.c
w=w.b.test(q)}else w=!1
if(w)k9.bS="and water bill "+f}w=$.dLr().p(l2)
e=w==null?k3:w.b[1]
if(e!=null&&l1.length!==0)k9.bS="make it "+e
w=$.dOr()
if(w.b.test(l2)){w=B.aE(l1)
w=(w==null?k3:w.z)==null}else w=!1
if(w)k9.bS="monthly"
d=B.aE(l1)
w=!1
if(d!=null){if(d.e)w=!(d.x!=null&&d.w!=null)
o=d}else o=k3
if(w){a0=$.dMi().p(l2)
w=$.dNJ().p(l2)
a1=w==null?k3:w.b[1]
w=$.dLl().p(l2)
a2=w==null?k3:w.b[1]
a3=A.d2(l2).a
if(a3.length===1&&C.a.gZ(a3).a===D.a4){w=C.a.gZ(a3).e
if((w==null?0:w)>=100){w=C.a.gZ(a3).e
w.toString
a4=w}else{w=C.a.gZ(a3).d
a4=w}}else a4=0
a5=$.dLt().p(l2)
w=$.dLV().p(l2)
if(w==null)a6=k3
else{w=w.b[1]
a6=w==null?k3:w.toLowerCase()}w=$.dNv()
if(w.b.test(l2))k9.bS="twice"
w=$.dNs()
if(w.b.test(l2))k9.bS=k4
w=$.dO1().p(l2)
a7=w==null?k3:w.b[1]
if(a7!=null)k9.bS="another "+a7
if(a0!=null){w=a0.b
q=w[1]
if(q==null){w=w[2]
w.toString}else w=q
a8=C.h.a6(A.bv(w)*100)
w=Math.abs(o.a)
if(a8<w)return n.$2(o,w+a8)}w=$.dbb().p(l2)
a9=w==null?k3:w.b[1]
if(a9!=null&&A.bv(a9)*100>Math.abs(o.a))k9.bS="make it "+a9
w=$.dO_().p(l2)
b0=w==null?k3:w.b[1]
if(b0!=null&&o.a<0&&A.bv(b0)*100<Math.abs(o.a))k9.bS="minus "+b0
w=$.dOk().p(l2)
b1=w==null?k3:w.b[1]
if(b1!=null)return n.$2(o,Math.abs(o.a)*A.iY(b1))
b2=$.dNQ().p(l2)
if(b2!=null){k7=b2.b
w=k7[1]
w.toString
w=A.iY(w)
k7=k7[2]
k7.toString
a8=w*C.h.a6(A.bv(k7)*100)
return a8===Math.abs(o.a)?new E.L(l1,C.j,B.K(x.a)):n.$2(o,a8)}b3=$.dNW().p(l2)
w=!1
if(b3!=null){q=b3.b
p=q[2]
p.toString
if(A.dku(l0,p)){w=q[2]
w.toString
w=!C.c.ad(w,"saving")}b4=b3}else b4=k3
if(w){w=b4.b
k9.bS="another booking, "+B.e(w[2])+" "+B.e(w[1])}w=$.dOA().p(l2)
b5=w==null?k3:w.b[1]
if(b5!=null)k9.bS="delete "+b5
w=$.dNc().p(l2)
b6=w==null?k3:w.b[1]
if(b6!=null){w=A.dku(l0,b6)
b7=b6}else{b7=k3
w=!1}if(w)k9.bS="put it under "+B.e(b7)
if(a1!=null&&A.bv(a1)*100<Math.abs(o.a))k9.bS="make it "+a1
if(a2!=null&&A.bv(a2)*150<Math.abs(o.a)){n.$2(o,C.h.a6(A.bv(a2)*100))
k9.bS="monthly"}w=!1
if(a5!=null)if(o.a>0){w=$.dMQ()
q=k9.eq
w=w.b.test(q)&&!k9.m9}if(w){w=a5.b
k9.bS=B.e(w[1])+" gave me "+B.e(w[2])}if(C.e.S(a4,100)!==0){w=Math.abs(o.a)
w=C.e.S(w,100)===0&&C.e.a7(a4,100)===C.e.a7(w,100)}else w=!1
if(w)k9.bS="make it "+C.h.az(a4/100,2)
w=$.dLx()
if(w.b.test(l2)&&l1.length>1&&k9.jW.length===0)k9.bS="put it together"
w=$.dNz().p(l2)
b8=w==null?k3:w.b[1]
if(b8!=null&&C.c.bJ(o.c.toLowerCase()," bill")){o.db=null
o.db=o.aX()
o.c=A.lA(b8)
return new E.L(l1,C.j,B.aM([o],x.a))}if(!(a6!=null&&C.a.u(B.d(o.c.toLowerCase().split(" "),x.s),new A.c1Q(a6)))){w=$.dMv()
w=w.b.test(l2)}else w=!0
if(w)return new E.L(l1,C.j,B.K(x.a))}b9=$.dOb().p(l2)
if(b9!=null)k9.bS="scrap that, "+B.e(b9.b[1])
c0=$.db5().p(l2)
if(c0!=null){w=c0.b
k9.bS=B.e(w[2])+" of that was "+B.e(w[1])}w=!1
if(l1.length>1)if(k9.jW.length===0){w=$.dbc().p(l2)
w=(w==null?k3:w.b[1])!=null}if(w)k9.bS="all "+B.e($.dbc().p(l2).b[1])
if(l1.length!==0){w=$.dLC()
w=w.b.test(l2)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dMG().p(l2)
c1=w==null?k3:w.b[1]
if(c1!=null&&l1.length!==0)k9.bS="no "+c1
w=$.dM7()
if(w.b.test(l2)){w=$.db2()
q=k9.eq
w=!w.b.test(q)}else w=!1
if(w)k9.bS=k5
w=$.dNN().p(l2)
c2=w==null?k3:w.b[1]
if(c2!=null){w=$.dba()
q=k9.eq
w=w.b.test(q)}else w=!1
if(w)k9.bS=c2+" percent off"
w=$.dba()
if(w.b.test(l2))return new E.L(l1,C.j,B.K(x.a))
c3=B.aE(l1)
if(c3!=null&&c3.e&&c3.x!=null&&c3.w!=null){w=$.dNx().p(l2)
c4=w==null?k3:w.b[1]
if(c4!=null)return n.$2(c3,C.h.a6(A.bv(c4)*100))
w=$.dNS().p(l2)
c5=w==null?k3:w.b[1]
if(c5!=null)return n.$2(c3,Math.abs(c3.a)+C.h.a6(A.bv(c5)*100))}if(k7.length===0)return k3
c6=C.a.gG(k7)
w=$.dLX()
if(w.b.test(l2)){w=B.d([],x.t)
for(q=B.c("\\d",!1,!1,!1).ba(0,l2),q=new B.dB(q.a,q.b,q.c),p=x.d;q.q();){b4=q.d
c7=(b4==null?p.a(b4):b4).b[0]
c7.toString
w.push(B.ar(c7,k3))}if(B.bk(w,0,x.S).aP(0,new A.c1R(w)))return new E.L(l1,C.j,B.K(x.a))}w=$.dOz()
if(w.b.test(l2)&&k7.length>1){o=k7[k7.length-2]
c8=Math.abs(o.a)-Math.abs(c6.a)
if(c8>0)return n.$2(o,c8)}w=$.dNy()
q=k9.eq
if(w.b.test(q)){w=$.d8t()
w=w.b.test(l2)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dP5().p(l2)
c9=w==null?k3:w.b[1]
if(c9!=null&&C.h.a6(A.bv(c9)*100)===Math.abs(c6.a))return new E.L(l1,C.j,B.K(x.a))
w=$.dNY().p(l2)
d0=w==null?k3:w.b[1]
if(d0!=null)k9.bS="no it was "+d0
w=$.dLB().p(l2)
d1=w==null?k3:w.b[1]
if(d1!=null)k9.bS="put that in a new category "+d1
d2=$.dMz().p(l2)
if(d2!=null)if(d2.b[1]==null){w=B.c("already",!1,!1,!1)
w=w.b.test(l2)}else w=!0
else w=!1
if(w)k9.bS=k5
d3=$.dOR().p(l2)
if(d3!=null){w=d3.b
d4=w[2]
if(d4==null){q=w[3]
q.toString
d4=q}d5=w[1]
if(d5==null){w=w[4]
w.toString
d5=w}if(A.bv(d4)*100<Math.abs(c6.a))k9.bS=d4+" of that was "+d5}w=$.dM5().p(l2)
d6=w==null?k3:w.b[1]
if(d6!=null){w=B.c("\\b(?:back|return|refund)",!1,!1,!1)
w=w.b.test(l2)}else w=!1
if(w)k9.bS="minus "+d6
w=$.dLR().p(l2)
d7=w==null?k3:w.b[1]
if(d7!=null){w=B.c("^(?:that|it|this|the last one)$",!1,!1,!1)
k9.bS=w.b.test(d7)?k5:"delete "+d7}if(c6===C.a.gG(l1))for(w=$.dMY(),s=0;s<31;++s){q=w[s]
d8=q.b
b4=q.a.p(l2)
if(b4==null)continue
w=b4.b
if(w.length-1>0){q=w[1]
q.toString}else q=""
q=B.h7(d8,"{1}",q,0)
if(w.length-1>1){w=w[2]
w.toString}else w=""
k9.bS=B.h7(q,"{2}",w,0)
break}w=$.dML().p(l2)
d9=w==null?k3:w.b[1]
if(!(C.a.u($.dLP(),new A.c1S(l2))&&l0.rf(l2)==null))w=d9!=null&&C.h.a6(A.bv(d9)*100)===Math.abs(c6.a)
else w=!0
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dMP()
if(!w.b.test(l2)){w=$.dP_()
if(w.b.test(l2)){w=$.dNK()
q=k9.eq
w=!w.b.test(q)}else w=!1}else w=!0
if(w)return new E.L(l1,C.j,B.K(x.a))
e0=$.dN2().p(l2)
e1=$.dOD().p(l2)
if(c6===C.a.gG(l1))w=(e0==null?e1:e0)!=null
else w=!1
if(w){if(e0!=null)e2=A.dkw(e0)
else{e1.toString
e2=1-A.dkw(e1)}if(e2>0&&e2<1)return n.$2(c6,C.h.a6(Math.abs(c6.a)*e2))}w=$.dNj().p(l2)
e3=w==null?k3:w.b[1]
if(e3!=null)k9.bS="add a note "+e3
w=$.dO8()
if(w.b.test(l2))k9.bS=k4
e4=new A.c1X(k7)
e5=$.dOs().p(l2)
e6=$.dMF().p(k9.eq)
w=!1
if(e5!=null)if(e6!=null){w=e5.b[1]
w.toString
w=C.h.a6(A.bv(w)*100)
q=e6.b[1]
q.toString
q=w*A.iY(q)===Math.abs(c6.a)
w=q}if(w)return new E.L(l1,C.j,B.K(x.a))
e7=$.dOj().p(l2)
if(e7!=null){w=e7.b[1]
w.toString
a8=C.h.a6(A.bv(w)*100)
if(a8>0&&a8<Math.abs(c6.a))return n.$2(c6,a8)}e8=$.db4().p(l2)
if(e8!=null){w=e8.b[1]
w.toString
w=e4.$1(w)!=null}else w=!1
if(w)k9.bS="delete "+B.e(e8.b[1])
e9=$.dMo().p(l2)
if(e9!=null){w=e9.b[1]
w.toString
w=e4.$1(w)!=null}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
f0=$.dM_().p(l2)
if(f0!=null){w=f0.b[1]
w.toString
f1=e4.$1(w)
if(f1!=null){f1.db=null
f1.db=f1.aX()
k7=f1.d
f1.d=B.ak(B.C(k7),B.H(k7),B.a9(k7)-1,0,0,0,0)
k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.aM([f1],x.a))}}f2=$.dN8().p(l2)
if(f2!=null){w=f2.b
q=w[1]
q.toString
o=e4.$1(q)
q=w[3]
q.toString
a8=C.h.a6(A.bv(q)*100)
if(o!=null){q=o.a
w=w[2]
w.toString
w=Math.abs(q)===C.h.a6(A.bv(w)*100)}else w=!1
if(w)return n.$2(o,a8)}f3=$.dOu().p(l2)
if(f3!=null){w=f3.b
q=w[2]
q.toString
f4=new B.k(k7,new A.c1T(C.h.a6(A.bv(q)*100)),x.i)
if(f4.gC(0)===1){k7=f4.gZ(0)
w=w[1]
w.toString
return n.$2(k7,C.h.a6(A.bv(w)*100))}}f5=$.dOT().p(l2)
if(f5!=null){w=f5.b
q=w[1]
q.toString
o=e4.$1(q)
if(o!=null){k7=w[2]
k7.toString
return n.$2(o,C.h.a6(A.bv(k7)*100))}}f6=$.dOE().p(l2)
if(f6!=null){w=f6.b
q=w[2]
q.toString
o=e4.$1(q)
if(o!=null){k7=o.a
w=w[1]
w.toString
return n.$2(o,Math.abs(k7)+C.h.a6(A.bv(w)*100))}}if(k7.length===2){w=$.dOX()
w=w.b.test(l2)}else w=!1
if(w)k9.bS=k6
f7=$.dM6().p(l2)
if(f7!=null){w=f7.b[1]
w.toString
w=e4.$1(w)!=null
b4=f7}else{b4=k3
w=!1}if(w)k9.bS="delete "+B.e(b4.b[1])
f8=$.dM4().p(l2)
w=!1
if(f8!=null){q=f8.b
p=q[1]
p.toString
if(e4.$1(p)!=null){w=q[2]
w.toString
w=A.di(A.d2(w).a).length!==0}b4=f8}else b4=k3
if(w){w=b4.b
k9.bS="delete "+B.e(w[1])+", "+B.e(w[2])}w=$.dOZ().p(l2)
f9=w==null?k3:w.b[1]
w=c6.db
g0=w==null?k3:Math.abs(w.a)
if(f9!=null&&g0!=null&&C.h.a6(g0/2)===Math.abs(c6.a))return n.$2(c6,C.h.a6(g0/A.iY(f9)))
g1=B.a2(new B.k(k7,new A.c1U(),x.i))
if(g1!=null){w=$.dLn()
w=w.b.test(l2)}else w=!1
if(w){for(w=k7.length,s=0;s<w;++s){o=k7[s]
o.b=g1.b
o.f=g1.f
o.as=null
o.y=g1.y}k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.bt(k7,x.a))}g2=$.dN6().p(l2)
if(g2!=null){w=g2.b
q=w[1]
q.toString
o=e4.$1(q)
if(o!=null){q=o.a
p=w[3]
p.toString
p=Math.abs(q)===C.h.a6(A.bv(p)*100)
q=p}else q=!1
if(q){k7=w[2]
k7.toString
return n.$2(o,C.h.a6(A.bv(k7)*100))}}g3=$.dN7().p(l2)
if(g3!=null){w=g3.b
q=w[1]
q.toString
g4=e4.$1(q)
if(g4!=null){k7=g4.a
w=w[2]
w.toString
return n.$2(g4,Math.abs(k7)+C.h.a6(A.bv(w)*100))}}g5=$.dOw().p(l2)
if(g5!=null){w=g5.b
q=w[2]
q.toString
g6=e4.$1(q)
q=w[4]
q.toString
g7=e4.$1(q)
if(g6!=null&&g7!=null&&g6!==g7){k7=w[1]
k7.toString
n.$2(g6,C.h.a6(A.bv(k7)*100))
w=w[3]
w.toString
n.$2(g7,C.h.a6(A.bv(w)*100))
return new E.L(l1,C.j,B.aM([g6,g7],x.a))}}g8=$.dN4().p(l2)
if(g8!=null){w=g8.b
q=w[1]
q.toString
g6=e4.$1(q)
w=w[2]
w.toString
g7=e4.$1(w)
if(g6!=null&&g7!=null&&g6!==g7){k7=g6.a
n.$2(g6,Math.abs(g7.a))
n.$2(g7,Math.abs(k7))
return new E.L(l1,C.j,B.aM([g6,g7],x.a))}}g9=$.dNf().p(l2)
if(g9!=null){w=g9.b
q=w[1]
if(q==null)q=w[2]
w=q==null?w[3]:q
w.toString
if(e4.$1(w)!=null)k9.bS=k7.length===1?k5:"delete "+w}if(k7.length>1){w=$.dLG()
w=w.b.test(l2)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dOQ().p(l2)
h0=w==null?k3:w.b[1]
if(h0!=null)if(k7.length===1&&e4.$1(h0)!=null)k9.bS=k5
if(k7.length>1){h1=$.dNh().p(l2)
w=h1==null
h2=w?k3:h1.b[1]
if(h2==null)h2=w?k3:h1.b[2]
if(h2!=null&&e4.$1(h2)!=null)k9.bS="delete "+h2
g=$.dMh().p(l2)
if(g!=null){w=g.b[1]
w.toString
w=e4.$1(w)!=null}else w=!1
if(w){w=g.b
k9.bS="everything except "+B.e(w[1])+" was "+B.e(w[2])}h3=$.dMk().p(l2)
if(h3!=null&&C.a.gD(k7).c.length!==0)k9.bS=(C.a.gD(k7).c+" and "+c6.c+" "+B.e(h3.b[1])).toLowerCase()}h4=$.dOW().p(l2)
if(h4!=null){w=h4.b
q=w[1]
q.toString
h5=e4.$1(q)
if(h5!=null){q=w[2]
q.toString
q=A.di(A.d2(q).a).length!==0
o=h5}else{o=k3
q=!1}if(q){o.db=null
o.db=o.aX()
k7=w[2]
k7.toString
o.c=A.lA(k7)
k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.aM([o],x.a))}}a9=$.dN_().p(l2)
if(a9!=null){w=a9.b
q=w[1]
q.toString
g6=e4.$1(q)
w=w[2]
w.toString
g7=e4.$1(w)
if(g6!=null&&g7!=null&&g6!==g7&&g6.d.k(0,g7.d)){k7=g6.a
w=g7.a
C.a.V(l1,g7)
return n.$2(g6,Math.abs(k7)+Math.abs(w))}}h6=$.dOH().p(l2)
if(h6==null)h7=k3
else{w=h6.b
q=w[1]
if(q==null){w=w[2]
w.toString}else w=q
h7=e4.$1(w)}if(h7!=null)return n.$2(h7,Math.abs(h7.a)*2)
h8=$.dNZ().p(l2)
if(h8==null)h9=k3
else{w=h8.b[1]
w.toString
h9=e4.$1(w)}if(h9!=null){h9.db=null
h9.db=h9.aX()
k7=h8.b[2]
k7.toString
h9.c=A.lA(k7)
k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.aM([h9],x.a))}if(c6===C.a.gG(l1)){i0=Math.abs(c6.a)
w=$.dPb()
if(w.b.test(l2)&&i0>=1000)return n.$2(c6,C.e.a7(i0,10))
w=$.dPa()
if(w.b.test(l2))return n.$2(c6,i0*10)
w=$.dP3()
if(w.b.test(l2))return n.$2(c6,i0*2)
w=$.dP7().p(l2)
d4=w==null?k3:w.b[1]
if(d4==null){w=$.dOi().p(l2)
d4=w==null?k3:w.b[1]}a8=d4==null?0:C.h.a6(A.bv(d4)*100)
if(a8>i0&&a8<=i0*2)return n.$2(c6,a8)}i1=$.dOS().p(l2)
if(i1!=null){w=i1.b
q=w[1]
q.toString
q=e4.$1(q)
q=q==null?k3:Math.abs(q.a)
w=w[2]
w.toString
w=q===C.h.a6(A.bv(w)*100)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dNd()
if(w.b.test(l2)){c6.db=null
c6.db=c6.aX()
c6.y=null
c6.Q=!1
c6.b=c6.as=null
k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.aM([c6],x.a))}i2=$.dLq().p(l2)
if(i2!=null){w=x.X
l=B.a2(new B.k(new B.i7(new B.am(l1,new A.c1V(),B.r(l1).i("am<1,j?>")),w),new A.c1W(i2),w.i("k<w.E>")))
if(l!=null)k9.bS=B.e(i2.b[1])+" in a new category "+l}w=$.dMu().p(l2)
i3=w==null?k3:w.b[1]
if(i3!=null){a8=C.h.a6(A.bv(i3)*100)
i0=Math.abs(c6.a)
if(a8>i0&&a8<=i0*3/2)return n.$2(c6,a8)}w=$.dLv().p(l2)
i4=w==null?k3:w.b[1]
if(i4!=null){w=$.db2()
q=k9.eq
w=w.b.test(q)}else w=!1
if(w)k9.bS="delete "+i4
w=$.dNA()
if(w.b.test(l2)){w=B.c("\\bhalf\\b",!1,!1,!1)
q=k9.eq
w=w.b.test(q)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dMI()
if(w.b.test(l2)&&k7.length>1)return new E.L(l1,C.j,B.K(x.a))
w=$.dMX().p(l2)
i5=w==null?k3:w.b[1]
if(i5!=null&&k7.length>1&&C.h.a6(A.bv(i5)*100)===C.a.ca(k7,0,new A.c1O(),x.S))return new E.L(l1,C.j,B.K(x.a))
w=$.dLp().p(k9.eq)
i6=w==null?k3:w.b[1]
if(i6!=null){w=$.dLw()
w=w.b.test(l2)}else w=!1
if(w)k9.bS=l2+" "+i6
w=$.dOx()
if(w.b.test(l2)&&k7.length>1)k9.bS=k6
k7=$.dLL().p(l2)
d5=k7==null?k3:k7.b[1]
if(d5!=null&&!c6.Q&&c6.y==null&&!C.c.ad(d5.toLowerCase(),"a ")){c6.db=null
c6.db=c6.aX()
c6.c=A.lA(d5)
k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.aM([c6],x.a))}k7=$.dLY().p(l2)
i7=k7==null?k3:k7.b[1]
if(i7!=null)k9.bS="that was "+(C.c.ad(i7,"the ")?"on ":"")+i7
k7=$.dLZ()
if(k7.b.test(l2)){i8=c6.d
c6.db=null
c6.db=c6.aX()
c6.d=B.ak(B.C(i8),B.H(i8),B.a9(i8)-1,0,0,0,0)
k9.bV=k9.b2=k9.bk=""
return new E.L(l1,C.j,B.aM([c6],x.a))}k7=$.dNR().p(l2)
i9=k7==null?k3:k7.b[1]
if(i9!=null)return n.$2(c6,Math.abs(c6.a)+C.h.a6(A.bv(i9)*100))
k7=$.dNF().p(l2)
k7=k7==null?k3:k7.b[1]
j0=A.iY(k7==null?"":k7)
if(j0>1)return n.$2(c6,Math.abs(c6.a)*j0)
k7=$.dP4()
if(k7.b.test(l2))return new E.L(l1,C.j,B.K(x.a))
k7=$.dM8()
if(k7.b.test(l2))k9.bS=k5
j1=$.dMR().p(l2)
if(j1!=null){k7=j1.b
w=k7[1]
k9.bS="minus "+B.e(w==null?k7[2]:w)}k7=$.dOc()
if(k7.b.test(l2))k9.bS="start over"
k7=$.dND().p(l2)
j2=k7==null?k3:k7.b[1]
if(j2!=null){a8=C.h.a6(A.bv(j2)*100)
i0=Math.abs(c6.a)
if(C.e.S(i0,100)===0&&a8>i0&&a8<i0+100)return n.$2(c6,a8)}j3=$.dOa().p(l2)
k7=j3==null
j4=k7?k3:j3.b[1]
if(j4==null)j4=k7?k3:j3.b[2]
if(j4!=null)k9.bS="no it was "+j4
k7=$.dLm()
w=k9.eq
j5=k7.b.test(w)&&c6===C.a.gG(l1)?$.dOq().p(l2):k3
k7=$.dNL().p(l2)
if(k7==null)k7=j5
k7=k7==null?k3:k7.b[1]
j6=A.iY(k7==null?"":k7)
if(j6>1)return n.$2(c6,Math.abs(c6.a)*j6)
j7=$.dP6().p(l2)
if(j7!=null){k7=j7.b
w=k7[2]
if(w==null){k7=k7[3]
k7.toString}else k7=w
a8=C.h.a6(A.bv(k7)*100)
i0=Math.abs(c6.a)
if(a8>i0&&a8<i0*2)return n.$2(c6,a8)}j8=$.dNr().p(l2)
if(j8!=null){k7=j8.b
k9.bS="plus "+B.e(k7[1])+" "+B.e(k7[2])}k7=$.dMj()
if(k7.b.test(l2)){a8=k9.jY
return a8>Math.abs(c6.a)?n.$2(c6,a8):new E.L(l1,C.j,B.K(x.a))}if(c6.z!=null){k7=$.dNu()
k7=k7.b.test(l2)}else k7=!1
if(k7)k9.bS="not monthly"
if(c6.z==null)j9=k3
else{k7=$.dMs().p(l2)
j9=k7==null?k3:k7.b[1]}if(j9!=null)return n.$2(c6,C.h.a6(A.bv(j9)*100))
k7=$.dNe()
if(k7.b.test(l2))return new E.L(l1,C.j,B.K(x.a))
k7=$.dMd().p(l2)
if(k7==null)k0=k3
else{k7=k7.b[1]
k0=k7==null?k3:k7.toLowerCase()}if(k0!=null){switch(k0){case"third":k7=3
break
case"quarter":k7=4
break
default:k7=2
break}return n.$2(c6,C.h.a6(Math.abs(c6.a)/k7))}k7=$.dO5().p(l2)
k1=k7==null?k3:k7.b[1]
if(k1!=null&&A.di(A.d2(k1).a).length!==0)k9.bS=k1+" "+C.h.az(Math.abs(c6.a)/100,2)
k2=$.dO6().p(l2)
if(k2!=null){k7=k2.b[1]
k7.toString
k7=A.di(A.d2(k7).a).length!==0}else k7=!1
if(k7){a8=C.h.az(Math.abs(c6.a)/100,2)
k7=k2.b
w=k7[1]
k7=k7[2]==null?a8:C.h.az(A.bv(a8)/2,2)
k9.bS=B.e(w)+" "+k7}return k3},
x(d){return B.c(d,!1,!1,!1)},
iY(d){var w=B.b2(d,null)
if(w==null)w=D.XV.h(0,d.toLowerCase())
return w==null?0:w},
d5m(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dPG()
if(q.b.test(e)){q=$.dPN()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dQG()
if(q.b.test(e)){w=$.uy
$.uy=!0
v=A.aq3(A.EQ(d))
$.uy=w
q=!A.ZN(d).Pq(A.ZN(v))}else q=!1
if(q)return!1
q=C.c.X(d)
u=C.c.X(e)
t=q+" # "+u
if(f){s=$.dPI()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.a.u($.dQA(),new A.c3C(t))&&!A.egT(d,e))return!0
if(A.egG(q,u))return!0
q=B.c("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1,!1)
if(!q.b.test(e)&&A.c2Y(d,e))return!0
q=$.qa()
if(!q.b.test(e))return!1
q=$.dQh().p(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.c("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1,!1)
q=q.b.test(r)&&A.di(A.d2(r).a).length!==0}else q=!1
return q},
egT(d,e){var w,v,u=$.dQB()
if(u.b.test(d)){u=B.c("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.di(A.d2(d).a)
v=A.di(A.d2(e).a)
return w.length!==0&&v.length!==0&&C.a.gD(C.a.gG(w).e.a)!==C.a.gD(C.a.gG(v).e.a)},
egR(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.c("\\btwice\\b",!1,!1,!1),"2 times"),o=g.b
if(o.length===1){w=$.dbj()
w=w.b.test(p)}else w=!1
if(w)d.kv=p
w=g.a
if(w.length===f.length){v=$.dQJ()
v=v.b.test(h)}else v=!1
if(v){v=B.bk(w,0,x.a)
u=B.J(v)
d.nE=new B.er(new B.k(v,new A.c3L(f),u.i("k<w.E>")),new A.c3M(),u.i("er<w.E,m>")).ca(0,-1,new A.c3N(),x.S)}v=!1
if(o.length===0){u=g.c
if(u.gC(u)===1){u=$.a4l()
if(u.b.test(h)){v=$.qa()
v=!v.b.test(h)}}}if(v)d.dW=C.a.bn(w,g.c.gZ(0))
if(o.length===1){o=$.dPz()
o=o.b.test(h)}else o=!1
if(o)d.mX=!0
t=d.e0
d.e0=""
if(t.length!==0){d.lG=t
return}o=f.length
v=!0
if(o!==0)if(!d.fI)if(w.length===o){o=$.dQM()
if(!o.b.test(h)){o=$.az3()
o=o.b.test(h)||!e.f0(h)}else o=v}else o=v
else o=v
else o=v
if(o)return
o=B.d([],x.t)
for(v=B.bk(w,0,x.a),u=J.ao(v.a),v=v.b,s=new B.bR(u,v);s.q();){r=s.c
r=r>=0?new B.b(v+r,u.gE()):B.a4(B.aZ())
q=r.a
if(!A.BI(r.b,f[q]))o.push(q)}v=o.length
if(v>1)return
w=v!==0&&f[C.a.gZ(o)].c.length!==0&&w[C.a.gZ(o)].c!==f[C.a.gZ(o)].c&&w[C.a.gZ(o)].a===f[C.a.gZ(o)].a
d.nD=w
if(o.length!==0&&!w)return
d.lG=h
d.lH=f},
egO(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.eh.length===0?m:$.dQL().p(f)
if(l!=null){w=l.b
d.bS=B.e(w[1])+"."+B.e(w[2])}w=$.a4l()
if(w.b.test(f))return!1
v=$.dPu().p(f)
u=$.dPt().p(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.d2e(e,w)
if(s.length<2)return!1
w=B.d([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.eh=w
d.bV=d.b2=d.bk=""
return!0}w=$.dbd().p(f)
o=w==null?m:w.b[1]
if(o==null||!e.f0(o))return!1
n=C.c.F(d.bk,". ","")
if(d.eh.length===0&&n.length===0)return!1
w=B.d([],x.s)
r=d.eh
if(r.length===0)w.push(n)
else C.a.A(w,r)
w.push(o)
s=A.d2e(e,C.a.ac(w," and "))
if(s.length<2)return!1
d.eh=s
d.bV=d.b2=d.bk=""
return!0},
ER(d,e){var w,v=A.d2(e).a,u=B.a2(new B.k(v,new A.c31(),B.r(v).i("k<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
egJ(d6,d7,d8,d9,e0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=null,d5=$.dPH().p(d9)
if((d5==null?d4:d5.b[5])!=null){w=new A.c3n()
v=d5.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d6.bS=B.e(v[5])+" "+C.h.az(s,2)
return d4}}r=d6.nF
q=d6.nG
p=d6.ja
d6.nF=null
d6.nG=!1
d6.ja=""
w=B.r(d8)
v=w.i("k<1>")
o=B.aE(new B.k(d8,new A.c34(),v))
if(o==null)return d4
if(r!=null&&r.a<d8.length){u=$.dQ6()
if(u.b.test(d9)){n=d8[r.a]
n.bv(r.b)
d6.bV=d6.b2=d6.bk=""
return new E.L(d8,C.j,B.aM([n],x.a))}u=$.dQW()
if(u.b.test(d9))return new E.L(d8,C.j,B.K(x.a))}m=$.dQX().p(d9)
if(m==null)m=$.dQD().p(d9)
l=$.dPX().p(d9)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
u=k.b[1]
u.toString
s=A.ER(o,u)
if(s===j)return new E.L(d8,C.j,B.K(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d6.nF=new B.b(C.a.bn(d8,o),j)
o.db=null
o.db=o.aX()
o.bv(s)
d6.bV=d6.b2=d6.bk=""
return new E.L(d8,C.j,B.aM([o],x.a))}}if(q){u=$.dPK()
u=u.b.test(d9)}else u=!1
if(u){d6.nG=!0
return new E.L(d8,C.j,B.K(x.a))}i=$.dPP().p(d9)
if(i!=null){u=i.b
t=u[1]
if(t==null){h=u[3].toLowerCase()
A:{if("five"===h||"fiver"===h){u=500
break A}if("ten"===h||"tenner"===h){u=1000
break A}if("twenty"===h){u=2000
break A}if("fifty"===h){u=5000
break A}u=1e4
break A}s=u}else{u=t
u.toString
s=A.ER(o,u)}u=B.c("\\b(?:them|him|her|with|over|handed)\\b",!1,!1,!1)
g=u.b.test(d9)
u=o.a
t=g?1:1.35
if(s>Math.abs(u)*t&&C.e.S(s,500)===0){d6.nG=!0
d6.jY=s
d6.bV=d6.b2=d6.bk=""
return new E.L(d8,C.j,B.K(x.a))}}f=d6.kt
u=!1
if(f!=null){t=d6.i7
if(t.length!==0)if(f<d8.length)if(C.a.aP(t,new A.c35(d8))){u=$.dbk()
u=u.b.test(d9)}}if(u){n=d8[f]
w=B.d([],x.R)
for(v=d6.i7,u=v.length,e=0;e<v.length;v.length===u||(0,B.p)(v),++e)w.push(d8[v[e]])
n.bv(C.a.ca(w,Math.abs(n.a),new A.c36(),x.S))
for(v=w.length,e=0;e<v;++e){d=w[e]
d.db=null
d.e=!1}d6.i7=B.d([],x.t)
d6.kt=null
d6.m9=!1
d6.bV=d6.b2=d6.bk=""
v=B.aM([n],x.a)
v.A(0,w)
return new E.L(d8,C.j,v)}a0=d6.dW
a1=d6.bw
a2=d6.e1
d6.dW=-1
d6.bw=!1
d6.e1=""
a3=$.dQ2().p(d9)
if(a3!=null&&o===C.a.gG(d8)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){u=a3.b[2]
u.toString
s=A.ER(o,u)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aX()
o.bv(s)
d6.bV=d6.b2=d6.bk=""
return new E.L(d8,C.j,B.aM([o],x.a))}}a4=d6.iv
d6.iv=""
if(a4.length!==0){s=$.d0x().p(d9)
if(s!=null){u=s.b[1]
u.toString
u=A.ER(o,u)<Math.abs(o.a)}else u=!1
if(u){d6.bV=d6.b2=d6.bk=""
d6.bS=B.e(s.b[1])+" of that was "+a4
return d4}}u=$.dQP().p(d9)
a5=u==null?d4:u.b[1]
if(a5!=null&&d7.f0(a5)){d6.iv=a5
return new E.L(d8,C.j,B.K(x.a))}a6=d6.kv
d6.kv=""
a7=a6.length===0?d4:$.dQ5().p(d9)
if(a7!=null){u=$.dbj().p(a6).b
t=u.index
u=u[1].length
a8=a7.b[1]
a8.toString
a9=C.c.dj(a6,t,t+u,a8)
s=E.pc(d7.b_(C.j,a9,e0).b)
if(s!=null){o.db=null
o.db=o.aX()
o.bv(Math.abs(s.a))
d6.kv=a9
d6.bV=d6.b2=d6.bk=""
return new E.L(d8,C.j,B.aM([o],x.a))}}b0=$.dPo().p(d9)
if(b0!=null){u=b0.b
t=u[2]
t.toString
b1=d7.vG(t,"")
b2=u[1].toLowerCase()
if(b1!=null&&C.a.u(d8,new A.c3f(b2))){w=B.d([],x.R)
for(v=d8.length,e=0;e<d8.length;d8.length===v||(0,B.p)(d8),++e){n=d8[e]
if(n.e)u=!(n.x!=null&&n.w!=null)&&!n.at&&n.c.toLowerCase()!==b2
else u=!1
if(u)w.push(n)}for(v=w.length,e=0;e<w.length;w.length===v||(0,B.p)(w),++e){n=w[e]
n.db=null
n.db=n.aX()
n.b=b1
n.y=null
n.f=n.Q=!1
n.as=null}d6.bV=d6.b2=d6.bk=""
return new E.L(d8,C.j,B.bt(w,x.a))}}u=$.dPr()
if(u.b.test(d9)){d6.bw=!0
return new E.L(d8,C.j,B.K(x.a))}if(a1){u=$.dQe()
u=u.b.test(d9)}else u=!1
if(u)return new E.L(d8,C.j,B.K(x.a))
b3=$.dPc().p(d9)
if(b3!=null){u=b3.b[1]
u.toString
s=A.ER(o,u)
b4=Math.abs(o.a)
if(s>0&&s<b4&&C.e.S(b4,s)===0&&C.e.f8(b4,s)<32)return new E.L(d8,C.j,B.K(x.a))}b5=$.dQN().p(d9)
if(b5!=null)d6.bS="rounded up to "+B.e(b5.b[1])
b6=new A.c32(d8)
b7=new A.c33(d6,d8)
if(a0<0||a0>=d8.length)b8=d4
else{u=$.dPi().p(d9)
b8=u==null?d4:u.b[1]}if(b8!=null){u=B.a2(d7.b_(C.j,"lunch 1 "+b8,e0).b)
b9=u==null?d4:u.d
if(b9!=null)return b7.$2(B.d([d8[a0]],x.R),new A.c3g(b9))}c0=$.dPZ().p(d9)
if(c0!=null){c1=new B.k(d8,new A.c3h(),v).gC(0)
if(c1!==2)u=c1>2&&c0.b[1]!=="two"
else u=!0
if(u){d6.bV=d6.b2=d6.bk=""
return d7.b_(d8,"put them together",e0)}}u=p.length!==0
if(u){c2=$.dQo().p(d9)
if(c2==null)b1=d4
else{t=c2.b[2]
t.toString
b1=d7.vG(C.c.F(t,B.c("^ (?:in|into|under|to) (?:the )?",!1,!1,!1),""),"")}if(b1!=null)return b7.$2(b6.$1(p),new A.c3i(b1))
t=$.dbe()
if(t.b.test(d9))return b7.$2(b6.$1(p),new A.c3j())}t=$.dQv()
if(t.b.test(d9)){if(u)c3=b6.$1(p)
else{u=d6.mW
if(u.length===0){u=B.d([],x.R)
c3=u}else{u=A.dkA(u)
t=B.r(u).i("iL<1,aP>")
u=B.y(new B.iL(u,b6,t),t.i("w.E"))
c3=u}}if(J.bf(c3)!==0){d6.mW=""
return b7.$2(c3,new A.c3k())}}u=$.a4l()
t=!1
if(!u.b.test(d9)){u=$.dPF()
if(u.b.test(d9)){u=$.dQf()
if(!u.b.test(d9))if(d7.f0(d9)){u=$.dQH()
u=u.b.test(d9)}else u=!0
else u=t}else u=t}else u=t
if(u)return new E.L(d8,C.j,B.K(x.a))
c4=d6.fh
d6.fh=!1
if(c4){u=$.qa()
u=u.b.test(d9)}else u=!1
if(u){s=$.d0x().p(d9)
if(s!=null){u=s.b[1]
u.toString
c1=A.ER(o,u)
if(c1>0)return b7.$2(B.d([o],x.R),new A.c3l(c1))}}u=$.dQQ()
if(u.b.test(d9)){d6.fh=!0
return new E.L(d8,C.j,B.K(x.a))}c5=new A.c3o()
u=o.db
j=u==null?d4:Math.abs(u.a)
u=$.dPy().b
if(u.test(d9)&&j!=null&&j!==Math.abs(o.a)&&J.q(c5.$1(j),c5.$1(Math.abs(o.a))))return new E.L(d8,C.j,B.K(x.a))
if(u.test(d9)){d6.fh=!0
c1=Math.abs(o.a)
f=C.e.a7(c1,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new E.L(d8,C.j,B.K(x.a))
return b7.$2(B.d([o],x.R),new A.c3m(f,c1))}u=$.dPm()
if(u.b.test(d9))return b7.$2(B.d([o],x.R),new A.c37())
c6=$.dQ7().p(d9)
if(c6!=null){u=c6.b[1]
u.toString
u=d7.vG(u,"")==o.b}else u=!1
if(u){u=c6.b[2]
u.toString
b1=d7.vG(u,"")
u=b1==null
if(!u&&b1!==o.b)return b7.$2(B.d([o],x.R),new A.c38(b1))
if(u)return b7.$2(B.d([o],x.R),new A.c39(c6))}u=$.dQj()
if(u.b.test(d9)){w=B.d([],x.R)
for(v=d8.length,e=0;e<d8.length;d8.length===v||(0,B.p)(d8),++e){n=d8[e]
if(n.e)u=!(n.x!=null&&n.w!=null)&&!n.at
else u=!1
if(u)w.push(n)}return b7.$2(w,new A.c3a())}c7=$.dQw().p(d9)
u=B.d([],x.R)
for(t=d8.length,e=0;e<d8.length;d8.length===t||(0,B.p)(d8),++e){n=d8[e]
if(n.e)a8=!(n.x!=null&&n.w!=null)&&!n.at
else a8=!1
if(a8)u.push(n)}t=!1
if(c7!=null)if(u.length===2)if(C.a.aP(u,new A.c3b())){t=u[0]
a8=t.c
c8=u[1]
t=a8!==c8.c&&Math.abs(t.a)!==Math.abs(c8.a)}if(t){t=u[0].a
a8=u[1].a
c8=c7.b
n=u[Math.abs(t)>Math.abs(a8)===(c8[1]!=null)?0:1]
d9=C.c.dj(d9,c8.index,c7.gbp(),"the "+n.c)
d6.bS=d9}c9=$.dQS().p(d9)
if(c9!=null){n=B.aE(new B.k(d8,new A.c3c(c9),v))
if(n!=null){d9=C.c.dj(d9,c9.b.index,c9.gbp(),"the "+n.c)
d6.bS=d9}}v=$.dPE().p(d9)
if(v==null)d0=d4
else{v=v.b[1]
d0=v==null?d4:v.toLowerCase()}if(d0!=null){d1=C.a.du(d8,new A.c3d(d0))
v=B.d([],x.s)
u=d1<0?d8.length:d1
w=B.b0(d8,u,d4,w.c)
u=w.$ti
w=new B.b6(w,w.gC(0),u.i("b6<aN.E>"))
u=u.i("aN.E")
while(w.q()){t=w.d
if(t==null)t=u.a(t)
if(t.e&&t.c.length!==0)v.push(t.c)}if(v.length===1)d6.ja=C.a.gZ(v).toLowerCase()
if(v.length>1)d6.mW=C.a.ac(v," and ")
if(v.length!==0)return new E.L(d8,C.j,B.K(x.a))}d2=d8.length<2?d4:$.dQd().p(d9)
if(d2!=null){w=d2.b[1]
w.toString
d6.e1=w
return new E.L(d8,C.j,B.K(x.a))}w=$.dQc().p(d9)
if(w==null)d3=d4
else{w=w.b[1]
d3=w==null?d4:w.toLowerCase()}if(d3!=null&&C.a.u(d8,new A.c3e(d3))){if(a2.length!==0){d6.bS="the "+d3+" "+a2
return d4}d6.ja=d3}return d4},
egS(c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=$.dQ4()
if(c4.b.test(c8))c5.bS="new category"
w=A.egC(c5,c6,c7,c8,c9)
if(w!=null)return w
c4=x.R
v=B.d([],c4)
for(u=c7.length,t=0;t<c7.length;c7.length===u||(0,B.p)(c7),++t){s=c7[t]
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c3Q(v)
if(v.length!==0){p=$.dPM().p(c8)
if(p!=null){u=p.b
r=u[1]
o=("all "+B.e(r==null?u[2]:r)).toLowerCase()}else{u=$.dPL().p(c8)
if(u==null)o=c3
else{u=u.b[1]
u=u==null?c3:u.toLowerCase()
o=u}}if(o!=null){n=o==="both"?2:A.iY(C.a.gG(o.split(" ")))
m=n===0?v:B.b0(v,v.length-n,c3,x.a)
if(n<=v.length&&J.bf(m)>1){for(c4=J.ao(m);c4.q();){v=c4.gE()
v.db=null
v.db=v.aX()
u=v.a
r=Math.abs(C.h.a6(Math.abs(u)/2))
v.a=u<0?-r:r}c5.bV=c5.b2=c5.bk=""
return new E.L(c7,C.j,B.bt(m,x.a))}}l=$.dPs().p(c8)
u=l==null
k=u?c3:l.b[1]
if(k==null)k=u?c3:l.b[2]
if(k!=null&&q.$1(k))c5.bS=k+" was "+B.e(l.b[3])
u=$.dPS().p(c8)
j=u==null?c3:u.b[1]
if(j!=null)c5.bS="that was "+C.a.gG(j.split(" "))+"'s treat"
i=$.dQa().p(c8)
if(i!=null){u=i.b
r=u[1]
r.toString
if(q.$1(r))c5.bS="delete "+B.e(u[1])
else{r=B.c("^(?:it|that|this)$",!1,!1,!1)
h=u[1]
h.toString
if(r.b.test(h))c5.bS="that was "+B.e(u[2])+"'s treat"}}g=$.dPY().p(c8)
if(g!=null){u=g.b[2]
u.toString
u=q.$1(u)}else u=!1
if(u){u=g.b
c5.bS="I meant "+B.e(u[1])+" instead of "+B.e(u[2])}u=$.dPW().p(c8)
f=u==null?c3:u.b[1]
if(f!=null)c5.bS="no it was "+f
e=$.dQk().p(c8)
u=e==null
d=u?c3:e.b[1]
if(d==null)d=u?c3:e.b[2]
if(d!=null&&q.$1(d))c5.bS="delete "+d
u=$.dPj().p(c8)
a0=u==null?c3:u.b[1]
u=$.dQs().p(c5.eq)
a1=u==null?c3:u.b[1]
if(a0!=null&&a1!=null)c5.bS=a1+" "+a0
s=C.a.gG(v)
a2=$.dQy().p(c8)
if(a2!=null&&s===C.a.gG(c7)){v=a2.b[1]
v.toString
a3=A.ER(s,v)
a4=Math.abs(s.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){s.db=null
s.db=s.aX()
s.bv(a3)
c5.bV=c5.b2=c5.bk=""
return new E.L(c7,C.j,B.aM([s],x.a))}}}a5=B.aE(c7)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dQ1()
v=v.b.test(c8)}if(v){s=E.pc(c6.b_(C.j,c8,c9).b)
if(s!=null)v=!(s.x!=null&&s.w!=null)&&s.b==null&&s.y==null&&s.c.length!==0
else v=!1
if(v){s.y=a5.y
c5.bV=c5.b2=c5.bk=""
v=B.y(B.b0(c7,0,B.cC(c7.length-1,"count",x.S),B.r(c7).c),x.a)
v.push(s)
return new E.L(v,B.d([s],c4),F.aR)}}if(c7.length===0){v=$.dbm()
v=v.b.test(c8)}else v=!1
if(v)return new E.L(c7,C.j,B.K(x.a))
v=$.dbm().p(c8)
if(v==null)a6=c3
else{v=v.b[1]
a6=v==null?c3:v.toLowerCase()}if(a6!=null&&C.a.u(c7,new A.c3O(a6)))c5.bS="delete "+a6
a7=c5.jX
c5.jX=-1
v=!1
if(a7>=0)if(a7<c7.length){v=$.qa()
v=v.b.test(c8)}if(v){s=c7[a7]
a3=c6.b_(C.j,"lunch "+c8,c9).b
if(a3.length===1){s.bv(Math.abs(C.a.gZ(a3).a))
c5.bV=c5.b2=c5.bk=""
return new E.L(c7,C.j,B.aM([s],x.a))}}a8=$.dQI().p(c8)
if(a8!=null)c5.bS="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dPp().p(c8)
if(a9!=null){v=a9.b
if(v[4]==null){u=v[3]
u.toString
b0=u}else{u=v[3]
u.toString
u=B.dk(u)
b0=C.h.az((u==null?0:u)/100,2)}u=B.c("increase|raise",!1,!1,!1)
r=v[1]
r.toString
if(u.b.test(r)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c5.bS=v}b1=c5.pD
c5.pD=C.q0
v=$.dQR()
if(v.b.test(c8)){v=B.d([],x.u)
for(u=c7.length,t=0;t<c7.length;c7.length===u||(0,B.p)(c7),++t)v.push(c7[t].e)
c5.pD=v}v=$.dPn().p(c8)
if(v==null)b2=c3
else{v=v.b[1]
b2=v==null?c3:v.toLowerCase()}if(b1.length===c7.length&&b2!=null){v=x.a
u=B.K(v)
for(v=B.bk(c7,0,v),r=J.ao(v.a),v=v.b,h=new B.bR(r,v);h.q();){b3=h.c
b3=b3>=0?new B.b(v+b3,r.gE()):B.a4(B.aZ())
s=b3.b
if(b1[b3.a]&&!s.e&&s.c.toLowerCase()===b2)u.B(0,s)}for(v=B.c4(u,u.r,u.$ti.c),r=v.$ti.c;v.q();){h=v.d
if(h==null)h=r.a(h)
h.e=!0
h.db=null}if(u.a!==0){c5.bV=c5.b2=c5.bk=""
return new E.L(c7,C.j,u)}}b4=B.aE(new B.k(c7,new A.c3P(),B.r(c7).i("k<1>")))
v=$.dQt().p(c8)
if(v==null)v=$.dPx().p(c8)
b5=v==null?c3:v.b[1]
b6=$.dPO().p(c8)
v=b4==null
if(!v&&b6!=null){u=b6.b
r=u[1]
r.toString
b7=c6.vG(r,"")
r=u[2]
r.toString
b8=c6.vG(r,"")
r=b7==null
if(!((!r||b8!=null)&&b7!=b8)){h=!1
if(r)if(b8==null){b3=u[1]
b3.toString
if(c6.f0(b3)){h=u[2]
h.toString
h=c6.f0(h)}}}else h=!0
if(h){o=Math.abs(b4.a)
b9=C.e.a7(o,2)
c0=b4.aX()
c0.db=null
c0.bv(b9)
v=b8==null
if(v){h=u[2]
h.toString
h=A.lA(h)}else h=""
c0.c=h
if(v)c0.b=null
else c0.fF(b8)
b4.db=null
b4.db=b4.aX()
b4.bv(o-b9)
if(r){b4.b=null
v=u[1]
v.toString
b4.c=A.lA(v)}else b4.fF(b7)
c5.bV=c5.b2=c5.bk=""
v=x.a
u=B.y(c7,v)
u.push(c0)
return new E.L(u,B.d([c0],c4),B.aM([b4],v))}}u=b5==null
if(u){r=$.dPg().p(c8)
c1=r==null?c3:r.b[1]}else c1=b5
if(c1!=null)v=!u&&v
else v=!0
if(v)return c3
v=B.a2(c6.b_(C.j,"lunch 1 on "+c1,c9).b)
c2=v==null?c3:v.d
if(c2==null)return c3
if(!u){s=b4.aX()
s.db=null
s.d=c2
c5.bV=c5.b2=c5.bk=""
c5.jX=c7.length
v=x.a
u=B.y(c7,v)
u.push(s)
return new E.L(u,B.d([s],c4),B.K(v))}c4=B.d([],c4)
for(v=c7.length,t=0;t<c7.length;c7.length===v||(0,B.p)(c7),++t){s=c7[t]
if(s.e){u=s.d
u=B.C(u)===B.C(c2)&&B.H(u)===B.H(c2)&&B.a9(u)===B.a9(c2)}else u=!1
if(u)c4.push(s)}for(v=c4.length,t=0;t<c4.length;c4.length===v||(0,B.p)(c4),++t){s=c4[t]
s.db=null
s.db=s.aX()
s.e=!1}c5.bV=c5.b2=c5.bk=""
return new E.L(c7,C.j,B.bt(c4,x.a))},
egQ(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.bS=C.c.v(a1,B.c("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1,!1),new A.c3H())
w=$.dPl()
if(w.b.test(a1)){w=$.dbk()
w=!w.b.test(a1)}else w=!1
if(!w)if(a0.length===0){w=$.dPk()
w=w.b.test(a1)}else w=!1
else w=!0
if(w)return new E.L(a0,C.j,B.K(x.a))
w=$.az4()
if(w.b.test(a1))return d.eh.length===0?f:new E.L(a0,C.j,B.K(x.a))
w=!1
if(C.a.u(a0,new A.c3I())){v=B.c("[$\xa3\u20ac]",!1,!1,!1)
if(!v.b.test(a1)){v=$.dPq()
if(v.b.test(a1)){w=B.c("\\bfloor\\W*$",!1,!1,!1)
w=w.b.test(a1)||!C.a.u(A.di(A.d2(a1).a),new A.c3J())}}}if(w)return new E.L(a0,C.j,B.K(x.a))
u=A.egJ(d,e,a0,a1,a2)
if(u!=null)return u
a1=d.bS
t=d.pE
d.pE=""
if(t.length!==0){w=B.c("^\\W*[a-z]",!1,!1,!1)
w=w.b.test(a1)}else w=!1
if(w){d.bS="of that "+t+" "+a1
return f}s=$.dPA().p(a1)
if(s!=null){w=s.b
v=w[2]
v.toString
d.pE=v
w=w[1]
w.toString
d.bS=w
return f}if(A.egO(d,e,a1))return new E.L(a0,C.j,B.K(x.a))
r=A.egS(d,e,a0,a1,a2)
if(r!=null)return r
q=d.l1
w=$.dPB()
d.l1=w.b.test(a1)
if(q){w=$.dQb()
w=w.b.test(a1)}else w=!1
if(w)return new E.L(a0,C.j,B.K(x.a))
w=B.r(a0).i("k<1>")
p=B.y(new B.k(a0,new A.c3K(),w),w.i("w.E"))
o=B.aE(p)
n=d.ma
w=$.dPw()
d.ma=w.b.test(a1)
m=d.oG
w=$.dPf().p(a1)
w=w==null?f:w.b[1]
d.oG=w==null?"":w
l=d.nE
d.nE=-1
k=$.dQg().p(a1)
if(k!=null&&l>=0&&l<a0.length){j=a0[l]
i=Math.abs(j.a)
switch(k.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}j.e=!0
j.db=null
j.bv(i-C.h.a6(i/w))
d.bV=d.b2=d.bk=""
return new E.L(a0,C.j,B.aM([j],x.a))}w=o!=null
if(w){h=m.length===0?f:$.dPe().p(a1)
if(h!=null)d.bS="no, "+B.e(h.b[1])+" "+m+" ago"
v=$.dQV()
if(!v.b.test(a1)){v=$.dQu()
v=v.b.test(a1)}else v=!0
if(v){d.bV=d.b2=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}v=$.dQU()
if(v.b.test(a1))d.bS="add a note"
g=n?$.dPv().p(a1):f
if(g!=null)d.bS="no, on the "+B.e(g.b[1])}v=A.egN(d,e,a0,a1,a2)
if(v==null)v=A.egK(d,e,a0,a1,a2)
if(v==null)v=A.egI(d,e,a0,p,a1,a2)
if(v==null)v=A.egL(d,e,a0,a1,a2)
if(v==null){if(w)w=o.x!=null&&o.w!=null
else w=!0
w=w?f:A.egM(d,e,a0,o,a1,a2)}else w=v
return w},
egK(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.ku
d.ku=null
w=d.lG
d.lG=""
v=$.dQr()
if(v.b.test(a1)){d.ku=D.ecG
d.bV=d.b2=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}if(a0.length===0&&f==null)return g
v=f!=null
if(v){u=$.dQT()
u=u.b.test(a1)}else u=!1
if(u){d.ku=f
return new E.L(a0,C.j,B.K(x.a))}if(v){t=f.a
w=f.b
v=$.dbf()
if(v.b.test(a1)){v=e.b_(C.j,w+" "+a1+" "+t,a2).b
if(v.length!==0){d.bV=d.b2=d.bk=""
u=x.a
s=B.y(a0,u)
C.a.A(s,v)
return new E.L(s,v,B.K(u))}return g}v=$.d0w().p(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d8r()
u=!0
if(!v.b.test("and "+r)){v=$.dbg()
if(!v.b.test(r)){v=B.c("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.ku=new B.b(t+" "+r,w)
return new E.L(a0,C.j,B.K(x.a))}v=$.dbl().p(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.c("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1,!1),"")
if(e.f0(q)){d.ku=new B.b(t,q)
return new E.L(a0,C.j,B.K(x.a))}return g}v=$.a3W()
u=d.bk
if(v.b.test(u)){v=$.dbf()
v=!v.b.test(a1)&&e.f0(a1)}else v=!1
if(v){d.ku=new B.b(C.c.F(d.bk,B.c("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1,!1),""),a1)
d.bV=d.b2=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}p=$.dPT().p(a1)
if(p!=null){v=p.b[1]
v.toString
d.ku=new B.b(v,"")
d.bV=d.b2=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}if(w.length!==0&&d.lH.length===a0.length){v=new A.c3p(a0,d)
o=$.dbg().p(a1)
if(o!=null){u=o.b[1]
u.toString
d.ku=new B.b(u,w)
d.bV=d.b2=d.bk=""
return new E.L(v.$0(),C.j,B.K(x.a))}u=$.d0w().p(a1)
n=u==null?g:u.b[1]
if(d.nD&&n!=null&&e.f0(n))d.e0=n
u=$.qa()
if(u.b.test(a1))u=d.nD||A.egP(w,a0,a1)
else u=!1
if(u){u=e.b_(C.j,w+" "+a1,a2).b
if(u.length!==0){d.bV=d.b2=d.bk=""
s=x.a
v=B.y(v.$0(),s)
C.a.A(v,u)
return new E.L(v,u,B.K(s))}}}v=$.dbd().p(a1)
m=v==null?g:v.b[1]
v=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.f0(m)){v=$.az3()
v=!v.b.test(m)&&!C.a.u(a0,new A.c3q(m))}if(v){d.ku=new B.b("",m)
d.bV=d.b2=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}l=B.aE(new B.k(a0,new A.c3r(),B.r(a0).i("k<1>")))
if(l!=null)v=!(l.x!=null&&l.w!=null)
else v=!1
if(v){v=$.dQ3().p(a1)
k=v==null?g:v.b[1]
v=$.dPD().p(a1)
j=v==null?g:v.b[1]
i=e.d2("present")
v=!1
if(k!=null)if(e.f0(k))if(!C.a.u(a0,new A.c3s(k))){v=$.az3()
v=!v.b.test(k)}if(v)f=new B.b("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dPJ()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.b("","present for "+j):g}if(f!=null){d.ku=f
d.bV=d.b2=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}}h=$.dbl().p(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.f0(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.ku=new B.b("",v)
d.bV=d.b2=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}return g},
egP(d,e,f){var w,v,u,t=C.c.bZ(d.toLowerCase(),B.c("[^a-z&]+",!1,!1,!1)),s=B.r(t).i("k<1>"),r=B.bt(new B.k(t,new A.c3D(),s),s.i("w.E"))
t=r.pK(D.eZb)
if(!t.gct(t)){t=B.c("[a-z] and [a-z]",!1,!1,!1)
s=C.c.F(d,B.c("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1,!1),"")
t=t.b.test(s)||C.a.u(e,new A.c3E(r))}else t=!0
if(t)return!1
t=B.c("^\\W*[a-z]",!1,!1,!1)
if(t.b.test(f))return!0
t=A.d2(f).a
w=B.a2(new B.k(t,new A.c3F(),B.r(t).i("k<1>")))
t=B.aE(new B.k(e,new A.c3G(),B.r(e).i("k<1>")))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
dkA(d){var w=B.c("[^a-z& ,-]",!1,!1,!1)
w=C.c.bZ(B.E(d.toLowerCase(),w,""),B.c("\\s*(?:,|\\band\\b)\\s*",!1,!1,!1))
w=new B.am(w,new A.c3A(),B.r(w).i("am<1,j>")).ne(0,new A.c3B())
w=B.y(w,w.$ti.i("w.E"))
return w},
dkz(d,e){var w=A.dkA(e)
return w.length>1&&C.a.aP(w,new A.c3z(d))},
egI(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.mW
d.mW=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.c("^all (?:three|four)$",!1,!1,!1),"all of them"),B.c("^all\\b(?! of)",!1,!1,!1),"everything"),B.c("\\b(?:but|apart from|besides)\\b",!1,!1,!1),"except")
v=$.dbe()
if(v.b.test(h)){d.bV=d.b2=d.bk=""
return e.b_(f,"delete "+w,i)}u=C.c.F(h,$.dPR(),"were ")
v=$.dPd()
if(v.b.test(u)){v=$.dbh()
v=!v.b.test(p)}else v=!1
if(v){d.bV=d.b2=d.bk=""
v=B.c("^\\W*(?:was|were|are|is)\\b",!1,!1,!1)
return e.b_(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a4l()
if(v.b.test(h)&&A.dkz(g,p))d.bS=p+" "+h}if(g.length>1&&A.dkz(g,h)){d.mW=C.c.X(h)
return new E.L(f,C.j,B.K(x.a))}if(g.length<2)t=q
else{v=$.dQz()
s=$.d0w().p(h)
s=s==null?q:s.b[1]
t=v.p(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.dbh().p(h)
if(r!=null){d.mW="the "+B.e(r.b[1])
return q}if(!v){v=$.dQO()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.mW=v
return new E.L(f,C.j,B.K(x.a))},
egN(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=$.dQ_().p(g)
if(n!=null){w=n.b[2]
d.iM=B.d([w==null?"":w,"","",""],x.s)
w=B.d([],x.R)
for(v=f.length,u=0;u<f.length;f.length===v||(0,B.p)(f),++u)w.push(f[u].aX())
d.l0=w
return o}t=d.iM
if(t.length===0)return o
d.iM=C.p
s=$.dQx().p(g)
r=B.c("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1,!1).p(g)
w=s==null
v=!1
if(w)if(r!=null)if(t[0].length!==0){v=r.b
v=e.rf("move 1 to "+B.e(v[1]))!=null&&e.rf("move 1 to "+B.e(v[2]))!=null}if(v){w=t[0]
v=r.b
q=v[1]
q.toString
v=v[2]
v.toString
d.iM=B.d([w,q,v,"fixed"],x.s)
return A.d5l(d,e,f,h)}v=!1
if(w)if(t[2].length===0){v=$.a4l()
v=!v.b.test(g)&&e.rf("move 1 to "+g)!=null}if(v){p=t[1].length===0?1:2
w=B.y(t,x.N)
w[p]=C.c.X(g)
w[3]="fixed"
d.iM=w
if(p===1||t[0].length===0)return new E.L(f,C.j,B.K(x.a))
return A.d5l(d,e,f,h)}if(!w){w=s.b
v=w[3]
w=v!=null&&e.rf("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
if(w)return o
w=s.b
if(w[4]!=null)p=0
else p=w[2].toLowerCase()==="from"?1:2
v=B.y(t,x.N)
if(v[p].length!==0||v[3].length!==0)v[3]="fixed"
if(v[p].length!==0&&w[1].length===0)return o
q=w[4]
if(q==null){w=w[3]
w.toString}else w=q
v[p]=w
d.iM=v
if(v[3].length===0||v[0].length===0)return o
if(v[1].length===0&&v[2].length===0)return o
return A.d5l(d,e,f,h)},
d5l(d,e,f,g){var w,v,u,t=d.iM,s=B.d([],x.R)
for(w=d.l0,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aX())
w=B.d(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.b_(s,C.a.ac(w," "),g).b
if(s.length===0)return null
d.bV=d.b2=d.bk=""
w=x.a
v=B.y(B.b0(f,0,B.cC(d.l0.length,"count",x.S),B.r(f).c),w)
C.a.A(v,s)
return new E.L(v,s,B.K(w))},
egL(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=d.nC
d.nC=null
w=Date.now()
w=new A.c3u(new B.Z(w,0,!1))
if(l!=null&&l.a<f.length){v=f[l.a]
u=$.d8u().p(C.c.F(g,B.c(" (?:installments?|instalments?|payments)\\W*$",!1,!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iY(s)}if(t>1&&t<=60){w.$3(v,l.b,t)
d.nC=l
d.bV=d.b2=d.bk=""
return new E.L(f,C.j,B.aM([v],x.a))}s=$.d_H()
if(s.b.test(g)){v.bv(l.b)
v.z=null
d.bV=d.b2=d.bk=""
return new E.L(f,C.j,B.aM([v],x.a))}}r=$.dQq().p(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iY(s)}if(t<2||t>60)return null
p=C.c.X(C.c.dj(g,r.b.index,r.gbp(),""))
s=B.c("[a-z0-9]",!1,!1,!1)
o=s.b.test(p)?d.NH(e,f,p,h):new E.L(f,C.j,B.K(x.a))
s=o.b
q=o.a
n=s.length!==0?C.a.bn(q,C.a.gG(s)):C.a.ij(q,new A.c3t())
if(n<0)return null
v=q[n]
m=Math.abs(v.a)
if(v.z!=null)w.$3(v,m*t,t)
else{w.$3(v,m,t)
d.nC=new B.b(n,m)}d.bV=d.b2=d.bk=""
w=B.bt(o.c,x.a)
if(!C.a.j(s,v))w.B(0,v)
return new E.L(q,s,w)},
egM(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c3x(a7,a4,a6),a3=a4.mX
a4.mX=!1
if(a3){w=$.dPQ().p(a8)
w=w==null?a1:w.b[1]
v=A.iY(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bk.length===0&&a7.c.length!==0){w=$.dQ0().p(a8)
w=w==null?a1:w.b[1]
u=A.iY(w==null?"":w)
if(u>1&&a7===C.a.gG(a6))return a2.$1(u)
a2=$.dQl()
if(a2.b.test(a8)){a4.mX=!0
return new E.L(a6,C.j,B.K(x.a))}if(a4.l2===0){a2=$.dPC()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new E.L(a6,C.j,B.K(x.a))}t=$.dQE().p(a8)
if(t!=null){a4.bS=B.e(t.b[1])+" percent off"
return a1}s=$.dQF().p(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.c("['\u2019]",!1,!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.f0(a2)}}if(a2)s=a1
p=a4.l2
a4.l2=0
a2=$.db4().p(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&C.a.u(a6,new A.c3v(o))){a4.bS="delete "+o
return a1}n=$.dPV().p(a8)
if(n==null)n=s
m=$.dQm().p(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.d0x().p(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.l2=!a2?-1:1
a4.bV=a4.b2=a4.bk=""
return new E.L(a6,C.j,B.K(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.d2(w).a
j=B.a2(new B.k(w,new A.c3w(),B.r(w).i("k<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a6(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aX()
a7.bv(k?i+h:i-h)
w=a4.bV=a4.b2=a4.bk=""
r=C.a.bn(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.l_=new B.ay(r,i,q+" "+B.e(g)+a2)
return new E.L(a6,C.j,B.aM([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dPU().p(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iY(w)
a2=a2[2]
a2.toString
a2=C.c.ad(a2,"y")?12:1
e=u.c
a7.z=new B.fd(u.a,u.b,e,B.ak(B.C(e),B.H(e)+w*a2,B.a9(e)-1,0,0,0,0),u.e)
a4.bV=a4.b2=a4.bk=""
return new E.L(a6,C.j,B.aM([a7],x.a))}a2=$.dQ9().p(a8)
a2=a2==null?a1:a2.b[1]
d=B.b2(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aA&&d>0&&d<32){w=Date.now()
e=A.d73(new B.Z(w,0,!1),d)
a7.z=new B.fd(u.a,u.b,e,a2,!0)
a4.bV=a4.b2=a4.bk=""
return new E.L(a6,C.j,B.aM([a7],x.a))}a0=$.dQp().p(a8)
if(a0!=null)a4.bS="until "+B.e(a0.b[1])
return a1},
F8(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.d5x){w=$.dRo()
if(!w.b.test(d)){w=$.azx()
if(!(!w.b.test(d)&&B.c(m,!1,!1,!1).ba(0,d).gC(0)<2)){k=$.dbp()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dRp().p(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.F8(C.c.aa(d,v.length))
return u==null?n:v+u}k=B.c("\\b(?:black friday|cyber monday)\\b",!1,!1,!1)
k=B.E(d.toLowerCase(),k,"")
w=B.c("\\ba tenner\\b",!1,!1,!1)
k=B.E(k,w,"10")
w=B.c("\\ba fiver\\b",!1,!1,!1)
t=B.E(k,w,"5")
s=$.dRt().p(t)
r=$.dRs().p(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.dkU(q)){k=$.azx()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.F8(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.dkU(q)){k=$.azx()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.F8(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dRq()
t=C.c.v(t,k,new A.cdr())
p=$.dRm().p(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.p(d)
if(o!=null&&B.c(m,!1,!1,!1).ba(0,d).gC(0)===1){l=o.b
return C.c.dj(d,l.index,o.gbp(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.aq(t,$.dRv(),new A.cds(l),n)+" "
u=new A.ccs(k,k).aLB()
return u==null?n:u+l.a},
eht(d,e){var w,v=$.dbp()
if(!v.b.test(e)){v=B.c("\\d",!1,!1,!1)
v=!v.b.test(d)||A.F8(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dRj()
if(v.b.test(e)){v=$.dRu()
return v.b.test(d)}v=$.dRn()
w=!1
if(v.b.test(d))if(A.F8(d)==null)if(A.F8(e)==null){v=$.dRl()
v=!v.b.test(e)&&A.di(A.d2(e).a).length===0}else v=w
else v=w
else v=w
return v},
dkU(d){var w=$.azx()
if(!w.b.test(d)){w=B.c("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1,!1)
w=!w.b.test(d)&&A.di(A.d2(d).a).length!==0}else w=!1
return w},
a8Y(){var w=x.s,v=x.R
return new A.PT(B.d([],w),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],x.t),C.p,B.d([],v),B.d([],v),C.q0,B.d([],w),B.d([],v),B.d([],v),C.j,F.q4,C.j,C.p,C.p)},
e8o(d){return C.a.aP(d,new A.aKg())},
d2e(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lq()
if(h.b.test(e))return C.p
w=A.d2(e).a
v=A.di(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.a.b6(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.c2){m=B.c("^(?:and|then|um|uh|er|&)$",!0,!1,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.d([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.a.b6(w,q,q+s.b)
h.push(new B.am(q,new A.aKr(),B.r(q).i("am<1,j>")).ac(0," "))}r=B.K(x.T)
for(q=B.bk(h,0,x.N),p=J.ao(q.a),q=q.b,m=new B.bR(p,q);m.q();){l=m.c
l=l>=0?new B.b(q+l,p.gE()):B.a4(B.aZ())
k=d.d2(l.b)
r.B(0,k==null?B.a2(v[l.a].e.a):k)}j=new B.k(v,new A.aKs(),B.r(v).i("k<1>")).gC(0)
i=w.length>C.a.ca(v,0,new A.aKt(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
deW(d){var w=A.d2(d).a,v=A.H6(A.di(w),w)
return $.e8p.j(0,v==null?null:B.a2(v.e.a))},
e8q(d,e,f){var w,v,u,t=null,s=$.ds_().p(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.f0(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.rf(v)!=null)return t
w=w[1]
w.toString
u=B.aE(d.b_(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
PU(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
BI(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc4()
v=e.z
if(w==(v==null?u:v.gc4())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.C(w)===B.C(v))if(B.H(w)===B.H(v))if(B.a9(w)===B.a9(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e8r(d,e){var w,v=B.aE(e)
if(v==null||A.cHU(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
deV(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=w.length,u=0,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d8v()
q=!q.b.test(p)&&A.di(A.d2(r.c).a).length!==0}}if(q){t=0.25
continue}if(r.b==null||r.f)u+=r.c.length===0?3:1}u+=t
if(g.length===0)return u
v=$.dro().p(g)
v=v==null?null:v.b[1]
o=B.b2(v==null?"":v,null)
n=(g+" "+f).toLowerCase()
for(v=B.bk(w,0,x.a),q=J.ao(v.a),v=v.b,p=new B.bR(q,v),m=o!=null;p.q();){l=p.c
l=l>=0?new B.b(v+l,q.gE()):B.a4(B.aZ())
k=l.a
r=l.b
if(!r.e)continue
if(m){l=$.lq()
l=l.b.test(f)&&Math.abs(r.a)===o*100}else l=!1
if(l)u+=1.5
j=r.c.toLowerCase()
l=!1
if(k>0)if(j.length>1){l=w[k-1]
l=l.e&&l.c.toLowerCase()===j&&l.a!==r.a&&C.c.ba(j,n).gC(0)===1}if(l)u+=3}if(e.b.length===0){w=e.c
w=w.gap(w)&&C.a.u(A.d2(f).a,new A.aKf())}else w=!1
if(w)++u
return A.cHU(g)?u+1:u},
eq1(d){var w=A.d2(d)
A.a3A(w,new B.Z(Date.now(),0,!1),!1)
if(!C.a.u(w.a,new A.cI3()))return!0
return A.cHU(d)},
cHU(d){var w=B.c("[\\s.,!?]+$",!0,!1,!1),v=C.c.X(B.E(d.toLowerCase(),w,""))
w=B.c("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1,!1)
return w.b.test(v)},
epX(d){var w=B.c("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1,!1)
return w.b.test(d)},
eq0(d){var w=B.c("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1,!1).p(d)
return w==null?null:w.b[1]},
epY(d){var w=$.d8p()
return w.b.test(d)},
eq_(d){var w=$.qa(),v=!0
if(!w.b.test(d)){w=$.d8w().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
epZ(d){var w=$.d8m()
if(!w.b.test(d)){w=$.d8n()
w=w.b.test(d)}else w=!0
if(!w){w=B.c("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1,!1)
w=w.b.test(d)}else w=!0
return w},
bXH:function bXH(){},
bXI:function bXI(){},
bXJ:function bXJ(){},
bXU:function bXU(){},
bY4:function bY4(){},
bYf:function bYf(){},
bYq:function bYq(){},
bYr:function bYr(){},
bYs:function bYs(){},
bYt:function bYt(){},
bYu:function bYu(){},
bXK:function bXK(){},
bXL:function bXL(){},
bXM:function bXM(){},
bXN:function bXN(){},
bXO:function bXO(){},
bXP:function bXP(){},
bXQ:function bXQ(){},
bXR:function bXR(){},
bXS:function bXS(){},
bXT:function bXT(){},
bXV:function bXV(){},
bXW:function bXW(){},
bXX:function bXX(){},
bXY:function bXY(){},
bXZ:function bXZ(){},
bY_:function bY_(){},
bY0:function bY0(){},
bY1:function bY1(){},
bY2:function bY2(){},
bY3:function bY3(){},
bY5:function bY5(){},
bY6:function bY6(){},
bY7:function bY7(){},
bY8:function bY8(){},
bY9:function bY9(){},
bYa:function bYa(){},
bYb:function bYb(){},
bYc:function bYc(){},
bYd:function bYd(){},
bYe:function bYe(){},
bYg:function bYg(){},
bYh:function bYh(){},
bYi:function bYi(){},
bYj:function bYj(){},
bYk:function bYk(){},
bYl:function bYl(){},
bYm:function bYm(){},
bYn:function bYn(){},
bYo:function bYo(){},
bYp:function bYp(){},
bXF:function bXF(d){this.a=d},
bXG:function bXG(){},
bXB:function bXB(){},
bYv:function bYv(d){this.a=d},
bYw:function bYw(){},
bXC:function bXC(){},
bXD:function bXD(){},
bZT:function bZT(){},
c21:function c21(d){this.a=d},
c1K:function c1K(d){this.a=d},
c2X:function c2X(){},
c2W:function c2W(d){this.a=d},
c2V:function c2V(){},
c22:function c22(){},
c23:function c23(){},
c24:function c24(){},
c25:function c25(){},
c26:function c26(){},
c27:function c27(){},
c28:function c28(){},
c2j:function c2j(){},
c2u:function c2u(){},
c2F:function c2F(){},
c2Q:function c2Q(){},
c2R:function c2R(){},
c2S:function c2S(){},
c2T:function c2T(){},
c2U:function c2U(){},
c29:function c29(){},
c2a:function c2a(){},
c2b:function c2b(){},
c2c:function c2c(){},
c2d:function c2d(){},
c2e:function c2e(){},
c2f:function c2f(){},
c2g:function c2g(){},
c2h:function c2h(){},
c2i:function c2i(){},
c2k:function c2k(){},
c2l:function c2l(){},
c2m:function c2m(){},
c2n:function c2n(){},
c2o:function c2o(){},
c2p:function c2p(){},
c2q:function c2q(){},
c2r:function c2r(){},
c2s:function c2s(){},
c2t:function c2t(){},
c2v:function c2v(){},
c2w:function c2w(){},
c2x:function c2x(){},
c2y:function c2y(){},
c2z:function c2z(){},
c2A:function c2A(){},
c2B:function c2B(){},
c2C:function c2C(){},
c2D:function c2D(){},
c2E:function c2E(){},
c2G:function c2G(){},
c2H:function c2H(){},
c2I:function c2I(){},
c2J:function c2J(){},
c2K:function c2K(){},
c2L:function c2L(){},
c2M:function c2M(){},
c2N:function c2N(){},
c2O:function c2O(){},
c2P:function c2P(){},
c20:function c20(){},
c2_:function c2_(d){this.a=d},
c1L:function c1L(){},
c1Z:function c1Z(d,e){this.a=d
this.b=e},
c1M:function c1M(){},
c1N:function c1N(d){this.a=d},
c1P:function c1P(){},
c1Q:function c1Q(d){this.a=d},
c1R:function c1R(d){this.a=d},
c1S:function c1S(d){this.a=d},
c1X:function c1X(d){this.a=d},
c1Y:function c1Y(d){this.a=d},
c1T:function c1T(d){this.a=d},
c1U:function c1U(){},
c1V:function c1V(){},
c1W:function c1W(d){this.a=d},
c1O:function c1O(){},
c3C:function c3C(d){this.a=d},
c3L:function c3L(d){this.a=d},
c3M:function c3M(){},
c3N:function c3N(){},
c31:function c31(){},
c3n:function c3n(){},
c34:function c34(){},
c35:function c35(d){this.a=d},
c36:function c36(){},
c3f:function c3f(d){this.a=d},
c32:function c32(d){this.a=d},
c33:function c33(d,e){this.a=d
this.b=e},
c3g:function c3g(d){this.a=d},
c3h:function c3h(){},
c3i:function c3i(d){this.a=d},
c3j:function c3j(){},
c3k:function c3k(){},
c3l:function c3l(d){this.a=d},
c3o:function c3o(){},
c3m:function c3m(d,e){this.a=d
this.b=e},
c37:function c37(){},
c38:function c38(d){this.a=d},
c39:function c39(d){this.a=d},
c3a:function c3a(){},
c3b:function c3b(){},
c3c:function c3c(d){this.a=d},
c3d:function c3d(d){this.a=d},
c3e:function c3e(d){this.a=d},
c3Q:function c3Q(d){this.a=d},
c3R:function c3R(d){this.a=d},
c3O:function c3O(d){this.a=d},
c3P:function c3P(){},
c3H:function c3H(){},
c3I:function c3I(){},
c3J:function c3J(){},
c3K:function c3K(){},
c3p:function c3p(d,e){this.a=d
this.b=e},
c3q:function c3q(d){this.a=d},
c3r:function c3r(){},
c3s:function c3s(d){this.a=d},
c3D:function c3D(){},
c3E:function c3E(d){this.a=d},
c3F:function c3F(){},
c3G:function c3G(){},
c3A:function c3A(){},
c3B:function c3B(){},
c3z:function c3z(d){this.a=d},
c3y:function c3y(d){this.a=d},
c3u:function c3u(d){this.a=d},
c3t:function c3t(){},
c3x:function c3x(d,e,f){this.a=d
this.b=e
this.c=f},
c3v:function c3v(d){this.a=d},
c3w:function c3w(){},
ccs:function ccs(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
cdr:function cdr(){},
cds:function cds(d){this.a=d},
ccu:function ccu(d){this.a=d},
ccv:function ccv(d){this.a=d},
ccw:function ccw(d){this.a=d},
ccH:function ccH(d){this.a=d},
ccS:function ccS(d){this.a=d},
cd2:function cd2(d){this.a=d},
cdd:function cdd(d){this.a=d},
cdm:function cdm(d){this.a=d},
cdn:function cdn(d){this.a=d},
cdo:function cdo(d){this.a=d},
cdp:function cdp(d){this.a=d},
ccx:function ccx(){},
ccy:function ccy(d){this.a=d},
ccz:function ccz(d){this.a=d},
ccA:function ccA(d){this.a=d},
ccB:function ccB(d){this.a=d},
ccC:function ccC(d){this.a=d},
ccD:function ccD(d){this.a=d},
ccE:function ccE(d){this.a=d},
ccF:function ccF(d){this.a=d},
ccG:function ccG(d){this.a=d},
ccI:function ccI(d){this.a=d},
ccJ:function ccJ(d){this.a=d},
ccK:function ccK(d){this.a=d},
ccL:function ccL(d){this.a=d},
ccM:function ccM(d){this.a=d},
ccN:function ccN(d,e){this.a=d
this.b=e},
ccO:function ccO(){},
ccP:function ccP(d){this.a=d},
ccQ:function ccQ(d){this.a=d},
ccR:function ccR(d){this.a=d},
ccT:function ccT(d){this.a=d},
ccU:function ccU(){},
ccV:function ccV(){},
ccW:function ccW(){},
ccX:function ccX(d){this.a=d},
ccY:function ccY(){},
ccZ:function ccZ(d){this.a=d},
cd_:function cd_(d){this.a=d},
cd0:function cd0(d){this.a=d},
cd1:function cd1(d){this.a=d},
cd3:function cd3(d){this.a=d},
cd4:function cd4(d){this.a=d},
cd5:function cd5(d){this.a=d},
cd6:function cd6(d){this.a=d},
cd7:function cd7(d){this.a=d},
cd8:function cd8(d){this.a=d},
cct:function cct(){},
cd9:function cd9(d){this.a=d},
cda:function cda(d){this.a=d},
cdb:function cdb(d){this.a=d},
cdc:function cdc(d){this.a=d},
cde:function cde(d){this.a=d},
cdf:function cdf(d){this.a=d},
cdg:function cdg(d){this.a=d},
cdh:function cdh(d){this.a=d},
cdi:function cdi(d){this.a=d},
cdj:function cdj(d){this.a=d},
cdk:function cdk(){},
cdl:function cdl(){},
cdq:function cdq(d){this.a=d},
PT:function PT(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.fC=_.bk=""
_.i6=null
_.fI=!1
_.eh=d
_.fA=""
_.hE=!1
_.iW=null
_.cG=0
_.dc=_.ei=!1
_.b2=""
_.dt=e
_.dH=f
_.bV=""
_.f5=g
_.eq=_.hh=_.ew=""
_.iL=h
_.jV=null
_.nB=""
_.jW=i
_.kt=_.l_=_.mV=null
_.i7=j
_.m9=!1
_.ku=null
_.mW=""
_.iM=k
_.l0=l
_.nC=null
_.mX=!1
_.lG=""
_.lH=m
_.nD=!1
_.e0=""
_.l1=!1
_.l2=0
_.ma=!1
_.oG=""
_.nE=-1
_.pD=n
_.pE=""
_.jX=-1
_.nF=null
_.nG=!1
_.jY=0
_.ja=""
_.dW=-1
_.bw=!1
_.kv=_.iv=_.e1=""
_.fh=!1
_.vV=_.bS=""
_.qY=!1
_.pF=null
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
_.bg=!1
_.ag=_.L=""
_.a9=0
_.ao=""
_.am=!1
_.aU=0
_.ar=_.aF=_.aD=null
_.aq=!1
_.aS=null
_.cV=_.cH=_.be=""
_.cB=!1
_.cL=_.b0=_.bf=_.cF=""
_.dr=!1
_.dM=_.dU=_.eo=_.dz=_.aY=_.cM=""
_.P=!1
_.O=_.dX=""
_.bx=_.a_=_.ae=!1
_.cS=_.cE=_.by=""
_.ep=null
_.fJ=""
_.fR=!1
_.dd=_.di=""
_.f6=null
_.hU=""
_.hi=!1
_.hF=""
_.eO=null
_.kw=""
_.cQ=u
_.iw=v
_.jZ=""},
aKg:function aKg(){},
aKr:function aKr(){},
aKs:function aKs(){},
aKt:function aKt(){},
aLd:function aLd(){},
aLe:function aLe(){},
aLf:function aLf(d){this.a=d},
aKQ:function aKQ(){},
aKR:function aKR(d){this.a=d},
aKT:function aKT(d){this.a=d},
aKU:function aKU(d){this.a=d},
aKS:function aKS(d){this.a=d},
aKV:function aKV(d){this.a=d},
aKu:function aKu(d){this.a=d},
aKv:function aKv(d){this.a=d},
aKw:function aKw(){},
aKx:function aKx(){},
aKy:function aKy(){},
aKX:function aKX(d,e){this.a=d
this.b=e},
aL9:function aL9(d,e){this.a=d
this.b=e},
aKY:function aKY(){},
aKZ:function aKZ(){},
aLa:function aLa(){},
aLb:function aLb(){},
aLc:function aLc(){},
aL1:function aL1(d){this.a=d},
aL2:function aL2(d){this.a=d},
aL3:function aL3(){},
aL4:function aL4(d){this.a=d},
aL5:function aL5(){},
aKW:function aKW(d){this.a=d},
aL6:function aL6(){},
aL7:function aL7(){},
aL8:function aL8(d){this.a=d},
aL_:function aL_(d){this.a=d},
aL0:function aL0(d){this.a=d},
aKh:function aKh(d){this.a=d},
aKi:function aKi(d){this.a=d},
aKj:function aKj(d){this.a=d},
aKk:function aKk(){},
aKl:function aKl(){},
aKm:function aKm(){},
aKn:function aKn(){},
aKo:function aKo(){},
aKp:function aKp(d){this.a=d},
aKq:function aKq(d){this.a=d},
aKf:function aKf(){},
aKA:function aKA(){},
aKB:function aKB(){},
aKC:function aKC(){},
aKI:function aKI(){},
aKJ:function aKJ(){},
aKK:function aKK(){},
aKL:function aKL(){},
aKM:function aKM(){},
aKz:function aKz(d){this.a=d},
aKN:function aKN(){},
aKO:function aKO(){},
aKP:function aKP(d){this.a=d},
aKD:function aKD(){},
aKE:function aKE(){},
aKF:function aKF(){},
aKG:function aKG(){},
aKH:function aKH(){},
cI3:function cI3(){},
p5(d,e){return new A.bA(D.an,d,e,0,null,!1,!1,0,null,!1,null,!1)},
enp(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cE6(j,d)
j.b=!1
v=new A.cE5(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.al([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fH.af(u)||D.zY.af(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.al([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fH.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fH.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.al([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.c("^(?:oh|o|zero)$",!0,!1,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fH.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fH.h(0,d[j.a+1])
u.toString
return new B.al([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fH.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fH.h(0,d[p]))
p=n}if(o.length>=3)return new B.al([p-e,0,B.ar(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.c("^(?:hundred|thousand|grand|percent)$",!0,!1,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.al([t,u,null,!0]):new B.al([t,0,u,!1])}}j.a=m
return new B.al([m-e,0,v,l])},
d2(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.c("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=A.dov(B.E(a3,a2,"'"))
w=B.c("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=B.E(a2,w,"'")
w=B.c('[\u201c\u201d"\u2013\u2014()]',!0,!1,!1)
a2=B.E(a2,w," ")
w=B.c("\\be\\.on\\b",!1,!1,!1)
v=B.E(a2,w,"eon")
a1.a=v
a2=B.c("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1,!1)
a2=B.E(v,a2," ")
w=B.c("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1,!1)
v=a1.a=B.E(a2,w," ")
u=C.c.F(v,B.c("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1,!1)," ")
if(u!==v){a2=B.c("\\d",!0,!1,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.e49().aQ(0,new A.cI7(a1))
t=B.d([],x.U)
for(a2=$.e_f().ba(0,a1.a),a2=new B.dB(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.q();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.X(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.p5("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.p5(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.c("^\\d{1,3}(?:,\\d{3})+",!0,!1,!1)
k=q.b.test(p)
if(k)j=B.E(p,",","")
else{q=B.c("[,:]",!0,!1,!1)
j=B.E(p,q,".")}i=B.cH(j)
if(m==="k")t.push(new A.bA(D.a4,o,"",C.h.a6(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bA(D.a4,o,"",C.h.a6(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.ew(j,".",0)||k)t.push(new A.bA(D.a4,o,"",C.h.a6(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.p5(o,"long_number"))
else{h=B.ar(j,a0)
t.push(new A.bA(D.a4,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.c("^[.,;:!?]$",!0,!1,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bA(D.c2,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.d(g.split("-"),w)
if(f.length>1&&C.a.aP(f,new A.cI8()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.p5(d,d))}else t.push(A.p5(o,g))}return new A.qr(A.eoj(A.eop(t)))},
eop(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.d([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.an){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aE(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cFl(u).$1(t))
continue}s=B.c("^(?:grand|thousand|hundred|k)$",!0,!1,!1)
if(s.b.test(t)){s=B.aE(e)
s=s==null?f:s.a===D.a4
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bA(D.a4,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.d([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.an))break
q.push(d[p].c);++p}o=A.enp(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a4p()
if(!t.b.test(j)){t=$.d0C()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.d([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.a.ac(t," ")
e.push(l==null?new A.bA(D.a4,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bA(D.a4,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
eoj(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.d([],x.U),a0=new A.cF6(a2),a1=new A.cFf(a2)
for(w=B.r(a2),v=w.c,w=w.i("ci<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.an
q=!1
if(r){p=$.a4p()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aE(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bA(D.a4,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a4p()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.q(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aE(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.q(a0.$1(u+1),"of")?2:1
d.push(new A.bA(D.a4,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a4){d.push(t)
continue}else{s=$.a4p()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.azU(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.ew(t.b,"\xa3",0)){s=u+3
r=new B.ci(a2,s,e,w)
r.ee(a2,s,e,v)
r=r.u(0,new A.cF5())
s=r}if(s){u=n
continue}t=new A.bA(D.a4,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.d0C()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bA(D.a4,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.c("^(?:and|um|uh|er|erm|like)$",!0,!1,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.d0C()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.c("^\\d\\d$",!0,!1,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.elV(a2,u)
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
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a4p()
o=a0.$1(n)
if(!p.b.test(o)){p=B.c("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.enD(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.an){p=$.jf().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bA(D.a4,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
enD(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.c2))break
if(d[v].a===D.a4)return!0;++v}return!1},
elV(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a4||u===D.c2)return!1
if(u===D.an){v=$.jf().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
ty:function ty(d,e){this.a=d
this.b=e},
bA:function bA(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
qr:function qr(d){this.a=d},
aHN:function aHN(){},
aHL:function aHL(d){this.a=d},
aHM:function aHM(){},
cE6:function cE6(d,e){this.a=d
this.b=e},
cE5:function cE5(d,e,f){this.a=d
this.b=e
this.c=f},
cI7:function cI7(d){this.a=d},
cI8:function cI8(){},
cFl:function cFl(d){this.a=d},
cF6:function cF6(d){this.a=d},
cFf:function cFf(d){this.a=d},
cF5:function cF5(){},
p6:function p6(d,e,f){this.a=d
this.b=e
this.c=f},
cI5:function cI5(){},
cI6:function cI6(d){this.a=d},
cI4:function cI4(d){this.a=d},
cHY:function cHY(){},
ety(d){return $.dou=d},
eq2(d){return d instanceof A.PT&&d.bk.length!==0}},D,E,F,G,I,H,K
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
A.qt.prototype={}
A.EF.prototype={}
A.aIR.prototype={
gEB(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.E(r.toLowerCase(),"&","and")
q=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
r=C.c.bZ(C.c.X(B.E(r,q," ")),B.c("\\s+",!0,!1,!1))
w.m(0,s.a,new B.am(r,A.dow(),B.r(r).i("am<1,j>")).ac(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
guQ(){var w=this.a
return new B.k(w,new A.aIS(),B.r(w).i("k<1>"))},
nO(d){var w,v,u,t,s,r,q,p=this,o=A.y2(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gEB().h(0,t.a)===o)return t}if(n>=4)for(n=p.guQ(),w=J.ao(n.a),n=new B.cp(w,n.b),v=x.s;n.q();){s=w.gE()
r=B.d(p.gEB().h(0,s.a).split(" "),v)
if(r.length>1&&C.a.j(r,o)&&!$.jf().j(0,o))return s}for(n=$.AR(),n=new B.cA(n,B.J(n).i("cA<1,2>")).ga1(0);n.q();){q=n.d
if(q.b.b.u(0,new A.aJ3(o))){t=p.we(q.a)
if(t!=null)return t}}return null},
we(d){var w,v,u,t,s,r=this,q=$.AR().h(0,d)
q.toString
for(w=r.guQ(),v=J.ao(w.a),w=new B.cp(v,w.b),u=q.b;w.q();){t=v.gE()
s=r.gEB().h(0,t.a)
s.toString
if(u.u(0,new A.aJ4(s)))return t}for(w=r.guQ(),v=J.ao(w.a),w=new B.cp(v,w.b);w.q();){t=v.gE()
if(u.u(0,new A.aJ5(" "+B.e(r.gEB().h(0,t.a))+" ")))return t}for(w=r.guQ(),v=J.ao(w.a),w=new B.cp(v,w.b),q=q.c;w.q();){u=v.gE()
if(q.j(0,u.c))return u}return null},
I0(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.d28(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.w,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.E(n.toLowerCase(),"&","and")
k=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
l=C.c.X(B.E(l,k," "))
l=B.ew(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a2A(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guQ(),a5=B.a2(new B.k(a4,new A.aIV(a1,a6),a4.$ti.i("k<w.E>")))
if(a5!=null)return new B.b(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.we(s)
t=r!=null
if(t&&s==="pets"){q=$.d0F().h(0,s)
q.toString
p=new A.aIW(a6)
o=new B.k(q,p,B.r(q).i("k<1>"))
for(q=C.a.ga1(q),p=new B.cp(q,p);p.q();){n=q.gE()
for(m=a1.guQ(),l=J.ao(m.a),m=new B.cp(l,m.b),n=n.b;m.q();){k=l.gE()
j=k.b
j=B.E(j.toLowerCase(),"&","and")
i=B.c(a3,!0,!1,!1)
j=C.c.X(B.E(j,i," "))
if(n.b.test(j))return new B.b(k,a2)}}q=$.d0F().h(0,s)
q.toString
if(C.a.u(q,new A.aIX(r))&&!o.gap(0)){h=o.ga1(0)
if(!h.q())B.a4(B.aZ())
return new B.b(r,h.gE().a)}}if(t)return new B.b(r,s==="fuel"&&C.a.gD(a4)!=="fuel"?"Car":a2)
g=$.d0F().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.guQ(),p=J.ao(q.a),q=new B.cp(p,q.b),n=d.c.b,m=d.b;q.q();){l=p.gE()
k=l.b
k=B.E(k.toLowerCase(),"&","and")
j=B.c(a3,!0,!1,!1)
k=C.c.X(B.E(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.b(l,a2)
if(f==null)f=new B.b(l,d)}}if(f!=null){a0=B.a2(new B.k(g,new A.aIY(a6),B.r(g).i("k<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.b(a4,w==null?$.AR().h(0,s).a:w)}}if(t===0||!F.a3u.j(0,C.a.gD(a4)))for(a4=a1.guQ(),w=J.ao(a4.a),a4=new B.cp(w,a4.b);a4.q();){v=w.gE()
t=B.c("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1,!1)
q=v.b
q=B.E(q.toLowerCase(),"&","and")
p=B.c(a3,!0,!1,!1)
q=C.c.X(B.E(q,p," "))
if(t.b.test(q))return new B.b(v,a2)}return F.rb}}
A.aJ6.prototype={
Rn(d,e){var w,v,u,t,s,r,q,p,o=B.K(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.B(0,w[u].b)
for(v=e.length,t=B.r(w),s=t.i("k<1>"),t=t.i("er<1,j>"),u=0;u<e.length;e.length===v||(0,B.p)(e),++u){r=e[u]
if(r.at||r.a===0)continue
if(C.a.u(d,new A.aJb(r)))continue
if(this.aFO(Math.abs(r.a)))continue
q=o.a===1?o.gZ(0):B.a2(new B.er(new B.k(w,new A.aJc(r),s),new A.aJd(),t))
if(q!=null){p=E.xm(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aFO(d){var w=!1
if(C.e.S(d,100)===0)if(!C.a.u(this.b,new A.aJ8(d))){w=B.c("(?<!\\d)"+C.e.a7(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1,!1)
w=w.b.test(this.a)}return w}}
A.asE.prototype={
gro(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.ak(B.C(w),B.H(w),B.a9(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gjC(){var w=B.y(this.b,x.a)
C.a.A(w,this.f)
return w},
b24(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=new A.caD(i),g=new A.caB(i),f=new A.caE(),e=new A.caw(i,new A.cax(i)),d=i.c,a0=$.dRe().p(d)
if(a0==null)a0=$.dRb().p(d)
if(a0!=null){d=a0.b
w=d[1]
w.toString
v=h.$1(w)
w=v.b
u=B.aE(w)
if(u==null)return v
t=B.d([],x.R)
d=d[2]
d.toString
e.$3(u,d,t)
d=x.a
s=B.y(v.a,d)
C.a.A(s,t)
d=B.y(w,d)
C.a.A(d,t)
return new E.L(s,d,v.c)}a0=$.dR_().p(d)
w=i.b
r=B.aE(new B.k(w,new A.cau(),B.r(w).i("k<1>")))
if(a0!=null&&r!=null){d=a0.b[1]
d.toString
w=i.f
e.$3(r,d,w)
return new E.L(i.gjC(),w,B.K(x.a))}q=new A.caz()
a0=$.dR7().p(d)
w=!1
if(a0!=null){s=a0.b
p=s[2]
p.toString
if(q.$1(p)){w=s[3]
w.toString
w=q.$1(w)}}if(w){d=B.c("\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b",!1,!1,!1)
w=a0.b
s=w[1]
s.toString
s=d.p(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return h.$1(C.c.X(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}a0=$.dR9().p(d)
if(a0!=null){w=a0.b
s=w[1]
s.toString
s=g.$1(s)
w=w[2]
w.toString
w=s>g.$1(w)}else w=!1
if(w){d=a0.b
w=d[3]
s=d[2]
p=d[4]
n=d[1]
n.toString
n=g.$1(n)
d=d[2]
d.toString
return h.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(f.$1(n-g.$1(d))))}a0=$.dR2().p(d)
if(a0!=null){w=a0.b
s=w[2]
s.toString
s=g.$1(s)
w=w[4]
w.toString
w=s>g.$1(w)}else w=!1
if(w){d=a0.b
w=d[1]
s=d[2]
s.toString
s=g.$1(s)
p=d[4]
p.toString
return h.$1(B.e(w)+" "+B.e(f.$1(s-g.$1(p)))+", "+B.e(d[3])+" "+B.e(d[4]))}a0=$.dR4().p(d)
if(a0!=null){w=a0.b
s=w[1]
s.toString
s=g.$1(s)
w=w[3]
w.toString
w=s>g.$1(w)}else w=!1
if(w){d=a0.b
v=h.$1(B.e(d[2])+" "+B.e(d[1]))
m=A.Ad(i.a,v.a,B.e(d[3])+" "+B.e(d[4]),i.d).j2()
d=B.y(v.b,x.a)
C.a.A(d,m.b)
return new E.L(m.a,d,v.c)}a0=$.dR8().p(d)
if(a0!=null){d=a0.b[3]
d.toString
return h.$1(d)}a0=$.dR1().p(d)
if(a0!=null){d=a0.b[1]
d.toString
v=h.$1(d)
l=i.a.gjd().we("gifts")
d=v.b
w=d.length
if(w>1&&l!=null)for(s=l.a,k=0;k<w;++k){u=d[k]
if(!(u.x!=null&&u.w!=null)&&u.y==null){u.b=s
u.y=null
u.f=u.Q=!1
u.as=null}}return v}a0=B.c("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1,!1).p(d)
if(a0!=null){d=new A.caA(i)
w=a0.b
s=w[1]
s.toString
j=d.$1(s)
s=w[2]
s.toString
m=d.$1(s)
d=J.bH(j)
if(d.gC(j)>1&&J.bf(m)>=d.gC(j)&&B.bk(j,0,x.N).aP(0,new A.cav(m))){d=w[2]
d.toString
return h.$1(d)}}return null},
bbb(){var w,v,u,t,s,r,q,p,o,n=this,m=n.b24()
if(m!=null)return m
w=n.c
v=$.dRc().p(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.Ad(w,n.b,t,s).j2()
q=A.Ad(w,r.a,"make it "+B.e(u[2]),s).j2()
s=r.b
u=x.a
w=B.y(s,u)
C.a.A(w,q.b)
u=B.bt(r.c,u)
u.A(0,q.c)
return new E.L(q.a,w,u.dn(B.el(s,B.r(s).c)))}p=$.dR5().p(w)
if(p==null)return null
w=new A.cbp(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.Ad(n.a,n.b,B.e(u[1])+C.h.az(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).j2()},
ba9(){var w,v,u,t,s=this,r=B.c("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1,!1),q=B.y(s.gjC(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.r(m).i("k<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aE(new B.k(m,new A.cbe(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.c("^\\W*and\\b",!0,!1,!1)
v=!v.b.test(o)}if(v)continue
if(!C.a.V(m,w)){w.e=!1
s.r.B(0,w)}return}},
bb3(){var w,v,u,t,s,r,q,p,o,n=this,m=n.c,l=$.dRd().p(m)
if(l==null)return null
w=l.b
v=C.c.R(m,0,w.index)
w=w[1]
w.toString
w=A.d2(w).a
u=B.a2(new B.k(w,new A.cbf(),B.r(w).i("k<1>")))
if(u!=null){m=B.c("\\d.*\\d",!0,!1,!1)
m=!m.b.test(v)}else m=!0
if(m)return null
t=n.fm(u,D.cu)
s=new A.cbj()
m=n.a
w=B.d([],x.R)
for(r=n.b,q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)w.push(r[p].aX())
q=n.d
o=A.Ad(m,w,v,q).j2()
w=o.b
if(w.length>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(o.a),t)
else w=!0
if(w)return null
return A.Ad(m,r,v,q).j2()},
aSS(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dRa().p(j)
if(i==null||!C.c.j(C.c.R(j,0,i.b.index),B.c("[a-zA-Z]",!0,!1,!1)))return null
w=C.c.v(C.c.v(C.c.F(C.c.aa(j,i.gbp()),B.c("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1,!1),"or "),B.c("\\b(them|those|the) two\\b",!1,!1,!1),new A.c9j()),B.c("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1,!1),new A.c9k())
v=B.c("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1,!1).p(w)
j=B.d([C.c.R(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbp()
j.push(C.c.aa(w,u==null?0:u))
s=k.b
u=x.R
r=B.d([],u)
t=x.a
q=B.K(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.asE(o,s,j[m],n,B.d([],u),B.K(t)).j2()
s=l.a
C.a.A(r,l.b)
q.A(0,l.c)}return new E.L(s,r,q.dn(B.el(r,t)))},
j2(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.bbb(),k=l==null?m.bb3():l
if(k==null)k=m.aSS()
if(k!=null)return k
l=m.c
w=C.c.F(l,B.c("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1,!1),"")
v=B.c("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1,!1).p(w)
if(v!=null)if(!C.a.u(m.b,new A.cbs())){u=B.c("\\d|\\b(?:note|memo)\\s*:",!0,!1,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.X(t)
s=B.c("[.,;!?\\s]+$",!0,!1,!1)
m.w=A.lA(B.E(t,s,""))
w=C.c.R(w,0,u.index)}r=A.d2(C.c.v(C.c.F(B.aq(w,B.c("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1,!1),new A.cbt(),null),B.c("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1,!1),", split in half"),B.c("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1,!1),new A.cbu()))
if(A.efK(m,r))return new E.L(m.gjC(),m.f,m.r)
A.efN(m,r)
m.aVi(r)
if(!m.aGc(r))m.aa8(r.a)
if(m.w!=null){u=m.f
q=B.aE(u)
if(q==null){t=m.b
q=B.aE(new B.k(t,new A.cbv(),B.r(t).i("k<1>")))}if(q!=null){if(!C.a.j(u,q))m.r.B(0,q)
u=m.w
u.toString
q.c=u}}for(u=m.b,t=u.length,s=m.f,p=m.r,o=0;o<u.length;u.length===t||(0,B.p)(u),++o){q=u[o]
if(q.e&&q.at&&q.y!=null&&C.a.u(s,new A.cbw(q))){q.e=!1
p.B(0,q)}}for(t=s.length,o=0;n=s.length,o<n;s.length===t||(0,B.p)(s),++o){q=s[o]
q.k1=l
q.Qu()}if(n!==0){m.ba9()
for(l=u.length,o=0;o<l;++o)u[o].dy=!1}return new E.L(m.gjC(),s,p)},
aGc(d){var w,v,u,t,s,r,q,p,o,n=this.b,m=B.r(n).i("k<1>"),l=B.y(new B.k(n,new A.c8a(),m),m.i("w.E"))
n=d.a
m=B.r(n).i("k<1>")
w=B.y(new B.k(n,new A.c8b(),m),m.i("w.E"))
n=l.length
m=!0
if(n>=2)if(w.length===n){n=B.c("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1,!1)
m=d.gc4()
n=!n.b.test(m)}else n=m
else n=m
if(n)return!1
for(n=this.r,m=x.U,v=0;v<l.length;++v){u=l[v]
t=u.aX()
t.db=null
u.db=t
t=w[v]
s=B.d([],m)
for(r=u.c.toLowerCase().split(" "),q=r.length,p=0;p<q;++p){o=r[p]
if(o.length!==0)s.push(A.p5(o,o))}t=Math.abs(this.fm(t,s))
u.a=u.a<0?-t:t
n.B(0,u)}return!0},
aVi(d){var w,v,u,t,s,r,q,p=this
d.bX(B.c("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1,!1),new A.c9t())
d.bX(B.c("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1,!1),new A.c9u())
d.bX(B.c("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1,!1),new A.c9v())
d.bX(B.c("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1,!1),new A.c9x(d))
A.a3A(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a4){s=u[w+1]
if(s.a===D.an){t=$.jf().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.r(u)
r=s.c
s=s.i("ci<1>")
q=new B.ci(u,0,t,s)
q.ee(u,0,t,r)
q=B.y(q,v)
q.push(D.GT)
s=new B.ci(u,t,null,s)
s.ee(u,t,null,r)
C.a.A(q,s)
d.a=q}}d.bX(B.c("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.c9y())
if(A.di(d.a).length===0)d.bX(B.c("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1,!1),new A.c9z())
d.bX(B.c("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1,!1),new A.c9A(d))
p.b0X(d)
p.aWr(d)
p.a.Ib(d)
p.aWN(d)
p.aMW(d)},
aWN(d){var w,v,u,t,s=B.K(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(t.e)s.A(0,A.ME(t))}for(w=A.vk(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.B(0,w[u].c)
d.bX(B.c("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1,!1),new A.ca0(this,s,d))},
b0X(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bX(B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1,!1),new A.cap(this))
d.bX(B.c("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1,!1),new A.caq())
d.bX(B.c("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1,!1),new A.car(this))
w=d.a
v=B.K(x.S)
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
if(s)v.B(0,u)
continue}if(q.a!==D.an)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a4){p=t.e
p=(p==null?0:p)<13}}if(p){v.B(0,u)
continue}p=$.jf().j(0,s)
if(!p){p=B.c("^(?:groceries|clothes|dollars?)$",!0,!1,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a4||v.j(0,m))&&w[m].a!==D.c2
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a4||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.a.u(C.a.b6(w,r,Math.min(m,u+4)),new A.cas())||C.a.u(A.di(C.a.b6(w,r,m)),new A.cat())
s=B.c("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.an){s=$.jf()
p=l.c
s=s.j(0,p)
if(s){s=B.c("^(?:for|on|at|and)$",!0,!1,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.ehe(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.B(0,u)}if(v.a===0)return
s=B.d([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aWr(d){var w,v=this.b,u=B.aE(new B.k(v,new A.c9M(),B.r(v).i("k<1>")))
if(u!=null&&u.at&&u.y!=null)d.bX(B.c("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1,!1),new A.c9N())
if(!C.c.j(d.gc4(),"categor"))return
d.bX(B.c("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1,!1),new A.c9O())
v=new A.c9V()
w=new A.c9K(d,new A.c9I(),v)
w.$2(B.c("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1,!1),1)
w.$2(B.c("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
w.$2(B.c("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1,!1),1)
w.$2(B.c("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
w.$2(B.c("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),1)
d.bX(B.c("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),new A.c9P(v))
d.bX(B.c("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1,!1),new A.c9Q())
d.bX(B.c("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1,!1),new A.c9R())},
aMW(d){d.bX(B.c("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1,!1),new A.c9b())
d.bX(B.c("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1,!1),new A.c9c())
d.bX(B.c("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1,!1),new A.c9d())
d.bX(B.c("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1,!1),new A.c9e())},
aa8(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aM([0],x.S),a9=B.K(x.N)
for(w=a6.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(t.e)a9.A(0,A.ME(t))}for(v=a9.$ti,s=v.i("ij<1>"),v=v.c,r=B.r(b0),q=r.c,r=r.i("ci<1>"),p=0;p<b0.length;++p){o=b0[p]
n=o.a
if(n===D.fA)a8.B(0,p)
if(n===D.c2&&p+1<b0.length)a8.B(0,p)
m=p>0
if(m){l=o.c
l=l==="and"||l==="then"||l==="but"}else l=!1
if(l){k=C.a.b6(b0,a8.e2(0,I.hM),p)
j=A.vk(k)
if(!(C.a.u(j,new A.c8s(a9))&&C.a.aP(k,new A.c8t())&&C.a.aP(j,new A.c8u(a9))))a8.B(0,p)}l=!1
if(m)if(n!==D.an)if(n===D.a4){m=p+1
if(m<b0.length){l=B.c("^(?:of|more|less|extra)$",!0,!1,!1)
m=b0[m]
m=l.b.test(m.c)}else m=l}else m=l
else m=!0
else m=l
if(m){m=new B.ci(b0,p,a7,r)
m.ee(b0,p,a7,q)
m=m.hY(0,9)
i=new B.am(m,new A.c8F(),m.$ti.i("am<aN.E,j>")).ac(0," ")+" "
m=$.dR6()
l=!1
if(m.b.test(i)){m=p-1
h=b0[m].a
if(h!==D.fA){g=!1
if(h===D.a4)if(o.c==="of"){h=B.c("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1,!1)
h=!h.b.test(i)}else h=g
else h=g
if(!h){l=B.c("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1,!1)
m=b0[m]
m=!l.b.test(m.c)}else m=l}else m=l}else m=l
if(m)a8.B(0,p)
for(m=new B.ij(a9,a9.r,s),m.c=a9.e,l=p-1;m.q();){h=m.d
h=B.c("^(?:the |my )?"+B.f8(h==null?v.a(h):h)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1,!1)
if(h.b.test(i)){f=b0[l].c
h=B.c("^(?:except|but|of|not)$",!0,!1,!1)
if(!h.b.test(f))h=f!=="and"||a8.j(0,l)
else h=!1
if(h)a8.B(0,p)}}}if(n===D.an){n=$.jf().j(0,o.c)
n=!n}else n=!1
if(n)a9.B(0,o.c)}e=B.y(a8,a8.$ti.c)
C.a.h9(e)
a9=x.U
d=B.d([],a9)
for(v=x.F,s=a6.f,r=x.a,q=a6.r,n=C.a.gbd(w),a0=0;m=e.length,a0<m;){l=e[a0];++a0
a1=C.a.b6(b0,l,a0<m?e[a0]:b0.length)
m=B.a2(a1)
a2=(m==null?a7:m.a)===D.fA?C.a.gD(a1).c:""
m=B.d([],a9)
for(l=a1.length,u=0;u<a1.length;a1.length===l||(0,B.p)(a1),++u){o=a1[u]
if(o.a!==D.fA)m.push(o)}a3=a6.b_p(d)
l=a2==="!!"
if(l&&a3.length!==0){if(C.a.aP(a3,new A.c8G())&&!C.a.u(m,new A.c8H())){a4=a6.acd(d)
if(a4.length===0)a5=a7
else{l=B.y(w,r)
C.a.A(l,s)
l=B.y(l,r)
C.a.A(l,a4)
a5=new A.zT(a6,l,m,a2,!0).j2()}if(a5!=null){m=B.y(a4,r)
C.a.A(m,a5.b)
C.a.A(s,m)
d=B.d([],a9)
continue}}if(A.di(a3).length===0){l=B.y(w,r)
C.a.A(l,s)
if(l.length===0)a5=a7
else{l=B.y(w,r)
C.a.A(l,s)
a5=new A.zT(a6,l,m,a2,a6.y).j2()}if(a5!=null){C.a.A(s,a5.b)
m=a5.a
q.A(0,new B.k(m,n,B.J(m).i("k<1>")))
d=B.d([],a9)
a6.y=!0
continue}}if(A.vk(m).length!==0||C.a.u(m,new A.c8I())){l=B.r(a3).i("k<1>")
h=B.y(C.a.b6(d,0,d.length-a3.length),v)
C.a.A(h,B.JH(new B.k(a3,new A.c8J(),l),1,l.i("w.E")))
C.a.A(h,new B.k(a3,new A.c8K(m),l))
C.a.A(h,m)
d=h}else{l=B.y(d,v)
C.a.A(l,m)
d=l}continue}if(a3.length===0||l){a4=a6.acd(d)
l=B.y(w,r)
C.a.A(l,s)
l=B.y(l,r)
C.a.A(l,a4)
if(l.length!==0){a5=new A.zT(a6,l,m,a2,a6.y).j2()
if(a5!=null){C.a.A(s,a4)
C.a.A(s,a5.b)
m=a5.a
q.A(0,new B.k(m,n,B.J(m).i("k<1>")))
d=B.d([],a9)
a6.y=!0
continue}}}a6.y=!1
l=B.y(d,v)
if(a2.length!==0)l.push(D.GT)
C.a.A(l,m)
d=l}C.a.A(s,a6.ace(d,!0))
C.a.cJ(s,new A.c8L())},
b_p(d){var w,v,u,t=C.a.ij(d,new A.cab())
if(t<0){w=A.vk(d)
return!new B.k(w,new A.cac(),B.r(w).i("k<1>")).ga1(0).q()&&!C.a.u(d,new A.cad())?D.cu:d}v=C.a.k5(d,new A.cae(),t)
if(v<0)return D.cu
u=C.a.dK(d,v)
return A.vk(u).length===0?D.cu:u},
ace(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this
if(d.length===0)return B.d([],x.R)
w=B.d([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.e1&&t.Q)w.push(t)}s=B.d([],x.R)
v=B.r(d).i("k<1>")
r=B.y(new B.k(d,new A.c8e(w),v),v.i("w.E"))
v=B.d([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a4)v.push(q)
if(v.length===0)for(v=C.a.ga1(r),p=new B.cp(v,new A.c8f()),o=h.b;p.q();){n=v.gE()
if(o.length===0||e)w.push(n)}else{m=h.b41(r,v)
h.x=null
p=B.r(r).i("mt<1>")
l=B.a2(new B.k(new B.mt(r,new A.c8g(),p),new A.c8i(),p.i("k<w.E>")))
if(l!=null&&m.length>1)h.x=l.w
for(k=null,q=0;q<m.length;++q){j=h.aLU(m[q],r[v[q]],k)
if(j==null)continue
p=!1
if(k!=null)if(j.c==="Tip")p=!(j.x!=null&&j.w!=null)
if(p){p=k.a
o=Math.abs(Math.abs(p)+Math.abs(j.a))
k.a=p<0?-o:o
k.go=Math.abs(j.a)
continue}s.push(j)
k=j}if(s.length!==0){p=B.c("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1,!1)
v=new A.qr(C.a.dK(r,C.a.gG(v))).gc4()
v=p.b.test(v)}else v=!1
if(v)s.push(C.a.gG(s).aX())
h.b5_(r,s)}for(v=w.length,p=h.d,o=h.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){i=w[u]
if(i.b.length!==0&&C.a.u(o.gjd().a,new A.c8j(i)))continue
s.push(E.bdx(A.d5t(i),p))}return s},
acd(d){return this.ace(d,!1)},
b5_(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qr(d).gc4()
v=B.c("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1,!1)
if(!v.b.test(w))return
v=B.r(d).i("k<1>")
u=B.aE(new B.k(d,new A.caR(),v))
t=B.aE(new B.k(d,new A.caS(),v))
s=t==null?null:t.z
v=B.aE(new B.k(d,new A.caT(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.Wy(r,0)}if(q){l=u.w
m.d=l===0?o:B.ak(B.C(o),B.H(o),B.a9(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b41(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.d([a1],x.g)
w=new A.caI()
v=new A.caF(new A.caG(A.di(a1)))
u=a2.length
t=x.g
s=B.d([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.a.b6(a1,a2[r]+1,a2[q]))
p=x.c
o=B.d([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.b(w.$2(C.a.b6(a1,0,a2[0]),C.a.b6(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.d([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.d([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.a.dK(i,f),C.a.b6(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.y(o[f].b,l)
i.push(m)
g=new B.b(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.a.dK(C.a.gG(s),f),C.a.dK(a1,C.a.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.b(e,o[f].b)}a0=d.b
t=B.d([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.a.b6(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
Vz(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.H6(A.di(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c8q(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fm(d,e){return this.Vz(d,e,null)},
aLU(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qr(a9).gc4(),a7=B.c(" ?[.,]",!0,!1,!1),a8=B.E(a6,a7,"")
a7=B.r(a9)
w=a7.i("k<1>")
v=B.y(new B.k(a9,new A.c8U(),w),w.i("w.E"))
u=B.a2(new B.k(a9,new A.c8V(),w))
a7=a7.i("er<1,fd>")
t=new B.er(new B.k(a9,new A.c8W(),w),new A.c90(),a7)
s=B.a2(new B.k(t,new A.c91(),a7.i("k<w.E>")))
if(s==null)s=B.a2(t)
r=B.a2(new B.k(a9,new A.c92(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.Wy(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.c("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1,!1)
n=C.c.X(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.aLA(a9,b0,a8)
if(m!=null){a7=new E.aP(a4.Vz(b0,D.cu,300),a5,"",q,a4.Wx(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.c("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.px(v)
k=l.a
j=l.b
i=l.c
h=A.di(v)
g=A.H6(h,v)
n=B.c("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aTB(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a2(g.e.a),"income")){n=B.c("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1,!1)
if(n.b.test(a8))n=4000
else{n=B.c("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1,!1)
if(n.b.test(a8))n=1500
else{n=B.c("\\btax\\b",!0,!1,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bv){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.Vz(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.c("\\b(?:got|was|been) paid\\b(?! back)",!0,!1,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gjd().we("income"):k
d=B.c("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1,!1).p(a8)
if(d!=null){o=o.a
a0=B.a2(new B.k(o,new A.c93(d),B.r(o).i("k<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aP(o,a1,j,q,a4.Wx(a9),a5,a5,a5,!1,!1,a4.b_n(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.a.u(a9,new A.c94()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.c("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1,!1)
a3=C.c.X(a8)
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
a2.c=b1.c}if(r!=null)a4.a_L(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
Wy(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.ak(B.C(w),B.H(w),B.a9(w)-e,12,0,0,0)}return w},
Wx(d){var w=B.r(d)
w=new B.er(new B.k(d,new A.caX(),w.i("k<1>")),new A.caY(),w.i("er<1,j>")).ac(0," ")
return B.E(w,"_"," ")},
a_L(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gjd().nO(w)
if(v!=null)d.fF(v.a)
else{d.b=null
d.y=A.d5t(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aTB(d,e){var w,v,u,t=$.e4a()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a2(e.e.a),"income")){t=B.c("\\bspent\\b",!0,!1,!1)
return!t.b.test(d)}w=B.c("\\b(?:fine|ticket|bill|charged)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.c("\\b(?:refund|sold|back|reimburse)",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.e47()
v=B.c("\\$?(\\d+)",!0,!1,!1)
v=B.E(d,v,"1")
if(w.b.test(v))return!0
w=B.c("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1,!1)
if(w.b.test(d))return!0
w=B.c("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.c("\\b(?:bought|gift|present)\\b",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.c("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1,!1).p(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.MW(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.c("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.c("^(?:plus|\\+) \\$?\\d+",!0,!1,!1)
return t.b.test(d)&&this.b.length===0&&this.f.length===0},
b_n(d,e,f){var w=B.aE(new B.k(d,new A.ca9(),B.r(d).i("k<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
aLA(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.d([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga3G().a
v=a3.gbd7()
r=v==null?d:v.a
v=new A.cba(a6,w,new A.cb9(a6))
t=new A.cbc(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.r(a4).i("k<1>")
v=B.y(new B.k(a4,new A.caZ(),v),v.i("w.E"))
o=A.H6(A.di(v),a4)
n=!1
if(o!=null)if(!D.eZy.j(0,B.a2(o.e.a))){v=B.c("^(?:security )?deposit$|^atm",!0,!1,!1)
m=o.c
if(!v.b.test(m)){v=B.c("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dR3()
l=!0
if(!v.b.test(a6)){v=$.dbo()
if(!v.b.test(a6)){v=$.dbn()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.b(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.b(q,C.a.iY(w,new A.cb_(q)).a)
if(a2.a!=null)return new B.b(C.a.iY(w,new A.cb0(a2)).a,a2.a)
return new B.b(w[0].a,w[1].a)}k=$.dRf()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.c("atm|withdr|cash",!0,!1,!1)
a3=!a3.b.test(a6)}if(a3)return new B.b(q,s)
if(v){a3=B.a2(new B.k(w,new A.cb1(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.b(j,r)}if(n)return d
k=$.dbn().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a2(new B.k(w,new A.cb2(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.b(r,s)
if(i!=null)return new B.b(s,i)}h=$.dbo()
if(h.b.test(a6)&&w.length!==0){i=C.a.gD(w).a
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
if(C.a.gD(w).d)if(l){a3=B.c("\\b(?:move|transfer|took|take|pull)",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.b(q,s)
return d}w=$.dR0()
if(w.b.test(a6)&&A.vk(a4).length<3){i=a3.gTS()
if(i!=null&&i.a!==s)return new B.b(s,i.a)}if(!l){a3=B.c("\\bfrom\\b.*\\bto\\b",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.b(f,e)}return d}}
A.kI.prototype={}
A.zT.prototype={
gwh(){var w,v,u,t=this,s=t.f
if(s===$){w=t.b
v=B.r(w).i("k<1>")
u=B.y(new B.k(w,new A.bIl(),v),v.i("w.E"))
t.f!==$&&B.aC()
t.f=u
s=u}return s},
t6(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gwh()
if(e.length===0)return f
w=B.c("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1,!1).p(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.y(e,x.a)
C.a.cc(t,new A.bHJ())
A:{if("first"===u){t=C.a.gD(e)
break A}if("second"===u){t=B.qA(e,1)
break A}if("third"===u){t=B.qA(e,2)
break A}if("fourth"===u){t=B.qA(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.a.gD(t)
break A}if("most expensive"===u||"biggest"===u){t=C.a.gG(t)
break A}t=C.a.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.c.bJ(r," two")){s=s
s.toString
s=C.c.bJ(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.d([t],x.R)
else{t=B.r(e).c
q=u==="first"?B.b0(e,0,B.cC(2,"count",x.S),t).dJ(0):B.b0(e,e.length-2,f,t).dJ(0)}return new B.b(q,C.c.X(C.c.dj(d,v.index,w.gbp()," ref")))}}v=$.azu()
p=B.c(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1,!1).p(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aE(new B.k(e,new A.bHK(B.ar(t,f)),B.r(e).i("k<1>")))
if(o!=null)return new B.b(B.d([o],x.R),C.c.X(C.c.dj(d,v.index,p.gbp()," ref")))}v=B.c("(?:^| )the transfer(?= |$)",!0,!1,!1)
if(v.b.test(d)){o=B.aE(new B.k(e,new A.bHL(),B.r(e).i("k<1>")))
if(o!=null)return new B.b(B.d([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.d([],x.A)
for(v=B.r(e).i("d7<1>"),e=new B.d7(e,v),e=new B.b6(e,e.gC(0),v.i("b6<aN.E>")),t=this.a.a.a,s=B.r(t).i("k<1>"),v=v.i("aN.E"),m=d;e.q();){r=e.d
if(r==null)r=v.a(r)
l=A.ME(r)
k=B.y(l,B.J(l).c)
C.a.cc(k,new A.bHM())
j=B.a2(new B.k(t,new A.bHN(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.c("(?<![^ ])(?:the |my |that |at |from )*"+B.f8(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1,!1).p(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.ay(C.c.bn(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.bmi(" ref ",3)
o=B.fJ(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.a.cc(n,new A.bHO())
e=B.d([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.c("\\s+",!0,!1,!1)
return new B.b(e,C.c.X(B.E(m,v," ")))},
pm(d){var w,v,u,t,s,r
for(w=J.cP(d),v=w.ga1(d);v.q();){u=v.gE()
t=u.aX()
t.db=null
u.db=t}for(v=this.b,u=v.length,t=this.c,s=0;s<v.length;v.length===u||(0,B.p)(v),++s){r=v[s]
r.dx=w.j(d,r)?new A.qr(t).gc4():null}},
j2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.a.u(b8,new A.bI_()))return b6
w=new A.qr(b8).gc4()
v=B.c("(?<![^ ])[.,](?![^ ])",!0,!1,!1)
w=B.E(w,v,b7)
v=B.c("\\s+",!0,!1,!1)
u=C.c.F(C.c.F(C.c.X(B.E(w,v,b7)),B.c("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1,!1),""),B.c("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1,!1),"it was")
if(u.length===0)return b6
w=b5.gwh()
v=B.r(w).i("k<1>")
t=B.aE(new B.k(w,new A.bI0(),v))
if(t==null)t=B.aE(w)
s=B.c("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1,!1)
if(s.b.test(u)){b8=b5.b
w=B.r(b8).i("k<1>")
r=B.y(new B.k(b8,new A.bI1(),w),w.i("w.E"))
b8=r.length
if(b8===0)return C.c.ad(u,"undo")&&t!=null?b5.uR(B.d([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.acf(p,w)}return new A.kI(B.el(r,B.r(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.c("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1,!1).p(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.jf().j(0,n)){s=$.azu()
s=!s.b.test(u)&&b5.EC(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.pm(B.d([t],x.R))
w=B.r(b8).i("k<1>")
k=B.y(new B.k(b8,new A.bIc(),w),w.i("w.E"))
b8=B.b0(k,k.length-l,b6,B.r(k).c)
j=new A.bA(D.e1,new B.am(b8,new A.bId(),b8.$ti.i("am<aN.E,j>")).ac(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.d5t(j)
t.Q=!1}else b5.a.a_L(t,j)
return new A.kI(B.aM([t],x.a),C.j)}}i=b5.a_p(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.c("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1,!1)
s=s.b.test(u)}else s=!1
if(s){b5.pm(B.d([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kI(B.aM([t],x.a),C.j)}s=$.dKH()
g=s.p(u)
f=b5.t6(u)
e=B.aE(new B.k(w,new A.bIe(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.a.u(b8,new A.bIf())){m=B.c("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.r(m).i("k<1>")
a0=B.y(new B.k(m,new A.bIg(e),d),d.i("w.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.k(0,m.d)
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
p.y=e.y}if(a4)p.e=e.e}return new A.kI(B.el(a0,B.r(a0).c),C.j)}}a5=B.c("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1,!1).p(u)
a6=B.c("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1,!1).p(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.t6(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.y(new B.k(w,new A.bIh(a7),v),v.i("w.E"))
w=$.azu()
if(w.b.test(u))return b5.uR(a0)
return b5.a9M(a0,C.c.X(C.c.F(C.c.R(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.c("\\d",!0,!1,!1)
a2=!a2.b.test(u)}if(a2){b8=B.y(new B.k(w,new A.bIi(f),v),v.i("w.E"))
return b5.uR(b8)}v=$.azu()
if(v.b.test(u)){a2=B.c("\\d",!0,!1,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.c("\\bstart over\\b",!0,!1,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uR(w)
if(d)return b5.uR(f.a)
return b5.EC(C.c.F(u,v,b7)).length===0?b5.uR(B.d([t],x.R)):b6}v=B.c("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1,!1)
if(v.b.test(u))return b5.uR(w)
if(g!=null&&m)return b5.a9M(w,C.c.X(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
b0=B.aE(new B.k(w,new A.bIj(),B.r(w).i("k<1>")))
v=b5.d
if(v==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.acf(b0,b8)
b8=B.aM([b0],x.a)
b8.A(0,b5.uR(a0).a)
return new A.kI(b8,C.j)}b1=C.c.ad(a9,"ref")||C.c.j(a9," ref")
s=B.c("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1,!1)
s=!s.b.test(a9)
b2=!0
if(s)if(v.length===0){if(!b5.e){v=B.c("^(?:the |)(?:first|second|third|last)",!0,!1,!1)
v=v.b.test(u)}else v=b2
b2=v}b3=new B.k(b8,new A.bI2(),B.r(b8).i("k<1>")).gC(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.c("\\b(?:another|again|also got)\\b",!0,!1,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.c("\\bref\\b",!0,!1,!1)
b8=B.E(a9,b8,b7)
v=B.c("\\s+",!0,!1,!1)
b8=C.c.X(B.E(b8,v,b7))
b4=b5.aHn(a0,b8,!s||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.EC(B.E(a9,"ref",b7)).length===0&&w.length>1
else b8=!1
if(b8){for(b8=w.length,q=0;q<b8;++q)w[q].dy=!1
C.a.gG(a0).dy=!0
return new A.kI(B.K(x.a),C.j)}return b6}return b5.aHm(B.d([t],x.R),u,!1)},
acf(d,e){d.a=e.a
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
uR(d){var w,v,u
this.pm(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kI(B.el(d,B.r(d).c),C.j)},
EC(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.c("^[a-z\xe0-\xff]",!0,!1,!1)
if(s.b.test(t))r.push(A.p5(t,t))}r=A.vk(r)
w=B.r(r).i("k<1>")
r=B.y(new B.k(r,new A.bHI(),w),w.i("w.E"))
return r},
VB(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.c("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.c("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.r(t).i("k<1>")
r=s.i("w.E")
q=B.y(new B.k(t,new A.bHm(),s),r)
p=B.aE(new B.k(t,new A.bHn(),s))
o=B.y(new B.k(t,new A.bHo(),s),r)
if(o.length>1){r=B.c("\\bnot (?:\\w+ )?@.*@",!0,!1,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a2(o)
n=r==null?e1:r.z}m=C.a.gG(e3).z!=null&&!C.a.u(t,new A.bHy())?A.eq3(e4,e0.a.gro()):e1
l=B.aE(new B.k(t,new A.bHz(),s))
k=B.a2(new B.k(t,new A.bHA(),s))
s=m==null
r=s?e4:C.c.F(e4,B.c("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1,!1),e2)
r=B.E(r,w,e2)
j=B.c("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1,!1)
i=B.E(r,j,e2)
h=C.a.gG(e3)
g=B.c("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1,!1).p(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.c("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.a.u(e3,new A.bHB())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dRP.h(0,f)
if(r==null)r=B.b2(f==null?"":f,e1)
if(r==null){r=B.a2(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.pm(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a6(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kI(B.el(e3,B.r(e3).c),C.j)}}r=B.c("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.EC(i).length===0){a1=C.a.gG(e3).aX()
a1.db=null
if(p!=null)a1.p8(p.w,e0.a.d)
return new A.kI(B.K(x.a),B.d([a1],x.R))}a2=e0.EC(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.a.gG(q)
j=q.length
if(j===2){j=B.c("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1,!1)
if(j.b.test(e4))e=C.a.gD(q)
else{j=B.c("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.pm(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fm(q[a6],e0.mD(t)))
t.a=t.a<0?-s:s}return new A.kI(B.el(e3,B.r(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fm(e,e0.mD(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.c("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1,!1)
j=j.b.test(e4)}if(j)return new A.kI(B.K(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.a.gZ(a2).c.length>3)if(e4===C.a.gZ(a2).c)if(q.length===0)if(A.di(a2).length===0)if(e0.a.a.gjd().nO(e4)==null){b1=B.c("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.pm(B.d([h],x.R))
h.c=A.lA(C.a.gZ(a2).b)
h.as=h.y=h.b=null
return new A.kI(B.aM([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.d([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.an)b1.push(b5)}b6=A.di(b1)
b1=e0.a.a
b4=b1.gjd()
b7=B.r(a2).i("am<1,j>")
b8=b4.nO(new B.am(a2,new A.bHC(),b7).ac(0,e2))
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
if(b5.a===D.an){b0=$.d0t()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.px(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.a.u(b6,new A.bHD()))b2=b8
else if(b6.length!==0||b4.I0(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.pm(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.am(a2,new A.bHE(),b7).ac(0,e2)
return new A.kI(B.el(e3,B.r(e3).c),C.j)}else{v=B.c("\\b(?:for|at|from|with) [a-z]",!0,!1,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.c("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1).p(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.Ar(v)
c7=v}}v=B.c("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1,!1)
c9=v.b.test(e4)&&u
v=B.c("\\b(?:an? expense|money out|i spent that)\\b",!0,!1,!1)
d0=v.b.test(e4)&&u
v=B.c("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.pm(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.c("\\btip\\b",!0,!1,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.fd(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.RN(B.ak(2024,1,c7,0,0,0,0),d2.gro())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eA(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.ak(B.C(d3),B.H(d3),B.a9(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.RN(d7,d2.gro())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.Wy(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.c("\\b(?:from|out of) @",!0,!1,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.a_L(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.di(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kI(B.el(e3,B.r(e3).c),C.j)},
a9M(d,e,f,g){return this.VB(d,e,f,g,!1)},
aHn(d,e,f,g){return this.VB(d,e,f,!1,g)},
aHm(d,e,f){return this.VB(d,e,f,!1,!1)},
mD(d){var w,v,u,t=B.d([],x.U),s=d.z
if((s==null?null:s.a)!==C.bv)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.p5(u,u))}return t},
a_p(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.c("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1,!1).p(d)==null){w=B.c("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.r(w).i("k<1>")
u=B.a2(new B.k(w,new A.bHW(),v))
if(u==null||new B.k(w,new A.bHX(),v).gC(0)>1)return j
v=B.d([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.an)v.push(r)}w=this.a
q=w.fm(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.c("\\btips?\\b",!0,!1,!1)
if(t.b.test(d)){e.go=q
return new A.kI(B.aM([e],x.a),C.j)}p=w.a.px(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.pm(B.d([e],m))
e.bv(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aP(l,t,n,e.d,w.Wx(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kI(B.aM([e],x.a),B.d([k],m))}}
A.Hc.prototype={
gjd(){var w=this.ch
return w===$?this.ch=new A.aIR(this.a):w},
b_(d,e,f){return A.Ad(this,d,e,f==null?new B.Z(Date.now(),0,!1):f).j2()},
Gx(d,e){return this.b_(d,e,null)},
CE(d,e){var w,v,u
if(d.length===0)return!1
w=B.d([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aX())
w=this.Gx(w,e).c
return w.gct(w)},
f0(d){var w=A.d2(d).a
if(C.a.u(w,new A.aK5())||new B.k(w,new A.aK6(),B.r(w).i("k<1>")).gC(0)>=9)return!1
return A.di(w).length!==0||this.k7(d).a!=null},
d2(d){return this.k7(d).a},
k7(d){var w=this.px(A.d2(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.b(t,u.length===0?null:u.toLowerCase())},
vG(d,e){var w=this.gjd().nO(d)
w=w==null?null:w.a
return w==null?this.k7(d+" "+e).a:w},
rf(d){var w,v=A.d2(d)
this.Ib(v)
w=v.a
w=B.a2(new B.k(w,new A.aKc(),B.r(w).i("k<1>")))
return w==null?null:w.z.a},
gZh(){var w,v=this,u=v.CW
if(u===$){w=new A.aK_(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga3G(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.r(u).i("k<1>")
v=B.a2(new B.k(u,new A.aK7(),w))
w=v==null?B.a2(new B.k(u,new A.aK8(),w)):v
u=w==null?C.a.gD(u):w}return u},
gbd7(){var w=B.a2(J.uU(this.gZh(),new A.aK1()))
return w==null?null:w.b},
gTS(){var w=B.a2(J.uU(this.gZh(),new A.aKd()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a2(new B.k(w,new A.aKe(),B.r(w).i("k<1>")))}return w},
Ib(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.ao(this.gZh());w.q();){v={}
u=w.gE()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f8(t)
u=B.c("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1,!1)
r=u.b.test(t)||C.a.u(q,new A.aKa(v))?B.c("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1,!1):B.c("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1,!1)
d.bX(r,new A.aKb(v,d))}},
px(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.r(d),h=new B.er(new B.k(d,new A.aK2(),i.i("k<1>")),new A.aK3(),i.i("er<1,j>")).ac(0," "),g=A.H6(A.di(d),d),f=A.vk(d),e=A.e8l(f)
i=this.gjd()
w=i.I0(h)
if(w!=null)return new B.ay(w,g==null?e:A.d2d(g,w),j)
for(v=f.length,u=this.a,t=B.r(u).i("k<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a2(new B.k(u,new A.aK4(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.ay(o,!r||f.length===1?"":A.d2d(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.r)if(B.ew(m," ",0))n=B.ew(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.ew(m,i,0)}else i=!0
l=i?"":g.d
i=B.E(l,"_"," ")
return new B.ay(o,i.length===0?i:i[0].toUpperCase()+C.c.aa(i,1),j)}}if(s)return new B.ay(j,e,j)
k=i.a2A(g)
o=k.a
return new B.ay(o,A.d2d(g,o),k.b)}}
A.ccs.prototype={
dD(d,e){var w,v,u=this,t=$.dkT.h(0,d)
if(t==null){t=B.c(d,!1,!1,!1)
$.dkT.m(0,d,t)}w=t.p(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.dj(u.b,w.b.index,w.gbp()," , ")
v=B.c("\\s+",!1,!1,!1)
u.b=B.E(t,v," ");++u.ch
return!0},
aLB(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dD("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccu(e))
if(e.c==null)e.dD("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.ccv(e))
e.dD("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.ccw(e))
w=B.c("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dD("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccH(e))
e.dD("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.ccS(e))
e.dD("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.cd2(e))
e.dD("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.cdd(e))
e.dD("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.cdm(e))
e.dD("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.cdn(e))
e.dD("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.cdo(e))
w=B.c("\\d.*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dD("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.cdp(e))
e.dD("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.ccx())
if(!e.dD("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.ccy(e)))if(!e.dD("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.ccz(e)))e.dD("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.ccA(e))
e.dD("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccB(e))
e.dD("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.ccC(e))
if(e.f==null)e.dD("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccD(e))
if(e.f!=null)if(!(e.dD("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.ccE(e))||e.dD("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.ccF(e))))return d
w=B.c("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dD("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccG(e))
w=B.c("^[^\\d]*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dD("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.ccI(e))
e.dD("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.ccJ(e))
e.dD("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.ccK(e))
e.dD("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.ccL(e))
e.dD("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.ccM(e))
u=B.c("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1,!1).p(e.b)
if(u!=null){e.dD("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.ccN(e,u))
if(e.ax)e.dD("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.ccO())}e.dD("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccP(e))
e.dD("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.ccQ(e))
w=B.c("^[^\\d]*\\d.*\\bsold\\b",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dD("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccR(e))
for(t=0;t<3;++t)if(!e.dD("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.ccT(e)))break
e.dD("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.ccU())
e.dD("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.ccV())
e.dD("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.ccW())
w=B.c(a0,!1,!1,!1)
v=e.b
if(w.b.test(v))if(e.dD("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.ccX(e)))e.dD(a0,new A.ccY())
e.dD("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccZ(e))
if(!e.dD("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cd_(e)))if(!e.dD("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.cd0(e)))if(!e.dD("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.cd1(e)))e.dD("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.cd3(e))
if(e.d==null){w=B.c("\\b(?:dutch|split|own)\\b",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dD("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.cd4(e))
if(e.d==null)e.dD("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.cd5(e))
e.dD(a1,new A.cd6(e))
e.dD("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.cd7(e))
e.dD("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.cd8(e))
e.dD("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.cd9(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dD(w[s],new A.cda(e)))break
e.dD("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.cdb(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dD("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.cdc(e))
if(e.Q){e.dD("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.cde(e))
if(!e.dD("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.cdf(e)))if(!e.dD("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.cdg(e)))if(!e.dD(a1,new A.cdh(e)))if(!e.dD("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.cdi(e)))e.dD("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.cdj(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dRr()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dD("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.cdk())
w=B.c(a2,!1,!1,!1).ba(0,e.b)
r=B.y(w,B.J(w).i("w.E"))
if(r.length<=1){w=B.c("\\d ?(?:percent|%)",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.c(a2,!1,!1,!1)
w=B.E(w,v," ")
v=$.dRk()
w=B.E(w,v," ")
v=B.c("[^a-z&\\x27\u2019 -]",!1,!1,!1)
w=B.E(w,v," ")
v=B.c("\\s+",!1,!1,!1)
q=C.c.X(B.E(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.di(A.d2(q).a)
if(p.length===0||new B.k(p,new A.cdl(),B.r(p).i("k<1>")).gC(0)>1)return d
if(e.at){w=B.c("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.d([],x.s)
for(v=[C.c.R(e.b,0,C.a.gZ(r).b.index),C.c.aa(e.b,C.a.gZ(r).gbp())],n=v.length,s=0;s<n;++s){m=B.a2(A.di(A.d2(v[s]).a))
m=m==null?d:B.a2(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.cdq(q)
l=!1
if(r.length!==0){v=B.c("[a-z]",!1,!1,!1)
n=C.a.gZ(r).b[0]
n.toString
if(v.b.test(n)){v=C.a.gZ(r).b[0]
v.toString
v=C.h.S(A.bv(C.c.F(v,B.c(a3,!1,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.a.gZ(r).b[0]
v.toString
v=A.bv(C.c.F(v,B.c(a3,!1,!1,!1),""))
k=v}else{v=C.a.gZ(r).b[0]
v.toString
v=w.$1(A.bv(C.c.F(v,B.c(a3,!1,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.c(a2,!1,!1,!1).ba(0,e.a).gC(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.c("^(?:pair )?boots$",!1,!1,!1),"pair of boots"):q
return f+" "+C.h.az(h,2)}}
A.PT.prototype={
b2N(d,e,f,g){var w,v,u,t,s,r=null,q=B.aE(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.drL().p(f)
p=!0
if(w!=null)if(A.deW(q.c)){p=w.b[2]
p.toString
p=A.deW(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.b_(e,v,g)
v=u.a
t=B.aE(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.MF(d,v,p,g)
p=B.bt(u.c,x.a)
p.A(0,s.c)
return new E.L(s.a,s.b,p)},
b8T(d,e,f){var w,v,u,t,s,r,q=this
if(q.dt.length===0){w=$.lq()
v=q.b2
w=w.b.test(v)||e.b.length!==1}else w=!0
if(w)return!1
w=B.c("^\\W*[a-z]",!1,!1,!1)
if(!w.b.test(f))return!1
u=A.d2(q.b2).a
t=A.d2(f).a
w=!0
if(C.a.u(A.di(u),new A.aLd()))if(C.a.u(A.di(t),new A.aLe())){w=B.y(u,x.F)
C.a.A(w,t)
w=C.a.u(A.di(w),new A.aLf(u))}if(w)return!1
s=d.f0(q.b2)?d.d2(q.b2):null
r=C.a.gZ(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eT(){var w=this,v=A.a8Y()
v.L9(w)
v.ew=w.ew
v.iL=w.iL
v.jV=w.jV
v.nB=w.nB
v.jW=w.jW
v.mV=w.mV
return v},
L9(d){var w,v,u,t,s=this
s.bk=d.bk
s.fC=d.fC
s.vV=d.vV
s.i6=d.i6
s.fI=d.fI
s.ei=d.ei
s.l_=d.l_
s.kt=d.kt
w=B.y(d.i7,x.S)
s.i7=w
s.m9=d.m9
s.ku=d.ku
s.mW=d.mW
s.iM=d.iM
s.l0=d.l0
s.nC=d.nC
s.mX=d.mX
s.lG=d.lG
s.lH=d.lH
s.nD=d.nD
s.l1=d.l1
s.l2=d.l2
s.fh=d.fh
s.iv=d.iv
s.kv=d.kv
s.dW=d.dW
s.bw=d.bw
s.e1=d.e1
s.nF=d.nF
s.nG=d.nG
s.ja=d.ja
s.jX=d.jX
s.pE=d.pE
s.pD=d.pD
s.oG=d.oG
s.nE=d.nE
s.ma=d.ma
s.bV=d.bV
w=B.d([],x.R)
for(v=d.f5,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aX())
s.f5=w
w=B.y(d.eh,x.N)
s.eh=w
s.fA=d.fA
s.hE=d.hE
s.iW=d.iW
s.cG=d.cG
s.dc=d.dc
s.qY=d.qY
s.pF=d.pF
s.b2=d.b2
s.dt=d.dt
s.dH=d.dH
s.eq=d.eq
s.hh=d.hh
s.jY=d.jY},
am2(d){var w,v,u,t=this
if(t.mV==null||t.nB.length===0||t.ew.length===0)return!1
w=t.nB+" "+t.ew
if(w.length+d.length>160)return!1
if(A.c2Y(w,d))return!0
v=$.lq()
u=t.nB
v=v.b
if(v.test(u)){u=t.ew
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.d5m(w,d,t.jW.length===0)},
dQ(d,e,f,g){var w,v,u,t,s=this.aWC(d,e,f,g),r=C.c.X(this.vV+" "+f),q=B.d([],x.R)
for(w=s.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(t.e&&t.fr.length===0)q.push(t)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.gap(q)}else q=!1
this.vV=q?r:""
return s},
Io(d,e,f){return this.dQ(d,e,f,null)},
aWC(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=$.ds0().p(a2)
if(d==null)w=e
else{d=d.b[1]
w=d==null?e:d.toLowerCase()}if(w!=null){d=B.K(x.a)
for(v=a1.length,u=0;u<a1.length;a1.length===v||(0,B.p)(a1),++u){t=a1[u]
s=!1
if(t.e)if(t.y==null){s=t.as
s=(s==null?e:s.toLowerCase())===w}if(s)d.B(0,t)}if(d.a!==0){for(v=B.c4(d,d.r,d.$ti.c),s=v.$ti.c;v.q();){r=v.d
if(r==null)r=s.a(r)
r.y=r.as
r.b=r.as=null
r.f=!1}return new E.L(a1,C.j,d)}}q=A.e8a(a2)
d=x.R
v=B.d([],d)
for(s=a1.length,u=0;u<a1.length;a1.length===s||(0,B.p)(a1),++u){t=a1[u]
if(t.e&&t.a!==0)v.push(t)}if(q!=null&&v.length!==0){p=q.a?v:B.d([C.a.gG(v)],d)
for(d=p.length,v=q.b,u=0;u<p.length;p.length===d||(0,B.p)(p),++u){t=p[u]
o=E.xm(v)
s=t.ch=o.a
if(!o.b)t.f=!0
n=Math.abs(t.a)
if(n<1e4)if(!C.em.af(s)){s=C.bn.h(0,s)
s=C.c_.j(0,s==null?"":s)}else s=!0
else s=!1
if(s){s=Math.abs(n*100)
t.a=t.a<0?-s:s}}return new E.L(a1,C.j,B.bt(p,x.a))}if(f.fC.length!==0){v=$.az4()
if(v.b.test(a2))return new E.L(a1,C.j,B.K(x.a))
m=A.egl(f.fC,a2)
f.fC=""
if(m!=null){v=$.lq()
if(!v.b.test(m)){f.fC=m
return new E.L(a1,C.j,B.K(x.a))}a2=m}}if(A.egm(a2,B.aE(a1))){f.fC=a2
return new E.L(a1,C.j,B.K(x.a))}l=A.e8b(a2)
d=B.d([],d)
for(v=a1.length,u=0;u<a1.length;a1.length===v||(0,B.p)(a1),++u)d.push(a1[u].aX())
v=l==null
k=v?e:l.a
if(k==null)k=a2
j=$.dLk().p(k)
s=!1
if(a1.length!==0)if(j!=null){r=j.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){s=r[2]
r=s
r.toString
s=C.c.j(r," ")&&$.FT().af(s.toLowerCase())}}if(s)k="then "+B.e(j.b[2])
if(a1.length!==0){s=$.dLj()
s=s.b.test(k)}else s=!1
if(s)return new E.L(a1,C.j,B.K(x.a))
i=B.aE(a1)
$.d5f=A.dki(i)
$.dkk=i!=null&&i.e&&i.a>0
h=A.egn(k)
if(h!=null&&f.aYe(a0,a1,k,h,a3))k="make it "+h
g=f.ajJ(a0,a1,k,a3)
if(g==null)g=f.ED(a0,a1,k,a3)
if(!v)l.Rn(d,g.a)
A.e89(d,g)
return g},
aYe(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=this,n=B.aE(e),m=!0
if(n!=null)if(n.e)if(!(n.x!=null&&n.w!=null))if(!o.m9){m=$.lq()
w=o.ew
if(!m.b.test(w)){m=o.ew
w=B.c("\\d",!1,!1,!1)
m=!(!w.b.test(m)&&A.dkm(m))}else m=!1}if(m)return!1
v=A.bv(g)*100
u=Math.abs(n.a)
if(v*3<u||v>u*3)return!1
t=C.a.ca(e,0,new A.aKQ(),x.S)
if(e.length>1&&Math.abs(v-t)<t*0.03)return!1
s=o.eT()
m=B.d([],x.R)
for(w=e.length,r=0;r<e.length;e.length===w||(0,B.p)(e),++r)m.push(e[r].aX())
q=s.ajJ(d,m,f,h)
if(q==null)q=s.ED(d,m,f,h)
w=q.b
if(w.length===0){p=q.c
p=p.gC(p)===1}else p=!1
if(p){w=q.c
return w.gZ(0)===C.a.gG(m)&&Math.abs(w.gZ(0).a)===C.h.a6(v)&&w.gZ(0).c!==n.c&&q.a.length===e.length}return w.length===1&&q.c.aP(0,new A.aKR(m))&&q.a.length===e.length+1},
ajJ(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=!0
if(d instanceof A.Hc)if(e.length!==0)if(C.a.gG(e).e)if(!h.m9)if(h.i7.length===0)if(!(C.a.gG(e).c.length===0&&C.a.gG(e).b==null))if(!C.a.gG(e).Q)if(!C.a.u($.db8(),new A.aKT(a0))){w=$.db3()
if(!w.b.test(a0)){w=$.db5()
if(!w.b.test(a0)){w=$.dbb()
if(!w.b.test(a0)){w=$.db9()
if(!w.b.test(a0)){w=$.drQ()
if(!w.b.test(a0)){w=$.d8q()
w=!w.b.test(a0)}else w=!1
if(!w){w=$.lq()
v=h.ew
w=w.b
u=!1
if(!w.test(v)){v=$.drI()
t=h.ew
if(!v.b.test(t)){v=$.drJ()
u=h.ew
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.d5m(h.ew,a0,h.iL.length===0))if(!h.am2(a0)){if(!w.test(a0)){w=$.d_F()
w=!w.b.test(a0)}else w=!1
if(!w){f=$.drS()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.EQ(a0),$.drs(),""),$.drv(),""),$.ds2(),""),$.d_E(),"bill "),$.drz(),""),$.ds1()," "),$.drA(),""),$.drx(),"")
f=f.b.test(w)}}}}}}}}if(f)return g
f=h.eT()
w=x.R
v=B.d([],w)
for(u=e.length,s=0;s<e.length;e.length===u||(0,B.p)(e),++s)v.push(e[s].aX())
r=f.ED(d,v,a0,a1)
q=C.a.aP(e,new A.aKU(r))
p=C.c.X(A.EQ(a0))!==C.c.X(a0)
o=r.a.length-e.length
f=!1
if(q)if(o>0)f=!(p&&o>1)
if(f)return g
n=A.a8Y()
m=n.ED(d,C.j,C.c.F(a0,$.d8o(),""),a1).a
if(m.length!==1)return g
l=C.a.gZ(m)
k=B.el(B.d(l.c.toLowerCase().split(" "),x.s),x.N)
f=$.d8q()
j=f.b.test(a0)
f=!1
if(q)if(o===0){f=$.lq()
f=!f.b.test(a0)||A.di(A.d2(a0).a).length===0}if(f)return g
if(l.a>0){f=$.ds3()
i=f.b.test(a0)}else i=!1
f=l.c
if(f.length===0){if(!i)v=(j||p)&&l.b!=null
else v=!0
v=!v}else v=!1
u=!0
if(!v){v=l.a
if(v!==0)if(!(l.x!=null&&l.w!=null))if(!l.at){u=!1
if(l.b==null)if(v<0){v=$.d8v()
if(v.b.test(f)){f=$.d_E()
f=!f.b.test(a0)}else f=!1
if(!f)if(A.di(A.d2(a0).a).length===0){f=$.d_E()
if(!f.b.test(a0)){f=$.drj()
f=!f.b.test(a0)}else f=u}else f=u
else f=!0}else f=u
else f=u
f=f||C.a.u(e,new A.aKV(k))}else f=u
else f=u
else f=u}else f=u
if(f)return g
h.L9(n)
h.ew=a0
h.jV=null
f=B.y(e,x.a)
f.push(l)
return new E.L(f,B.d([l],w),F.aR)},
ED(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.ew
v=d.jV
u=v!=null
t=!1
if(u)if(A.d5m(w,a4,d.iL.length===0)){if(d.mV!=null){s=d.nB
s=s.length!==0&&A.c2Y(s+" "+w,a4)&&!A.c2Y(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.am2(a4)
else u=!1
if(u){r=d.iL
if(!t){w=d.nB+" "+w
u=d.mV
u.toString
r=d.jW
v=u}d.mV=null
u=x.R
s=B.d([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aX())
d.L9(v)
d.jV=null
o=d.ED(a2,s,w+" "+A.dky(a3,a1.a),a5)
s=B.d([],u)
for(q=o.a,n=q.length,m=B.r(a3).i("k<1>"),p=0;p<q.length;q.length===n||(0,B.p)(q),++p){l=q[p]
k=B.a2(new B.k(a3,new A.aKu(l),m))
s.push(k==null?l:k)}u=B.d([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){l=s[p]
if(!C.a.j(a3,l))u.push(l)}return new E.L(s,u,F.aR)}d.mV=d.jV
d.nB=w
d.jW=d.iL
u=A.a8Y()
u.L9(d)
d.jV=u
d.eq=w
d.ew=a4
u=x.R
s=B.d([],u)
for(q=a3.length,p=0;n=a3.length,p<n;a3.length===q||(0,B.p)(a3),++p)s.push(a3[p].aX())
d.iL=s
if(n!==0){s=$.dQi()
q=a1.a
s=s.b.test(q)}else s=!1
q=!0
if(!s)if(!C.a.u($.db8(),new A.aKv(a1)))s=a3.length!==0&&A.egE(a3,a1.a)
else s=q
else s=q
if(s)return new E.L(a3,C.j,B.K(x.a))
s=$.drV()
if(s.b.test(w)){s=$.drw()
q=a1.a
s=s.b.test(q)}else s=!1
if(s)return new E.L(a3,C.j,B.K(x.a))
a1.a=C.c.v(a1.a,$.d8w(),new A.aKw())
s=!1
if(a3.length!==0){q=$.db6()
n=C.a.gG(a3).c
if(!q.b.test(n)){s=$.drF()
q=a1.a
s=s.b.test(q)}}if(s)a1.a="and "+a1.a
a4=C.c.v(C.c.v(C.c.F(C.c.F(C.c.F(a1.a,$.dQn(),""),$.dQ8(),""),$.dQK(),"two times "),$.dQC(),new A.aKx()),$.dPh(),new A.aKy())
a1.a=a4
s=$.db9().p(a4)
j=s==null?a0:s.b[1]
s=B.aE(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bv(j)*200>i&&A.bv(j)*100<i)a1.a="make it "+j
a4=A.dky(a3,A.EQ(a1.a))
a1.a=a4
h=C.c.F(a4,$.dbi(),"")
if(h.length===0&&a3.length!==0)return new E.L(a3,C.j,B.K(x.a))
s=$.lq()
if(s.b.test(h))a1.a=h
if(a3.length===0){s=$.dLo().p(a1.a)
s=s==null?a0:s.b[1]
d.hh=s==null?d.hh:s}else{s=$.dM2()
q=a1.a
if(s.b.test(q))d.hh=""}s=a1.a
g=$.dNi().p(s)
l=B.aE(a3)
s=!1
if(g!=null)if(l!=null)if(l.e){s=g.b
q=s[1]
q.toString
q=A.dkv(q)
s=s[2]
s.toString
s=C.h.a6((q-A.bv(s))*100)===Math.abs(l.a)}if(s)return new E.L(a3,C.j,B.K(x.a))
f=d.jY
o=A.egQ(d,a2,a3,a1.a,a5)
if(o==null){u=B.d([],u)
for(s=a3.length,p=0;p<a3.length;a3.length===s||(0,B.p)(a3),++p)u.push(a3[p].aX())
o=d.NH(a2,a3,d.bS,a5)
A.egR(d,a2,u,o,d.bS)}if(d.jY===f)d.jY=0
u=d.hh
if(u.length!==0&&o.b.length!==0){u=B.a2(a2.b_(C.j,"lunch 1 on "+u,a5).b)
e=u==null?a0:u.d
for(u=o.b,s=u.length,q=e!=null,p=0;p<s;++p){l=u[p]
if(q&&l.z==null)l.d=e}}return o},
NH(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=b9.length,b7=b5.l_
b5.l_=null
if(b7!=null&&b7.a>=b6)b7=null
w=b5.kt
if(w!=null)w=w>=b6||C.a.u(b5.i7,new A.aKX(b6,b9))
else w=!1
if(w){b5.kt=null
b5.i7=B.d([],x.t)
b5.m9=!1}v=new A.aL9(b5,b9)
if(b6>1){w=$.drM()
w=w.b.test(c0)}else w=!1
if(w){u=b8.b_(b9,"put them together",c1)
b5.b2=""
return u}t=$.drt().p(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b9[b7.a]
r=b7.b
s.bv(r-C.h.a6(r/w))
b5.l_=b7
return v.$1(B.aM([s],x.a))}q=$.drk().p(c0)
r=!1
if(q!=null){p=$.d_G()
o=b5.bV
if(!p.b.test(o)){p=q.b[2]
if(!C.c.ad(p.toLowerCase(),"and")){r=p
r.toString
r=!C.a.u(A.di(A.d2(r).a),new A.aKY())&&C.a.u(b9,new A.aKZ())}}}if(r){w=q.b
n=b5.NH(b8,b9,B.e(w[1])+" of that was "+B.e(w[2]),c1)
if(b5.kt!=null){m=b5.NH(b8,n.a,"the rest was "+B.e(w[3]),c1)
w=B.bt(n.c,x.a)
w.A(0,m.c)
return new E.L(m.a,n.b,w)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b9[l]
w=$.d_H()
if(w.b.test(c0)){s.bv(k)
s.go=0
return v.$1(B.aM([s],x.a))}i=$.d8u().p(c0)
h=B.c("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1,!1).p(j)
if(i!=null&&h!=null){g=new A.aLa()
w=h.b
r=w[0]
r.toString
n=g.$1(r)
r=i.b
p=r[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bv(k)
s.go=0
p=h.gbp()
r=r[1]
r.toString
e=C.c.dj(j,w.index,p,r)
for(w=b9.length,d=0;d<w;++d){a0=b9[d]
a0.dy=a0===s}u=b8.b_(b9,e,c1)
for(w=b9.length,d=0;d<w;++d)b9[d].dy=!1
if(u.b.length===0){w=u.c
w=w.gC(w)===1}else w=!1
if(w){b5.l_=new B.ay(l,k,e)
return v.$1(B.aM([s],x.a))}}}}f=b5.kt
w=f!=null
if(w){s=b9[f]
if(b5.i7.length!==0){r=$.d_H()
r=r.b.test(c0)}else r=!1
if(r){t=b9[C.a.nV(b5.i7)]
s.bv(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aX()
t.e=!1
return v.$1(B.aM([s,t],x.a))}a1=$.drT().p(c0)
if(a1!=null){w=a1.b
r=w[1]
r.toString
a2=b8.k7(r)
a3=a2.a
a4=a2.b
r=a3!=null
if(r&&a3===s.b)return v.$1(B.K(x.a))
s.db=null
s.db=s.aX()
s.as=s.y=null
if(a4==null){w=w[1]
w.toString}else w=a4
s.c=A.lA(w)
if(r)s.fF(a3)
else s.b=null
return v.$1(B.aM([s],x.a))}a5=$.drG().p(c0)
if(a5!=null){r=b5.i7
a0=B.a2(new B.am(r,new A.aL1(b9),B.r(r).i("am<1,aP>")).ne(0,new A.aL2(a5)))
if(a0!=null){a0.db=null
a0.db=a0.aX()
a0.e=!1
return v.$1(B.aM([a0],x.a))}}r=$.d8s()
if(r.b.test(c0)&&b5.i7.length!==0){r=A.d2(c0).a
p=B.r(r).i("k<1>")
a6=B.y(new B.k(r,new A.aL3(),p),p.i("w.E"))
if(a6.length!==1)a7=0
else{r=b5.i7
if(C.a.gZ(a6).f)p=C.a.gZ(a6).d
else{p=C.a.gZ(a6).e
p=(p==null?0:p)*100}a7=C.a.ca(r,p,new A.aL4(b9),x.S)}if(a7>0){s.db=null
s.db=s.aX()
s.bv(a7)
return v.$1(B.aM([s],x.a))}}r=$.d_G()
if(r.b.test(c0)){r=$.lq()
r=r.b.test(c0)}else r=!1
if(r)for(r=b9.length,d=0;d<r;++d){a0=b9[d]
a0.dy=a0===s}}a8=C.a.ij(b9,new A.aL5())
if(a8>=0){r=$.drW()
r=r.b.test(c0)}else r=!1
if(r){b5.kt=a8
b5.i7=B.d([],x.t)
b5.m9=!0
return v.$1(B.K(x.a))}r=x.t
p=B.d([],r)
for(o=b9.length,d=0;d<b9.length;b9.length===o||(0,B.p)(b9),++d)p.push(Math.abs(b9[d].a))
u=b5.aRY(b8,b9,c0,c1)
a9=new A.aKW(u)
o=B.d([],r)
b0=u.a
l=0
for(;;){if(!(l<b6&&l<b0.length))break
if(!J.q(a9.$1(l),p[l]))o.push(l);++l}b1=B.d([],r)
for(b2=u.b,l=0;l<b0.length;++l)if(C.a.j(b2,b0[l]))b1.push(l)
b3=C.a.u(A.d2(c0).a,new A.aL6())
if(b5.m9&&w){b4=!1
if(b1.length===1)if(C.a.gZ(b1)>=b6)if(o.length===0){b4=b0[C.a.gZ(b1)]
b4=!(b4.x!=null&&b4.w!=null)&&a9.$1(C.a.gZ(b1))<a9.$1(f)&&!C.a.u(A.di(A.d2(c0).a),new A.aL7())}if(b4){b0[f].bv(a9.$1(f)-a9.$1(C.a.gZ(b1)))
C.a.B(b5.i7,C.a.gZ(b1))
w=B.bt(u.c,x.a)
w.B(0,b0[f])
return new E.L(b0,b2,w)}if(b3&&b1.length!==0)b5.m9=!1}if(w&&b1.length===0&&o.length===1){l=C.a.gZ(o)
if(C.a.j(b5.i7,l)&&b0[l].e){a7=a9.$1(f)+p[l]-a9.$1(l)
if(a7>0)b0[f].bv(a7)
w=B.bt(u.c,x.a)
w.B(0,b0[f])
return new E.L(b0,b2,w)}if(l===f){w=$.d8s()
w=w.b.test(c0)}else w=!1
if(w){a7=C.a.ca(b5.i7,a9.$1(l),new A.aL8(a9),x.S)
if(a7>0)b0[l].bv(a7)
return u}}w=$.d_G()
if(w.b.test(c0)&&b1.length!==0)if(o.length===1&&p[C.a.gZ(o)]-a9.$1(C.a.gZ(o))===C.a.ca(b1,0,new A.aL_(a9),x.S)){if(b5.kt!==C.a.gZ(o))b5.i7=B.d([],r)
b5.kt=C.a.gZ(o)
w=B.y(b5.i7,x.S)
C.a.A(w,b1)
b5.i7=w}else if(o.length===0&&b1.length>1){b5.kt=C.a.gD(b1)
w=x.S
r=b5.i7=B.b0(b1,1,null,w).dJ(0)
a7=B.b0(r,1,null,B.r(r).c).ca(0,a9.$1(C.a.gD(b1)),new A.aL0(a9),w)
w=$.drK()
if(w.b.test(c0)&&a7>0)b0[C.a.gD(b1)].bv(a7)}w=!b3
if(w){r=B.c("\\bhalf\\b",!1,!1,!1)
r=r.b.test(c0)}else r=!0
b2=!1
if(r)if(b1.length===0)if(o.length===1)if(b0[C.a.gZ(o)].e){r=$.drl()
w=r.b.test(c0)||w}else w=b2
else w=b2
else w=b2
else w=b2
if(w)b5.l_=new B.ay(C.a.gZ(o),p[C.a.gZ(o)],c0)
return u},
aRY(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d8p()
if(!a0.b.test(a3)){a0=!1
if(a2.length!==0){w=$.lq()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.drn()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new E.L(a2,C.j,B.K(x.a))
a0=x.R
w=B.d([],a0)
for(v=a2.length,u=0;t=a2.length,u<t;a2.length===v||(0,B.p)(a2),++u)w.push(a2[u].aX())
if(d.bV.length!==0&&t!==0&&d.dH.length!==t&&d.f5.length===t&&B.bk(a2,0,x.a).aP(0,new A.aKh(d))){d.b2=d.bV
d.dH=d.dt=w}s=$.drO().p(a3)
v=!1
if(s!=null)if(C.c.X(d.bV).toLowerCase()===s.b[2].toLowerCase()){v=d.f5.length
t=a2.length
v=v===t&&t>1}if(v){for(a0=B.bk(a2,0,x.a),w=J.ao(a0.a),a0=a0.b,v=new B.bR(w,a0);v.q();){t=v.c
t=t>=0?new B.b(a0+t,w.gE()):B.a4(B.aZ())
t.b.d=d.f5[t.a].d}d.b2=d.bV=""
a0=s.b
return d.MF(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}v=$.drR()
if(v.b.test(a3)){v=B.c("\\d\\W*$",!0,!1,!1)
t=d.bV
v=v.b.test(t)}else v=!1
if(v){r=d.bV+" "+a3
w=B.d([],a0)
for(v=d.f5,t=v.length,u=0;u<v.length;v.length===t||(0,B.p)(v),++u)w.push(v[u].aX())
q=a1.b_(w,r,a4)
w=B.d([],a0)
for(v=q.a,t=v.length,p=B.r(a2).i("k<1>"),u=0;u<v.length;v.length===t||(0,B.p)(v),++u){o=v[u]
n=B.a2(new B.k(a2,new A.aKi(o),p))
w.push(n==null?o:n)}d.bV=r
d.b2=""
a0=B.d([],a0)
for(v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){o=w[u]
if(!C.a.j(a2,o))a0.push(o)}return new E.L(w,a0,B.K(x.a))}d.bV=a3
d.f5=w
m=d.b2.length!==0&&d.dH.length===a2.length&&B.bk(a2,0,x.a).aP(0,new A.aKj(d))
l=!0
if(!d.dc)if(!d.qY){if(d.pF==null){v=$.lq()
if(!(v.b.test(a3)&&C.a.u(a2,new A.aKk())))if(d.i6==null)if(d.eh.length===0)if(d.fA.length===0)if(!d.hE)if(!d.ei)if(!d.fI){v=$.a3W()
t=d.bk
v=v.b.test(t)||C.c.ad(d.bk,"add ")||C.a.u(a2,new A.aKl())}else v=l
else v=l
else v=l
else v=l
else v=l
else v=l
else v=l}else v=l
l=v}q=d.MF(a1,a2,a3,a4)
v=!1
if(m)if(!l)if(!d.b8T(a1,q,a3))if(!(d.i7.length!==0&&C.a.u(q.b,new A.aKm())))if(d.eh.length===0)if(d.fA.length===0)if(!d.hE)if(!C.a.u(a2,new A.aKn())){if(a2.length!==0){t=$.a3W()
t=t.b.test(a3)}else t=!1
if(!t){t=d.b2
if(t.length+a3.length<300){p=B.c("\\d\\W*$",!0,!1,!1)
if(p.b.test(t)){t=B.c("^\\W*\\d",!0,!1,!1)
t=t.b.test(a3)}else t=!1
if(!t){v=B.c("^\\W*(?:(?:no|nope|sorry|wait|actually|oops|scratch|delete|remove|undo)\\b|the (?:first|last) (?:two|three|2|3|one)\\b)",!1,!1,!1)
v=!v.b.test(a3)}}}}if(v){v=B.d([],a0)
for(t=d.dt,p=t.length,u=0;u<t.length;t.length===p||(0,B.p)(t),++u)v.push(t[u].aX())
k=a1.b_(v,d.b2+" "+a3,a4)
j=A.e8r(d.b2,w)
i=A.deV(w,q,a3,d.b2,j)
h=A.deV(d.dt,k,d.b2+" "+a3,"",!1)
v=q.b
if(v.length===0){t=q.c
g=t.gct(t)&&C.a.u(A.d2(a3).a,new A.aKo())}else g=!1
if(!j){f=!1
if(!g){t=$.drC()
t=t.b.test(a3)}else t=!1
if(!t){t=$.lq()
if(!t.b.test(a3))if(v.length===0){v=q.c
if(!v.gap(v)){v=C.a.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.az3()
v=!v.b.test(a3)&&!C.a.u(w,new A.aKp(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bk=""
d.b2=d.b2+" "+a3
v=B.d([],a0)
for(t=k.a,p=t.length,u=0;u<t.length;t.length===p||(0,B.p)(t),++u)v.push(t[u].aX())
d.dH=v
v=B.d([],a0)
for(p=t.length,n=x.i,u=0;u<t.length;t.length===p||(0,B.p)(t),++u){o=t[u]
e=B.a2(new B.k(w,new A.aKq(o),n))
v.push(e==null?o:e)}a0=B.d([],a0)
for(t=v.length,u=0;u<v.length;v.length===t||(0,B.p)(v),++u){o=v[u]
if(!C.a.j(w,o))a0.push(o)}return new E.L(v,a0,B.K(x.a))}}if(m){v=q.c
v=v.gct(v)&&q.b.length===0}else v=!0
if(v){d.b2=w.length===0?a3:""
d.dt=w}else if(d.b2.length===0||q.b.length!==0){d.b2=a3
d.dt=w}else{w=q.c
v=!1
if(w.gap(w))if(A.cHU(a3)||a3.split(" ").length<4){w=$.az4()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.b2=d.b2+" "+a3}a0=B.d([],a0)
for(w=q.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)a0.push(w[u].aX())
d.dH=a0
return q},
MF(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b2N(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.cG
v=$.drU()
if(v.b.test(d4))v=2
else{v=$.drr()
v=v.b.test(d4)?1:0}c9.cG=v
if(c9.eh.length!==0){u=A.d2(d4).a
v=x.s
t=B.d([],v)
for(s=$.drY().ba(0,d4),s=new B.dB(s.a,s.b,s.c),r=x.d;s.q();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.k(u,new A.aKA(),B.r(u).i("k<1>")).gC(0)
o=t.length===c9.eh.length
if((s===1||o)&&C.a.aP(u,new A.aKB())){n=o?t:B.d([d4],v)
m=B.d([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.b_(l,C.a.e3(c9.eh,0)+" "+j,d5)
l=i.a
C.a.A(m,i.b)}c9.cG=0
return new E.L(l,m,B.K(x.a))}if(!A.e8o(u))c9.eh=B.d([],v)}h=A.d2e(d2,d4)
if(h.length>1){c9.eh=h
return new E.L(d3,C.j,B.K(x.a))}v=c9.fA
if(v.length!==0){o=v+" "+d4
v=B.c("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1,!1)
if(v.b.test(o)){c9.fA=o
return new E.L(d3,C.j,B.K(x.a))}c9.fA=""
return d2.b_(d3,o,d5)}if(C.a.u(d3,new A.aKC())){v=B.c("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1,!1)
v=v.b.test(d4)}else v=!1
if(v){c9.fA=d4
return new E.L(d3,C.j,B.K(x.a))}v=B.r(d3).i("k<1>")
g=B.aE(new B.k(d3,new A.aKI(),v))
if(g!=null&&g.Q){q=B.c("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1,!1).p(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.a.aP(A.di(A.d2(t).a),new A.aKJ())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.b_(d3,t,d5)
v=v[2]
v.toString
e=d2.b_(f.a,v,d5)
v=B.bt(f.c,x.a)
v.A(0,e.c)
return new E.L(e.a,e.b,v)}}if(c9.hE){c9.hE=!1
return d2.b_(d3,"make that two, "+d4,d5)}if(C.a.u(d3,new A.aKK())){t=$.drD()
t=t.b.test(d4)}else t=!1
if(t){c9.hE=!0
return new E.L(d3,C.j,B.K(x.a))}d=B.aE(new B.k(d3,new A.aKL(),v))
a0=c9.iW
if(a0!=null&&d!=null){t=$.drE()
if(t.b.test(d4))return new E.L(d3,C.j,B.K(x.a))
c9.iW=null
t=$.drp()
if(t.b.test(d4)){v=a0.a
i=d2.b_(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dry().p(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.iW=new B.b(t,d.c)}a2=B.aE(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!C.a.u(d3,new A.aKM()))if(C.e.S(a2.a,100)===0){t=B.c("^\\W*\\d\\d\\W*$",!0,!1,!1)
t=t.b.test(d4)}if(t){t=B.c("\\d+",!0,!1,!1).p(d4).b[0]
t.toString
a3=B.ar(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bv(f+a3)
return new E.L(d3,C.j,B.aM([a2],x.a))}}a4=c9.i6
a5=c9.fI
a6=c9.ei
c9.i6=null
c9.ei=c9.fI=!1
if(d3.length!==0){t=$.drN()
t=t.b.test(d4)}else t=!1
if(t){v=B.d([],x.u)
for(t=d3.length,k=0;k<d3.length;d3.length===t||(0,B.p)(d3),++k)v.push(d3[k].e)
i=d2.b_(d3,d4,d5)
c9.i6=v
return i}t=!1
if(a4!=null)if(a4.length===d3.length){s=$.lq()
if(!s.b.test(d4)){t=$.dru()
t=!t.b.test(d4)}}if(t){a7=new A.aKz(a4)
t=B.d([],x.R)
for(s=d3.length,k=0;k<d3.length;d3.length===s||(0,B.p)(d3),++k)t.push(d3[k].aX())
s="delete "+d4
i=d2.b_(a7.$1(t),s,d5)
t=i.c
if(t.gct(t)&&i.b.length===0)return d2.b_(a7.$1(d3),s,d5)}if(a6){t=$.d8t()
t=t.b.test(d4)}else t=!1
if(t)return new E.L(d3,C.j,B.K(x.a))
if(d3.length!==0){t=$.drX()
t=t.b.test(d4)}else t=!1
c9.ei=t
if(a5||C.a.u(d3,new A.aKN())){t=$.qa()
t=t.b.test(d4)}else t=!1
if(t)return d2.b_(d3,"no, "+d4,d5)
a8=c9.qY
c9.qY=!1
a9=c9.pF
c9.pF=null
if(C.a.u(d3,new A.aKO())){t=$.drH()
if(t.b.test(d4)){c9.qY=!0
return new E.L(d3,C.j,B.K(x.a))}if(a8){t=$.drm()
t=t.b.test(d4)}else t=!1
if(t)return new E.L(d3,C.j,B.K(x.a))
b0=$.drP().p(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.pF=new B.b(t,v)
return new E.L(d3,C.j,B.K(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aE(new B.k(d3,new A.aKP(a9),v))
v=!1
if(f!==e)if(b3!=null){v=$.lq()
v=!v.b.test(d4)}if(v){if(A.PU(b3,b1))return new E.L(d3,C.j,B.K(x.a))
b4=d2.k7(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aX()
b3.c=A.lA(b6==null?b1:b6)
if(b5!=null)b3.fF(b5)
return new E.L(d3,C.j,B.aM([b3],x.a))}}}if(d3.length!==0){v=$.a3W()
v=v.b.test(d4)}else v=!1
if(v){c9.bk=d4
return new E.L(d3,C.j,B.K(x.a))}b7=c9.bk
c9.bk=""
v=b7.length!==0
if(v){t=$.az4()
t=t.b.test(d4)}else t=!1
if(t){c9.bk=b7
return new E.L(d3,C.j,B.K(x.a))}t=$.a3W()
if(t.b.test(b7)){t=$.qa()
t=t.b.test(d4)&&C.a.gG(d3).c.length!==0}else t=!1
if(t){i=d2.b_(C.j,C.a.gG(d3).c+" "+d4+" "+C.c.F(b7,B.c("and|then",!0,!1,!1),""),d5)
v=x.a
t=B.y(d3,v)
s=i.b
C.a.A(t,s)
return new E.L(t,s,B.K(v))}b8=c9.dc
t=B.c("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1,!1)
c9.dc=t.b.test(d4)&&d3.length!==0
b9=A.d2(d4)
if(b8){t=$.qa()
t=t.b.test(d4)}else t=!1
if(t)return d2.b_(d3,"no, "+d4,d5)
if(b8&&!C.a.u(b9.a,new A.aKD())&&d2.f0(d4)){c9.fI=!0
return d2.b_(d3,"no, "+d4,d5)}c0=$.drq().p(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.b_(d3,t,d5)
v=v[2]
v.toString
c9.bk=v
return i}t=$.d8r()
if(t.b.test(b7)){t=B.c("^\\W*[$\xa3\u20ac]?\\d",!0,!1,!1)
t=t.b.test(d4)}else t=!1
if(t){i=d2.b_(d3,b7+" "+d4,d5)
c1=B.aE(d3)
for(v=i.b,t=v.length,s=c1!=null,k=0;k<v.length;v.length===t||(0,B.p)(v),++k){b3=v[k]
r=!1
if(s){p=c1.d
c2=b3.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.dE(c2)===B.dE(new B.Z(r,0,!1))}}if(r){r=Date.now()
b3.d=new B.Z(r,0,!1)}}return i}if(v)if(!C.a.u(d3,new A.aKE())){v=$.qa()
t=!0
if(!v.b.test(d4)){v=$.drZ()
if(!v.b.test(d4))v=C.a.u(b9.a,new A.aKF())&&C.a.aP(b9.a,new A.aKG())
else v=t}else v=t}else v=!1
else v=!1
if(v)return d2.b_(d3,b7+" "+d4,d5)
if(d3.length!==0){q=$.drB().p(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.b_(d3,"no, "+C.c.X(v),d5)}}c5=B.aE(d3)
v=c5!=null
t=!1
if(v)if(c5.e){s=c5.db
if(s!=null)if(s.a!==c5.a){s=$.qa()
if(s.b.test(d4)){t=E.pc(d2.b_(C.j,d4,d5).b)
t=t==null?d0:Math.abs(t.a)
t=t===Math.abs(c5.a)}}}if(t)return new E.L(d3,C.j,B.K(x.a))
t=!1
if(v)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){v=$.qa()
if(v.b.test(d4)){v=B.c("^\\W*(?:and|for)\\b",!1,!1,!1)
v=!v.b.test(d4)}else v=t}else v=t
else v=t
else v=t
else v=t
if(v){c6=E.pc(d2.b_(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.b_(d3,"no, "+d4,d5)}c7=$.ds4().p(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.MF(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.b_(f.a,v,d5)
v=B.bt(f.c,x.a)
v.A(0,e.c)
return new E.L(e.a,f.b,v)}c8=A.e8q(d2,d4,d5)
i=d2.b_(d3,d4,d5)
if(c8!=null){c9.bk=". "+c8
return i}if(b8){v=i.c
v=v.gct(v)&&!C.a.u(b9.a,new A.aKH())}else v=!1
if(v)c9.fI=!0
v=!1
if(d3.length!==0)if(i.b.length===0){t=i.c
if(t.gap(t)){v=B.c("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1,!1)
v=v.b.test(d4)}}if(v)c9.bk="add a tip of"
else{if(i.b.length===0){v=i.c
v=v.gap(v)&&d2.f0(d4)}else v=!1
if(v)c9.bk=d3.length===0?d4:". "+d4}return i}}
A.ty.prototype={
a2(){return"K."+this.b}}
A.bA.prototype={
glU(){var w,v=this,u=v.a
A:{if(D.an===u||D.c2===u||D.fA===u){w=v.c
break A}if(D.a4===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.e0===u){w="^"
break A}if(D.j7===u){w="%"
break A}if(D.yS===u){w="@"
break A}if(D.e1===u){w="*"
break A}w=null}return w}}
A.qr.prototype={
gc4(){var w=this.a
return new B.am(w,new A.aHN(),B.r(w).i("am<1,j>")).ac(0," ")},
bX(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.d([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glU()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a2(d.ti(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.a.du(s,new A.aHL(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.a.b6(r,j,i))
if(h==null)continue
r=B.y(C.a.b6(g.a,0,j),w)
C.a.A(r,h)
C.a.A(r,C.a.dK(g.a,i))
g.a=r
t=j<s.length?s[j]+J.xx(h,0,new A.aHM(),u):l}}}
A.p6.prototype={}
var z=a.updateTypes(["u(bA)","A<bA>(cK,A<bA>)","A<bA>?(cK,A<bA>)","u(qt)","j(bA)","u(EF)","j(e0)","A<bA>(m,A<bA>)","u(A<bA>)","A<bA>?(m,m,A<bA>[m?])","A<bA>(ea,m,A<bA>{start:Z?})","A<bA>?(j,A<bA>[m])","m(bA,bA)","A<bA>?(bA,Z)","p6?()","bA?(cK,A<bA>,j?{own!u})","t(A<bA>,A<bA>)","t(A<bA>)","t(A<bA>,m,m)","fd(bA)","A<bA>?(u(aP))","bA(bA,m)","m(bA)","j?(j)","ev(ev,qt)","t(bA)","m(m,bA)","bA(m)","bO<j,p6>()","p6()","j(j)","u(j)"])
A.cHr.prototype={
$1(d){var w=this.a
return C.e.a7(B.ek(B.C(w),B.H(w),B.a9(w),0,0,0,0,0).dn(B.ek(B.C(d),B.H(d),B.a9(d),0,0,0,0,0)).a,864e8)},
$S:91}
A.cHS.prototype={
$2(d,e){return B.d([new A.bA(D.e0,new B.am(e,new A.cHT(),B.r(e).i("am<1,j>")).ac(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cHT.prototype={
$1(d){return d.b},
$S:z+4}
A.cHs.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cHt.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cHu.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cHF.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.b2(t,null)
w=t==null?D.XO.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.ad(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.rv(B.C(u),B.H(u)-w,B.a9(u))),e)}u=u
u.toString
u=C.c.ad(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cHI.prototype={
$2(d,e){var w,v,u=d.b,t=D.kT.h(0,u[2])
t.toString
w=C.e.S(B.dE(this.a)-t,7)
u=u[1]
u.toString
v=B.ar(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cHJ.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.Ar(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.rv(B.C(v),B.H(v)-1,w)),e)}return v},
$S:z+2}
A.cHK.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kT.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dE(this.b)-w+7,e)},
$S:z+1}
A.cHL.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cHM.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cHN.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cHO.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kT.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dE(this.b)-w-7,e)},
$S:z+1}
A.cHv.prototype={
$2(d,e){var w,v=D.kT.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dE(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cHw.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cHx.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cHy.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cHR.prototype={
$1(d){var w=this.a,v=C.a.bn(w.a,C.a.gD(d))
return v<1||!D.f1u.j(0,w.a[v-1].c)},
$S:z+8}
A.cHz.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.rv(B.C(w),B.H(w)-1,B.a9(w))),e)}else w=null
return w},
$S:z+2}
A.cHA.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.hl.h(0,q[2])
p.toString
w=r.a
v=p>B.H(w)?1:0
u=B.C(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.ak(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.ak(u,p+1,0,0,0,0,0)
break A}q=B.ak(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cHB.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.b2(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.ad(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cHC.prototype={
$2(d,e){var w,v=D.kT.h(0,d.b[1])
v.toString
w=C.e.S(B.dE(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cHP.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cHQ(w)
u=g==null
t=A.rv(u?B.C(r.b):g,e,d)
if(u){u=r.b
s=A.rv(B.C(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.rv(B.C(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cHQ.prototype={
$1(d){return J.a4t(this.a.$1(d))},
$S:91}
A.cHD.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.Ar(u)
if(w==null)v=null
else{u=D.hl.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b2(v==null?"":v,null))}return v},
$S:z+2}
A.cHE.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.Ar(u)
if(w==null)v=null
else{u=D.hl.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b2(v==null?"":v,null))}return v},
$S:z+2}
A.cHG.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.ar(v,null)
w=D.hl.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cHH.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.Ar(u)
if(w==null)return null
u=this.a
v=A.rv(B.C(u),B.H(u),w)
if(v.dN(u))v=A.rv(B.C(u),B.H(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cC_.prototype={
$4$start(d,e,f,g){var w=new B.am(f,new A.cC4(),B.r(f).i("am<1,j>")).ac(0," "),v=g==null,u=v?this.a:g
return B.d([new A.bA(D.j7,w,"",0,null,!1,!1,0,new B.fd(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cC4.prototype={
$1(d){return d.b},
$S:z+4}
A.cC9.prototype={
$1(d){var w=this.a,v=D.kT.h(0,C.c.F(d,B.c("s$",!0,!1,!1),""))
v.toString
return w.fl(B.cr(C.e.S(v-B.dE(w),7),0,0,0,0,0).a)},
$S:164}
A.cCf.prototype={
$2(d,e){var w=this.a,v=A.rv(B.C(w),d,e)
return v.dA(w)?A.rv(B.C(w)+1,d,e):v},
$S:498}
A.cAl.prototype={
$2(d,e){return B.d([new A.bA(D.j7,new B.am(e,new A.cA8(),B.r(e).i("am<1,j>")).ac(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cA8.prototype={
$1(d){return d.b},
$S:z+4}
A.cBR.prototype={
$3(d,e,f){var w=A.Ar(d)
return w==null?null:this.a.$4$start(C.aA,f,e,A.d73(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cAm.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cAn.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cAy.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cAJ.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cAU.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ar(w,null))},
$S:z+2}
A.cB4.prototype={
$2(d,e){var w=d.b,v=D.hl.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.Ar(w)
if(w==null)w=1}return this.a.$4$start(C.bv,1,e,this.b.$2(v,w))},
$S:z+1}
A.cBf.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hl.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.Ar(v)
if(v==null)v=1
return this.a.$4$start(C.bv,1,e,this.b.$2(u,v))},
$S:z+1}
A.cBq.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.b2(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aQ,w,e,this.b.$1(u))},
$S:z+1}
A.cBB.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aQ,1,e,this.b.$1(w))},
$S:z+1}
A.cC8.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.ea
break
case"w":w=C.aQ
break
case"m":w=C.aA
break
default:w=C.bv
break}return w},
$S:1335}
A.cBL.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.b2(w,null)
if(w==null){v=D.XO.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cAo.prototype={
$2(d,e){this.a.bX(B.c("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1,!1),new A.cA7(this.c,e))},
$S:165}
A.cA7.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cAp.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.Ar(t)
v=C.a.gD(e).x
if(w==null||v==null||v.e)return u
return B.d([new A.bA(D.j7,C.a.gD(e).b,"",0,u,!1,!1,0,new B.fd(v.a,v.b,A.d73(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cAq.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.d([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.d([C.a.gD(e)],t)
C.a.cc(s,new A.cA6())
return B.d([C.a.gD(s)],t)},
$S:z+1}
A.cA6.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cBM.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.d([new A.bA(D.j7,d.b,"",0,null,!1,!1,0,new B.fd(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.cAr.prototype={
$2(d,e){var w,v=d.b,u=D.hl.h(0,v[1])
u.toString
v=v[2]
w=B.b2(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.H(v)?B.C(v)+1:B.C(v)}return this.b.$2(C.a.gD(e),B.ak(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cAs.prototype={
$2(d,e){var w=C.a.gD(e),v=d.b[1]
v.toString
return this.a.$2(w,B.ak(B.ar(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cAt.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ar(t,null)
t=C.a.gD(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.a.gD(e)
switch(u[2]){case"weeks":u=v.fl(B.cr(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.ak(B.C(v)+w,B.H(v),B.a9(v)-1,0,0,0,0)
break
default:u=B.ak(B.C(v),B.H(v)+w,B.a9(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cHV.prototype={
$1(d){return d.a!==D.an},
$S:z+0}
A.cHW.prototype={
$1(d){return d.c},
$S:z+4}
A.cHX.prototype={
$1(d){return d.b},
$S:z+4}
A.cvc.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dXH(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dnd(q,u))return r.b}return null},
$S:z+14}
A.aIS.prototype={
$1(d){return!d.r},
$S:6}
A.aJ3.prototype={
$1(d){return A.y2(d)===this.a},
$S:3}
A.aJ4.prototype={
$1(d){return A.y2(d)===this.a},
$S:3}
A.aJ5.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.y2(d)+" ")},
$S:3}
A.aIV.prototype={
$1(d){return this.a.gEB().h(0,d.a)===A.y2(this.b.c)},
$S:6}
A.aIW.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aIX.prototype={
$1(d){var w=A.d28(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aIY.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aIZ.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aJ_.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJ1.prototype={
$1(d){return J.q(B.a2(d.e.a),"eat")},
$S:z+3}
A.aJ2.prototype={
$1(d){return J.q(B.a2(d.e.a),"food")},
$S:z+3}
A.aJ0.prototype={
$1(d){return d.a===D.an&&$.e46().j(0,d.c)},
$S:z+0}
A.aIT.prototype={
$1(d){return J.q(B.a2(d.e.a),"gifts")},
$S:z+3}
A.aIU.prototype={
$1(d){var w=d.c
return!D.f1f.j(0,w)&&!D.f_Z.j(0,w)},
$S:z+3}
A.cHZ.prototype={
$1(d){var w,v=B.d([],x.t)
for(w=1;w<=d.ga6c();++w)v.push(w)
return new B.i7(d.a6d(v),x.X).h5(0)},
$S:0}
A.cI_.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cI0.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cI1.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cI2.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aJ7.prototype={
$2(d,e){return e.length-d.length},
$S:61}
A.aJe.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.az1().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.FG(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.deR(d.h(0,3))
u=d.h(0,5)==null?0:A.deR(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qJ.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bH(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aJf.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aJl.prototype={
$3(d,e,f){var w,v,u=$.az2().h(0,f.toLowerCase())
u.toString
w=A.deP(e)
this.a.push(new B.b(w,u))
v=$.dre()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.deQ(w,u)
return u},
$S:1337}
A.aJg.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aJh.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aJi.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.d2a(t)
s.toString
if(!E.FG(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.ad(t,"pound")){w=$.drf()
v=C.c.aa(this.a.a,d.gbp())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.deP(w)
v=d.h(0,3)
v=B.b2(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.b(u,s))
if($.az1().af(t)||d.h(0,3)!=null)s=A.deQ(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aJj.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.b(B.ar(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aJk.prototype={
$1(d){var w=E.xm(d.b),v=$.o3
if(v.length===0)v=$.hl
return w.a===v},
$S:118}
A.aJb.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aJc.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:118}
A.aJd.prototype={
$1(d){return d.b},
$S:1338}
A.aJ8.prototype={
$1(d){return d.a===this.a},
$S:118}
A.aJ9.prototype={
$1(d){return d.ch==null},
$S:2}
A.aJa.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.caD.prototype={
$1(d){var w=this.a
return A.Ad(w.a,w.b,d,w.d).j2()},
$S:1339}
A.caB.prototype={
$1(d){return this.a.fm(C.a.iY(A.d2(d).a,new A.caC()),D.cu)},
$S:74}
A.caC.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.caE.prototype={
$1(d){return C.h.az(d/100,2)},
$S:39}
A.cax.prototype={
$1(d){var w,v=A.d2(d)
A.a3A(v,this.a.d,!1)
w=v.a
w=B.a2(new B.k(w,new A.cay(),B.r(w).i("k<1>")))
return w==null?null:w.w},
$S:278}
A.cay.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.caw.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gro()
u=d.d
t=C.e.a7(v.dn(B.ak(B.C(u),B.H(u),B.a9(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aX()
v.db=null
v.p8(s,w.d)
f.push(v)},
$S:1340}
A.cau.prototype={
$1(d){return d.e},
$S:2}
A.caz.prototype={
$1(d){return A.di(A.d2(d).a).length!==0},
$S:3}
A.caA.prototype={
$1(d){var w,v,u,t=B.d([],x.s)
for(w=this.a,w=A.Ad(w.a,B.d([],x.R),d,w.d).j2().b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.push(w[u].c)
return t},
$S:262}
A.cav.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:118}
A.cbp.prototype={
$1(d){return this.a.fm(C.a.iY(A.d2(d).a,new A.cbq()),D.cu)},
$S:74}
A.cbq.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cbe.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.cbf.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cbj.prototype={
$1(d){return new B.k(d,new A.cbl(),B.r(d).i("k<1>")).ca(0,0,new A.cbm(),x.S)},
$S:112}
A.cbl.prototype={
$1(d){return d.e},
$S:2}
A.cbm.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.c9j.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c9k.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.cbs.prototype={
$1(d){return d.e},
$S:2}
A.cbt.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cbu.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.cbv.prototype={
$1(d){return d.e},
$S:2}
A.cbw.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c8a.prototype={
$1(d){return d.e},
$S:2}
A.c8b.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9t.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c9u.prototype={
$2(d,e){return B.d([C.a.mf(e,new A.c9r())],x.U)},
$S:z+1}
A.c9r.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9v.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c9x.prototype={
$2(d,e){var w=B.c("\\b(?:between|by|into|among)$",!0,!1,!1),v=C.c.X(C.c.R(this.a.gc4(),0,d.b.index))
return w.b.test(v)?null:B.d([],x.U)},
$S:z+2}
A.c9y.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c9z.prototype={
$2(d,e){var w
if(!C.a.gG(e).f){w=d.b[1]
w.toString
w=B.ar(w,null)>12}else w=!0
return w?null:B.d([],x.U)},
$S:z+2}
A.c9A.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.k(r,new A.c9m(),B.r(r).i("k<1>")).gC(0)<=1||C.a.gG(e).f||C.a.gG(e).a!==D.a4)return t
r=s.a
if(!B.b0(r,C.a.bn(r,C.a.gG(e))+1,t,B.r(r).c).u(0,new A.c9n())){r=C.a.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.a.gD(e).c==="bus"||C.a.gD(e).c==="flight"){r=s.a
r=B.b0(r,C.a.bn(r,C.a.gG(e))+1,t,B.r(r).c).a7w(0,new A.c9o())
w=B.y(r,r.$ti.i("w.E"))
if(C.a.u(w,new A.c9p())||A.di(w).length!==0)return t
v=C.a.bn(s.a,C.a.gD(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a4||s===D.c2||u.c==="and"}else s=!1
if(s)return t}s=new B.am(e,new A.c9q(),B.r(e).i("am<1,j>")).ac(0," ")
if(A.MW(C.a.gD(e).c)!=null||C.a.gD(e).c==="iphone"||C.a.gD(e).c==="ps"||C.a.gD(e).c==="galaxy"||C.a.gD(e).c==="ipad")r=C.a.gD(e).c==="ps"?"playstation":C.a.gD(e).c
else r="number_name"
return B.d([A.p5(s,r)],x.U)},
$S:z+2}
A.c9m.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9n.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9o.prototype={
$1(d){return d.a!==D.a4},
$S:z+0}
A.c9p.prototype={
$1(d){return d.a===D.c2||d.c==="and"},
$S:z+0}
A.c9q.prototype={
$1(d){return d.b},
$S:z+4}
A.ca0.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.jf().j(0,t)||!this.b.j(0,t))return null
if(!(C.a.u(this.a.b,new A.c9Z(t))||A.MW(t)!=null))return null
t=this.c
w=C.c.X(C.c.aa(t.gc4(),d.gbp()))
v=C.c.X(C.c.R(t.gc4(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.d([],x.U)
if(!u)t.push(D.aqm)
return t},
$S:z+2}
A.c9Z.prototype={
$1(d){return d.e&&A.ME(d).j(0,this.a)},
$S:2}
A.cap.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.ar(p,q)
v=C.a.mf(e,new A.can())
if(w<2||w>30)return q
p=B.r(e).i("k<1>")
p=B.y(new B.k(e,new A.cao(),p),p.i("w.E"))
p=B.d([new A.bA(D.a4,v.b,"",this.a.fm(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.an){r=B.c("^(?:at|for|each|apiece)$",!0,!1,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.can.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cao.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.caq.prototype={
$2(d,e){return B.d([C.a.gD(e)],x.U)},
$S:z+1}
A.car.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.ar(t,u)
v=C.a.mf(e,new A.cam())
return B.d([new A.bA(D.a4,v.b,"",this.a.fm(v,D.cu)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.cam.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cas.prototype={
$1(d){var w,v
if(d.a===D.an){w=d.c
v=$.jf().j(0,w)
w=!v&&C.c.bJ(w,"s")}else w=!1
return w},
$S:z+0}
A.cat.prototype={
$1(d){return J.q(B.a2(d.e.a),"eat")},
$S:z+3}
A.c9M.prototype={
$1(d){return d.e},
$S:2}
A.c9N.prototype={
$2(d,e){var w=null,v=d.b,u=B.b0(e,e.length-v[1].split(" ").length,w,B.r(e).c),t=new B.am(u,new A.c9F(),u.$ti.i("am<aN.E,j>")).ac(0," ")
if($.jf().j(0,v[1])||C.a.u(e,new A.c9G()))v=w
else{v=v[1]
v.toString
v=B.d([new A.bA(D.e1,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c9F.prototype={
$1(d){return d.b},
$S:z+4}
A.c9G.prototype={
$1(d){return d.a!==D.an},
$S:z+0}
A.c9O.prototype={
$2(d,e){return B.d([D.aqj],x.U)},
$S:z+1}
A.c9V.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.X(f==null?"":f),B.c("^(?:a|an|the|my|our|new) ",!0,!1,!1),""),s=B.c("^(?:a|an|the|my|this|that|one)$",!0,!1,!1)
if(s.b.test(t))return u
w=new B.am(e,new A.c9X(),B.r(e).i("am<1,j>")).ac(0," ")
s=t.length
if(s!==0){v=C.c.nM(w.toLowerCase(),t)
if(v>=0)t=C.c.R(w,v,v+s)}return new A.bA(D.e1,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c9X.prototype={
$1(d){return d.b},
$S:z+4}
A.c9I.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.p_(C.c.R(e,0,t.index)),r=C.c.aa(e,d.gbp()),q=B.c("\\d",!0,!1,!1),p=q.b.test(s)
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
$S:500}
A.c9K.prototype={
$2(d,e){var w=this.a
return w.bX(d,new A.c9L(w,e,this.b,this.c))},
$S:1342}
A.c9L.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc4(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.d(C.c.X(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbp()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.p_(q)
p.toString
if(C.c.bJ(q,C.c.X(p)))if(A.MW(n[1])!=null){q=B.c("\\d",!0,!1,!1)
u=C.c.R(r,0,u)
if(q.b.test(u)){q=B.c("^ ?\\$?\\d",!0,!1,!1)
w=C.c.aa(r,d.gbp())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.d([new A.bA(D.e1,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.a.gG(e)],x.U)
q=B.d([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c9P.prototype={
$2(d,e){var w=B.d([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c9Q.prototype={
$2(d,e){return B.d([new A.bA(D.e1,C.a.gD(e).b,C.a.gD(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c9R.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c9b.prototype={
$2(d,e){return C.a.b6(e,0,e.length-1)},
$S:z+1}
A.c9c.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.c("^(?:it|was|that)$",!0,!1,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.r(e).c
v=B.b0(e,0,B.cC(t,"count",x.S),w)
v=B.d([new A.bA(D.fA,new B.am(v,new A.c9a(),v.$ti.i("am<aN.E,j>")).ac(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.a.A(v,B.b0(e,t,u,w))
return v},
$S:z+2}
A.c9a.prototype={
$1(d){return d.b},
$S:z+4}
A.c9d.prototype={
$2(d,e){return B.d([new A.bA(D.fA,new B.am(e,new A.c99(),B.r(e).i("am<1,j>")).ac(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c99.prototype={
$1(d){return d.b},
$S:z+4}
A.c9e.prototype={
$2(d,e){return B.d([new A.bA(D.fA,"",C.a.u(e,new A.c98())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c98.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c8s.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.c("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c8t.prototype={
$1(d){var w=d.a
return w===D.an||w===D.fA},
$S:z+0}
A.c8u.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.c("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c8F.prototype={
$1(d){return d.glU()},
$S:z+4}
A.c8G.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e1)if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c8H.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c8I.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c8K.prototype={
$1(d){var w=d.a
if(w!==D.e0)w=w===D.yS&&!C.a.u(this.a,new A.c8r())
else w=!0
return w},
$S:z+0}
A.c8r.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c8J.prototype={
$1(d){return d.a===D.c2},
$S:z+0}
A.c8L.prototype={
$1(d){return!d.e},
$S:2}
A.cab.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cac.prototype={
$1(d){var w=$.d0t()
return!w.b.test(d.c)},
$S:z+0}
A.cad.prototype={
$1(d){return d.z!=null||d.a===D.e1},
$S:z+0}
A.cae.prototype={
$1(d){var w
if(d.a!==D.c2){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c8e.prototype={
$1(d){return!C.a.j(this.a,d)},
$S:z+0}
A.c8f.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.c8g.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e0)if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c8i.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.c8j.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c9l.prototype={
$1(d){return d==="and"||d==="&"?d:A.lA(d)},
$S:21}
A.caR.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.caS.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.caT.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.caG.prototype={
$1(d){return C.a.u(this.a,new A.caH(d))},
$S:18}
A.caH.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.caI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.caP(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.a.u(d,new A.caJ())||C.a.u(e,new A.caK())?2.5:4)
else w=0
v=A.di(d)
u=A.di(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a4m()
s=C.a.gD(e)
r=t.b.test(s.c)}else r=!1
t=C.a.u(v,new A.caL())
s=C.a.u(u,new A.caM())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a4m()
s=C.a.gD(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.a.i1(t[q],new A.caN()).gC(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.c2){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.a.b6(p,0,o))>0&&k.$1(C.a.dK(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aE(new B.k(d,new A.caO(),B.r(d).i("k<1>")))
if(l!=null){t=$.d0A()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.caP.prototype={
$1(d){var w=A.vk(d).length
return w+(J.nX(d,new A.caQ())?1:0)},
$S:z+17}
A.caQ.prototype={
$1(d){return d.z!=null||d.a===D.e1},
$S:z+0}
A.caJ.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.caK.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.caL.prototype={
$1(d){return d.e.c},
$S:z+3}
A.caM.prototype={
$1(d){return d.e.c},
$S:z+3}
A.caN.prototype={
$1(d){return d.e.c},
$S:z+3}
A.caO.prototype={
$1(d){return d.a!==D.c2},
$S:z+0}
A.caF.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.c2){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.e1)w=(q==null?null:q.a)!==D.c2
if(w)t+=3
w=q!=null
if(w)v=q.a===D.c2||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.c("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a4m()
u=C.a.gD(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a4m()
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
if(p)if(r){w=$.a4m()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.e0&&q.a!==D.c2)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.d0A()
w=C.a.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.d0A()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c8q.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:198}
A.c8U.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.c8V.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.c8W.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c90.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c91.prototype={
$1(d){return d.e},
$S:501}
A.c92.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.c93.prototype={
$1(d){var w,v
if(!d.r){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.X(v)
w=v}else w=!1
return w},
$S:6}
A.c94.prototype={
$1(d){return d.y},
$S:z+0}
A.caX.prototype={
$1(d){return d.a!==D.c2},
$S:z+0}
A.caY.prototype={
$1(d){return d.b},
$S:z+4}
A.ca9.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.cb9.prototype={
$1(d){return C.c.ba("@",C.c.R(this.a,0,d)).gC(0)},
$S:27}
A.cba.prototype={
$1(d){var w=B.c("(?:^| )(?:"+d+") @",!0,!1,!1).p(this.a)
return w==null?null:this.b[this.c.$1(w.gbp()-1)].a},
$S:82}
A.cbc.prototype={
$1(d){var w,v=B.c("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1,!1).p(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lA(w)}return w},
$S:82}
A.caZ.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.cb_.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.cb0.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.cb1.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.cb2.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bIl.prototype={
$1(d){return d.e},
$S:2}
A.bHJ.prototype={
$2(d,e){return C.e.bi(Math.abs(d.a),Math.abs(e.a))},
$S:154}
A.bHK.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a7(w,100)===v},
$S:2}
A.bHL.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bHM.prototype={
$2(d,e){return C.e.bi(e.length,d.length)},
$S:61}
A.bHN.prototype={
$1(d){return d.a===this.a.b&&!d.r},
$S:6}
A.bHO.prototype={
$2(d,e){return C.e.bi(d.a,e.a)},
$S:1344}
A.bI_.prototype={
$1(d){return d.Q},
$S:z+0}
A.bI0.prototype={
$1(d){return d.dy},
$S:2}
A.bI1.prototype={
$1(d){return d.db!=null},
$S:2}
A.bIc.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bId.prototype={
$1(d){return d.b},
$S:z+4}
A.bIe.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bIf.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bIg.prototype={
$1(d){return d!==this.a},
$S:2}
A.bIh.prototype={
$1(d){return!C.a.j(this.a,d)},
$S:2}
A.bIi.prototype={
$1(d){return!C.a.j(this.a.a,d)},
$S:2}
A.bIj.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bI2.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bHI.prototype={
$1(d){var w=$.d0t()
return!w.b.test(d.c)},
$S:z+0}
A.bHm.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bHn.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.bHo.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bHy.prototype={
$1(d){return d.a===D.j7},
$S:z+0}
A.bHz.prototype={
$1(d){return d.a===D.j7},
$S:z+0}
A.bHA.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.bHB.prototype={
$1(d){return d.at},
$S:2}
A.bHC.prototype={
$1(d){return d.c},
$S:z+4}
A.bHD.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bHE.prototype={
$1(d){return A.lA(d.c)},
$S:z+4}
A.bHW.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bHX.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bKL.prototype={
$2(d,e){var w,v=B.d([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.p5(w,w))}return v},
$S:z+1}
A.bKM.prototype={
$1(d){return!d.e&&A.ME(d).j(0,this.a.b[1])},
$S:2}
A.bKN.prototype={
$1(d){return d.e},
$S:2}
A.bKY.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bL5.prototype={
$1(d){return d.dy},
$S:2}
A.bLd.prototype={
$1(d){var w=this.a.t6(d)
return w==null?null:B.aE(w.a)},
$S:147}
A.bLf.prototype={
$1(d){var w=B.c("^(?:that|it|this|them|those)?$",!0,!1,!1),v=C.c.X(d)
return w.b.test(v)},
$S:3}
A.bLc.prototype={
$2(d,e){this.a.pm(d)
J.rJ(d,e)
this.b.r.A(0,d)
return!0},
$S:1345}
A.bL6.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bL7.prototype={
$1(d){return d.bv(this.a)},
$S:9}
A.bLe.prototype={
$1(d){return this.a.fm(this.b,this.c.mD(d))},
$S:1346}
A.bL8.prototype={
$1(d){return d.bv(this.a.$1(d))},
$S:9}
A.bL9.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bv(w.b)},
$S:9}
A.bLa.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a)},
$S:9}
A.bLb.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a)},
$S:9}
A.bKO.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bKP.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a)},
$S:9}
A.bKQ.prototype={
$1(d){return d.bv(Math.abs(d.a)+this.a)},
$S:9}
A.bKR.prototype={
$1(d){return d.bv(this.a.$1(d))},
$S:9}
A.bKS.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bv(Math.abs(w)*v)},
$S:9}
A.bKT.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a.fm(this.b,D.cu))},
$S:9}
A.bKU.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a6(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bv(w+(u?v:-v))},
$S:9}
A.bKV.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bKW.prototype={
$1(d){return d.bv(Math.abs(d.a)*this.a)},
$S:9}
A.bKX.prototype={
$1(d){return d.bv(this.a.$1(d))},
$S:9}
A.bKZ.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bv(w)},
$S:9}
A.bL_.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a)},
$S:9}
A.bL0.prototype={
$1(d){return Math.abs(d.a)===this.a.fm(this.b[0],this.c.mD(d))},
$S:2}
A.bL1.prototype={
$1(d){return d.bv(this.a.fm(this.b[1],this.c.mD(d)))},
$S:9}
A.bL2.prototype={
$1(d){return C.e.a7(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bL3.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bv(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bL4.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bv(this.a.fm(w,this.c.mD(d)))},
$S:9}
A.bLH.prototype={
$1(d){var w,v=C.a.ij(this.a,d)
if(v<0||v>3)return null
w=D.PP[v]
return B.d([D.vo,A.p5(w,w),D.GV],x.U)},
$S:z+20}
A.bLz.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.d2(u)
u=this.a
A.a3A(w,u.d,!1)
t=w.a
t=B.a2(new B.k(t,new A.bLx(),B.r(t).i("k<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bLy(u,v))},
$S:z+2}
A.bLx.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.bLy.prototype={
$1(d){var w=this.a.gro(),v=d.d
return C.e.a7(w.dn(B.ak(B.C(v),B.H(v),B.a9(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bLA.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.rf(v)
return w==null?null:this.b.$1(new A.bLw(w))},
$S:z+2}
A.bLw.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bLB.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bLC.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bLD.prototype={
$2(d,e){return this.a.length===2?D.dm3:D.cO6},
$S:z+1}
A.bLE.prototype={
$2(d,e){return B.d([e[0],e[1],D.GU],x.U)},
$S:z+1}
A.bLF.prototype={
$2(d,e){var w=this.a,v=C.a.ij(w,new A.bLv(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.PP[u]
return B.d([D.vo,A.p5(w,w),D.GV],x.U)},
$S:z+2}
A.bLv.prototype={
$1(d){return A.ME(d).j(0,this.a.b[2])},
$S:2}
A.bLG.prototype={
$2(d,e){var w=C.a.ij(e,new A.bLu()),v=B.d([C.a.gD(e)],x.U)
C.a.A(v,C.a.dK(e,w))
v.push(D.GW)
C.a.A(v,C.a.b6(e,2,w))
return v},
$S:z+1}
A.bLu.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bKK.prototype={
$1(d){var w,v=d==null?null:this.a.t6(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.a.gZ(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.a.gZ(v.a):null},
$S:1347}
A.bKt.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKu.prototype={
$1(d){return d.bv(C.h.eA(Math.abs(d.a)/100)*100)},
$S:9}
A.bKv.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKC.prototype={
$1(d){return d.bv(d===this.a?this.b:this.c)},
$S:9}
A.bKD.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fm(this.b[0],this.c.mD(d))
else w=!1
return w},
$S:2}
A.bKE.prototype={
$1(d){return d.bv(this.a.fm(this.b[1],this.c.mD(d)))},
$S:9}
A.bKF.prototype={
$1(d){return d.bv(this.a.fm(this.b,this.c.mD(d)))},
$S:9}
A.bKG.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bKH.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.bKI.prototype={
$1(d){return d.bv(this.a)},
$S:9}
A.bKJ.prototype={
$1(d){return d.bv(Math.abs(d.a)*this.a)},
$S:9}
A.bKw.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bKx.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bv(Math.abs(w)+v)},
$S:9}
A.bKy.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)/this.a))},
$S:9}
A.bKz.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)/this.a))},
$S:9}
A.bKA.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bv(w)},
$S:9}
A.bKB.prototype={
$1(d){var w,v=this,u=B.c("\\btip\\b",!0,!1,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bv(Math.abs(u)+w)},
$S:9}
A.bLg.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bLh.prototype={
$1(d){d.fF(this.a.a)
d.y=null
return d},
$S:9}
A.bLi.prototype={
$1(d){var w=B.c("^(?:at|for|on|with)$",!0,!1,!1)
return w.b.test(d.c)},
$S:z+0}
A.bLm.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.bLn.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLo.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bLp.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLq.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLr.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLs.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bLt.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bLj.prototype={
$2(d,e){return d+e.a},
$S:37}
A.bLk.prototype={
$1(d){var w
if(d!==C.a.gD(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lA(w)}},
$S:9}
A.bLl.prototype={
$1(d){return d.bv(d===this.a?this.b:this.c)},
$S:9}
A.bLZ.prototype={
$2(d,e){return new A.bA(D.a4,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bM_.prototype={
$1(d){var w=this.b.a,v=B.r(w).i("k<1>")
w=B.y(new B.k(w,new A.bM0(),v),v.i("w.E"))
return this.a.fm(d,w)},
$S:z+22}
A.bM0.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bLN.prototype={
$2(d,e){return B.d([C.a.gD(e)],x.U)},
$S:z+1}
A.bLO.prototype={
$2(d,e){return B.d([C.a.gD(e)],x.U)},
$S:z+1}
A.bLP.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1&&!C.a.gG(e).f?B.d([this.a.$2(C.a.gD(e),this.b.$1(C.a.gD(e))*w)],x.U):null},
$S:z+2}
A.bLR.prototype={
$2(d,e){var w,v=this.a.$1(C.a.gD(e)),u=d.b,t=u[3]
t.toString
w=B.ar(t,null)
t=C.a.gD(e)
return B.d([this.b.$2(t,C.h.a6(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bLS.prototype={
$2(d,e){var w=B.r(e).i("k<1>"),v=B.y(new B.k(e,new A.bLM(),w),w.i("w.E")),u=this.a.$1(C.a.gD(v))-this.b.fm(C.a.gG(v),D.cu)
return u>0?B.d([this.c.$2(C.a.gD(v),u)],x.U):null},
$S:z+2}
A.bLM.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLT.prototype={
$2(d,e){var w,v=B.r(e).i("k<1>"),u=B.y(new B.k(e,new A.bLL(),v),v.i("w.E"))
v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1?B.d([this.a.$2(C.a.gD(u),this.b.$1(C.a.gD(u))*w)],x.U):null},
$S:z+2}
A.bLL.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLU.prototype={
$2(d,e){var w=C.a.mf(e,new A.bLK()),v=C.a.gD(e),u=this.b.fm(C.a.gD(e),D.cu),t=d.b[3]
t.toString
t=B.d([this.a.$2(v,u*B.ar(t,null))],x.U)
if(w===C.a.gD(e))t.push(w)
return t},
$S:z+1}
A.bLK.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLV.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.ar(p,null)
p=!0
if(w>=2)if(!C.a.gD(e).f){p=B.c("s ",!0,!1,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.a.mf(e,new A.bLJ())
if(u!==C.a.gD(e)){p=B.c("\\b(?:and|for|from)\\b",!0,!1,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.d([],x.U)
for(p=C.a.b6(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.an){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bLJ.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLW.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLX.prototype={
$2(d,e){var w=B.c("\\bback\\b|\\bowes? me\\b",!0,!1,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.a.mf(e,new A.bLI())
return B.d([],x.U)},
$S:z+2}
A.bLI.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLY.prototype={
$2(d,e){var w=this,v=w.a.$1(C.a.gD(e))-w.b.fm(w.c,D.cu)
return v>0?B.d([w.d.$2(C.a.gD(e),v)],x.U):null},
$S:z+2}
A.bLQ.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.aK5.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aK6.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.aKc.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aK_.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.d([],x.o),j=new A.aK0(B.K(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.c.X(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bJ(s," account"))j.$2(C.c.R(s,0,s.length-8),t)
r=C.a.gD(s.split(" "))
if(B.ew(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.ew(s," ",0)&&s.length>6)j.$2(C.c.R(s,0,3)+" "+C.c.aa(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cEM[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.c.bZ(t.b.toLowerCase(),B.c("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1,!1))
if(n&&t.c===p||C.a.u(l,new A.aJY(q))){for(o=J.ao(v.c);o.q();)j.$2(o.gE(),t)
break}}}C.a.cc(k,new A.aJZ())
return k},
$S:502}
A.aK0.prototype={
$2(d,e){if(d.length>1&&this.a.B(0,d))this.b.push(new B.b(d,e))},
$S:284}
A.aJY.prototype={
$1(d){return J.nX(this.a.a,new A.aJX(d))},
$S:3}
A.aJX.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.ad(w,d)},
$S:3}
A.aJZ.prototype={
$2(d,e){return C.e.bi(e.a.length,d.a.length)},
$S:503}
A.aK7.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aK8.prototype={
$1(d){return d.d},
$S:12}
A.aK1.prototype={
$1(d){return d.a==="cash"},
$S:504}
A.aKd.prototype={
$1(d){return d.a==="savings"},
$S:504}
A.aKe.prototype={
$1(d){return!d.d},
$S:12}
A.aKa.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aKb.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.MW(u.b)!=null&&!D.f1l.j(0,u.b),s=this.b,r=C.c.p_(C.c.R(s.gc4(),0,d.b.index))
if(t){w=B.c("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.c("^ (?:fee|fees)",!0,!1,!1)
s=C.c.aa(s.gc4(),d.gbp())
s=w.b.test(s)}else s=!1
if(s)return v
return B.d([new A.bA(D.yS,new B.am(e,new A.aK9(),B.r(e).i("am<1,j>")).ac(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aK9.prototype={
$1(d){return d.b},
$S:z+4}
A.aK2.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.aK3.prototype={
$1(d){return d.c},
$S:z+4}
A.aK4.prototype={
$1(d){return!d.r&&A.y2(d.b)===A.y2(this.a.c)},
$S:6}
A.aJV.prototype={
$1(d){var w=$.dri()
return!w.b.test(d.c)},
$S:z+0}
A.aJW.prototype={
$1(d){return d.b},
$S:z+4}
A.bXH.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bXI.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bXJ.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXU.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bY4.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bYf.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bYq.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYr.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.di(A.d2(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bYs.prototype={
$1(d){var w,v=$.d5f
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bXE(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bYt.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bYu.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bXK.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bXL.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bXM.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bXN.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXO.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXP.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bXQ.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bXR.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bXS.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXT.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXV.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bXW.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bXX.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bXY.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bXZ.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bY_.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bY0.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bY1.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bY2.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bY3.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bY5.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bY6.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bY7.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bY8.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bY9.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYa.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bv(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bv(w)}return"refund rent deposit "+C.h.az(v-w,2)},
$S:0}
A.bYb.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYc.prototype={
$1(d){var w,v=$.azv(),u=d.h(0,0)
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
w=B.e(v)+" "+C.h.az(u-A.bv(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bYd.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bYe.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.c(" (?:company|provider)",!1,!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bYg.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bYh.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bYi.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bYj.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bYk.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bYl.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bYm.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bYn.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYo.prototype={
$1(d){var w=B.c("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bYp.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXF.prototype={
$1(d){var w=this.a
return C.a.u(d.e.a,w.gbd(w))},
$S:z+3}
A.bXG.prototype={
$1(d){return C.a.j(d.e.a,"tools")},
$S:z+3}
A.bXB.prototype={
$1(d){var w=B.aM(["food","eat","groceries"],x.N)
return C.a.u(d.e.a,w.gbd(w))},
$S:z+3}
A.bYv.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bYw.prototype={
$1(d){var w=$.d0v()
return w.b.test(d)&&A.di(A.d2(d).a).length!==0},
$S:3}
A.bXC.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bXD.prototype={
$1(d){d.toString
return A.bv(d)},
$S:1351}
A.bZT.prototype={
$1(d){return d.length!==0},
$S:3}
A.c21.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.c1K.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.c2X.prototype={
$1(d){var w=B.c("[\\s,.]+",!1,!1,!1)
return C.c.X(B.E(d,w," "))},
$S:21}
A.c2W.prototype={
$1(d){return this.a.$1(C.c.F(A.EQ(d),$.dbi(),""))},
$S:21}
A.c2V.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bv(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.az(w,2)
else{v=v[0]
v.toString}return v},
$S:1352}
A.c22.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c23.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.c24.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.c25.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.c26.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c27.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.c28.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.c2j.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.c2u.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2F.prototype={
$1(d){var w=$.db6(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.c2Q.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2R.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2S.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c2T.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2U.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.c29.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c2a.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c2b.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bv(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bv(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.c("boots",!1,!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.c2c.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.c2d.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c2e.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bv(u)
w=v[2]
w.toString
if(u>A.iY(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c2f.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u<A.bv(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c2g.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u<A.bv(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c2h.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2i.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.c2k.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.c2l.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.di(A.d2(v).a).length!==0){v=w[2]
v.toString
v=A.di(A.d2(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.c2m.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.c2n.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2o.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2p.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.c2q.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2r.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.c2s.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.c2t.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.c2v.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.c2w.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u>A.bv(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c2x.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.c2y.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.c2z.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2A.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.c2B.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.c2C.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2D.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.c2E.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.c2G.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.c2H.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c2I.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c2J.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.az(A.bv(w)/2,2)},
$S:0}
A.c2K.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.c2L.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.c2M.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.c2N.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.c2O.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2P.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.az(A.bv(w)/2,2)},
$S:0}
A.c20.prototype={
$2(d,e){return d+" "+C.h.az(e,2)},
$S:1353}
A.c2_.prototype={
$1(d){var w=this.a
return w.gTQ().j(0,d)?w.je(d):null},
$S:82}
A.c1L.prototype={
$1(d){return C.c.X(d).length!==0},
$S:3}
A.c1Z.prototype={
$2(d,e){var w
d.db=null
d.db=d.aX()
d.bv(e)
w=this.a
w.bV=w.b2=w.bk=""
return new E.L(this.b,C.j,B.aM([d],x.a))},
$S:1354}
A.c1M.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.c1N.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.c1P.prototype={
$1(d){return!d.e},
$S:2}
A.c1Q.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.c1R.prototype={
$1(d){return d.b===C.a.gD(this.a)+d.a},
$S:494}
A.c1S.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.c1X.prototype={
$1(d){var w=this.a
return B.aE(new B.k(w,new A.c1Y(C.c.X(d).toLowerCase()),B.r(w).i("k<1>")))},
$S:147}
A.c1Y.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.a.j(B.d(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.c1T.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.c1U.prototype={
$1(d){return d.y!=null},
$S:2}
A.c1V.prototype={
$1(d){return d.y},
$S:479}
A.c1W.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.c1O.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.c3C.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.c3L.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.c3M.prototype={
$1(d){return d.a},
$S:1355}
A.c3N.prototype={
$2(d,e){return e},
$S:20}
A.c31.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c3n.prototype={
$1(d){var w=B.c("[^\\d.]",!1,!1,!1)
w=B.dk(B.E(d,w,""))
return w==null?0:w},
$S:71}
A.c34.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.c35.prototype={
$1(d){return d<this.a.length},
$S:18}
A.c36.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.c3f.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c32.prototype={
$1(d){var w,v,u,t,s,r=B.d([],x.R)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(t.e)s=!(t.x!=null&&t.w!=null)&&t.c.toLowerCase()===d
else s=!1
if(s)r.push(t)}return r},
$S:1356}
A.c33.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aX()
e.$1(u)}w=this.a
w.bV=w.b2=w.bk=""
return new E.L(this.b,C.j,B.bt(d,x.a))},
$S:1357}
A.c3g.prototype={
$1(d){return d.d=this.a},
$S:9}
A.c3h.prototype={
$1(d){return d.e},
$S:2}
A.c3i.prototype={
$1(d){return d.fF(this.a)},
$S:9}
A.c3j.prototype={
$1(d){return d.e=!1},
$S:9}
A.c3k.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)/2))},
$S:9}
A.c3l.prototype={
$1(d){return d.bv(this.a)},
$S:9}
A.c3o.prototype={
$1(d){var w=B.d((""+d).split(""),x.s)
C.a.h9(w)
return C.a.h5(w)},
$S:39}
A.c3m.prototype={
$1(d){var w=this.a
return d.bv((C.e.S(w,10)*10+C.e.a7(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.c37.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)/2))},
$S:9}
A.c38.prototype={
$1(d){return d.fF(this.a)},
$S:9}
A.c39.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lA(w)},
$S:9}
A.c3a.prototype={
$1(d){return d.e=!1},
$S:9}
A.c3b.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.c3c.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.ER(d,w)===Math.abs(d.a)}return w},
$S:2}
A.c3d.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3e.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3Q.prototype={
$1(d){return C.a.u(this.a,new A.c3R(d))},
$S:3}
A.c3R.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c3O.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3P.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c3H.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c3I.prototype={
$1(d){return d.e},
$S:2}
A.c3J.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c3K.prototype={
$1(d){return d.e},
$S:2}
A.c3p.prototype={
$0(){var w,v,u,t,s,r,q,p=B.d([],x.R)
for(w=B.bk(this.a,0,x.a),v=J.ao(w.a),w=w.b,u=new B.bR(v,w),t=this.b;u.q();){s=u.c
s=s>=0?new B.b(w+s,v.gE()):B.a4(B.aZ())
r=s.a
q=s.b
p.push(A.BI(q,t.lH[r])?q:t.lH[r])}return p},
$S:240}
A.c3q.prototype={
$1(d){return A.PU(d,this.a)},
$S:2}
A.c3r.prototype={
$1(d){return d.e},
$S:2}
A.c3s.prototype={
$1(d){return A.PU(d,this.a)},
$S:2}
A.c3D.prototype={
$1(d){return d.length>2},
$S:3}
A.c3E.prototype={
$1(d){var w=this.a
return C.a.u(C.c.bZ(d.c.toLowerCase(),B.c("[^a-z&]+",!1,!1,!1)),w.gbd(w))},
$S:2}
A.c3F.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c3G.prototype={
$1(d){return d.e},
$S:2}
A.c3A.prototype={
$1(d){return C.c.X(C.c.F(d,B.c("^(?:the|my) ",!1,!1,!1),""))},
$S:21}
A.c3B.prototype={
$1(d){return d.length!==0},
$S:3}
A.c3z.prototype={
$1(d){return C.a.u(this.a,new A.c3y(d))},
$S:3}
A.c3y.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.c3u.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.ak(B.C(v),B.H(v),B.a9(v),0,0,0,0)}d.bv(C.h.a6(e/f))
v=B.ak(B.C(u),B.H(u)+f,B.a9(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.fd(C.aA,1,u,v,w===!0)},
$S:1358}
A.c3t.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c3x.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aX()
v.bv(Math.abs(v.a)*d)
w=this.b
w.bV=w.b2=w.bk=""
return new E.L(this.c,C.j,B.aM([v],x.a))},
$S:485}
A.c3v.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3w.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cdr.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.cds.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.X(u))
return" "},
$S:0}
A.ccu.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccv.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccw.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.ccH.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccS.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cd2.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cdd.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bJ(v,"off")){v=B.c("\\d",!1,!1,!1)
w=C.c.R(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.cdm.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cdn.prototype={
$1(d){var w=this.a,v=w.y,u=D.kQ.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.cdo.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.cdp.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccx.prototype={
$1(d){},
$S:10}
A.ccy.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccz.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccA.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccB.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))
v=v[2]
v.toString
w.f=A.bv(C.c.F(v,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccC.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccD.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccE.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccF.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccG.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccI.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccJ.prototype={
$1(d){var w,v=B.c("^(?:and |but )?every",!1,!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kQ.h(0,u[1])
u.toString
u=1/u}else{u=D.kQ.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.ccK.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.ccL.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.ccM.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccN.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iY(C.c.X(t))
w=d.b[1]
w.toString
v.x=u+t*A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))
v.ax=!0},
$S:10}
A.ccO.prototype={
$1(d){},
$S:10}
A.ccP.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccQ.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccR.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccT.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iY(C.c.X(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bv(C.c.F(q,B.c(s,!1,!1,!1),""))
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
t.a.d=A.bv(C.c.F(r,B.c(s,!1,!1,!1),""))
return}q=B.c("^\\W*(?:and |but )?every",!1,!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bv(C.c.F(q,B.c(s,!1,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bv(C.c.F(r,B.c(s,!1,!1,!1),""))},
$S:10}
A.ccU.prototype={
$1(d){},
$S:10}
A.ccV.prototype={
$1(d){},
$S:10}
A.ccW.prototype={
$1(d){},
$S:10}
A.ccX.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccY.prototype={
$1(d){},
$S:10}
A.ccZ.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd_.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd0.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd1.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd3.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bv(C.c.F(v,B.c("[.,]+$",!1,!1,!1),""))
w.at=!0},
$S:10}
A.cd4.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd5.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kQ.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.cd6.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iY(C.c.X(v))+1
w.Q=!0},
$S:10}
A.cd7.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.cd8.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.bZ(u,B.c("[ ,]+",!1,!1,!1))
w=new B.k(u,new A.cct(),B.r(u).i("k<1>")).gC(0)
if(w>1){u=B.c("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.cct.prototype={
$1(d){return!D.eZ_.j(0,d)},
$S:3}
A.cd9.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cda.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iY(C.c.X(w))},
$S:10}
A.cdb.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cdc.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iY(C.c.X(w))}},
$S:10}
A.cde.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iY(C.c.X(w))}},
$S:10}
A.cdf.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iY(C.c.X(v))+1}return w.z=v},
$S:10}
A.cdg.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.c("\\band\\b(?! (?:i|me)\\b)|,",!1,!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.cdh.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iY(C.c.X(v))+1}return w.z=v},
$S:10}
A.cdi.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.cdj.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.cdk.prototype={
$1(d){},
$S:10}
A.cdl.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cdq.prototype={
$1(d){return A.jv(this.a,C.h.az(d,d===C.h.hK(d)?0:2))},
$S:4}
A.aKg.prototype={
$1(d){var w=d.a
if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)&&w!==D.a4
else w=!0
return w},
$S:z+0}
A.aKr.prototype={
$1(d){return d.b},
$S:z+4}
A.aKs.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKt.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aLd.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aLe.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aLf.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aKQ.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.aKR.prototype={
$1(d){return d===C.a.gG(this.a)&&!d.e},
$S:2}
A.aKT.prototype={
$1(d){return d.b.test(this.a)},
$S:83}
A.aKU.prototype={
$1(d){return C.a.u(this.a.a,new A.aKS(d))},
$S:2}
A.aKS.prototype={
$1(d){return A.BI(this.a,d)},
$S:2}
A.aKV.prototype={
$1(d){var w=this.a
return C.a.u(B.d(d.c.toLowerCase().split(" "),x.s),w.gbd(w))},
$S:2}
A.aKu.prototype={
$1(d){return A.BI(d,this.a)},
$S:2}
A.aKv.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:83}
A.aKw.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.d2(t).a
if(w.length!==1||C.a.gZ(w).a!==D.a4){u=u[0]
u.toString
return u}v=C.a.gZ(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.az(v.d/100,2):v.e)},
$S:0}
A.aKx.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aKy.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aKX.prototype={
$1(d){return d>=this.a||!this.b[d].e},
$S:18}
A.aL9.prototype={
$1(d){var w=this.a
w.bV=w.b2=""
return new E.L(this.b,C.j,d)},
$S:1360}
A.aKY.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKZ.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aLa.prototype={
$1(d){var w=A.d2(d).a,v=B.r(w)
return B.a2(new B.er(new B.k(w,new A.aLb(),v.i("k<1>")),new A.aLc(),v.i("er<1,t>")))},
$S:279}
A.aLb.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aLc.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aL1.prototype={
$1(d){return this.a[d]},
$S:1361}
A.aL2.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aL3.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aL4.prototype={
$2(d,e){return d-Math.abs(this.a[e].a)},
$S:20}
A.aL5.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aKW.prototype={
$1(d){return Math.abs(this.a.a[d].a)},
$S:27}
A.aL6.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aL7.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aL8.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:20}
A.aL_.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:20}
A.aL0.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:20}
A.aKh.prototype={
$1(d){return A.BI(d.b,this.a.f5[d.a])},
$S:28}
A.aKi.prototype={
$1(d){return A.BI(d,this.a)},
$S:2}
A.aKj.prototype={
$1(d){return A.BI(d.b,this.a.dH[d.a])},
$S:28}
A.aKk.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aKl.prototype={
$1(d){return d.dy},
$S:2}
A.aKm.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aKn.prototype={
$1(d){return d.dy},
$S:2}
A.aKo.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKp.prototype={
$1(d){return A.PU(d,this.a)},
$S:2}
A.aKq.prototype={
$1(d){return A.BI(d,this.a)},
$S:2}
A.aKf.prototype={
$1(d){var w
if(d.a===D.an){w=$.jf().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aKA.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKB.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a4)if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aKC.prototype={
$1(d){return d.e},
$S:2}
A.aKI.prototype={
$1(d){return d.e},
$S:2}
A.aKJ.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aKK.prototype={
$1(d){return d.e},
$S:2}
A.aKL.prototype={
$1(d){return d.e},
$S:2}
A.aKM.prototype={
$1(d){return d.dy},
$S:2}
A.aKz.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bk(d,0,x.a),v=J.ao(w.a),w=w.b,u=new B.bR(v,w),t=this.a;u.q();){s=u.c
s=s>=0?new B.b(w+s,v.gE()):B.a4(B.aZ())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:124}
A.aKN.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aKO.prototype={
$1(d){return d.e},
$S:2}
A.aKP.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.PU(d,w.a)||A.PU(d,w.b)}else w=!1
return w},
$S:2}
A.aKD.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKE.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aKF.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKG.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a4)if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aKH.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cI3.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aHN.prototype={
$1(d){return d.glU()},
$S:z+4}
A.aHL.prototype={
$1(d){return d>=this.a.b.index},
$S:18}
A.aHM.prototype={
$2(d,e){return d+e.glU().length+1},
$S:z+26}
A.cE6.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zY.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fH.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fH.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:505}
A.cE5.prototype={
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
$S:505}
A.cI7.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.E(v,d,e)},
$S:189}
A.cI8.prototype={
$1(d){return D.fH.af(d)||D.zY.af(d)||d==="hundred"},
$S:3}
A.cFl.prototype={
$1(d){return new A.bA(D.a4,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cF6.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:39}
A.cFf.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a4}else w=!1
return w},
$S:18}
A.cF5.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cI5.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cI6(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cI6.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.X(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.c.bn(r,":")
p=C.c.R(r,0,q).split("=")
o=B.d([],t)
for(n=C.c.X(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.p6(o,B.cH(C.c.X(p[1])),e)
for(o=C.c.aa(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.X(o[l])
if(m.length!==0)u.cN(m,new A.cI4(j))}}},
$S:474}
A.cI4.prototype={
$0(){return this.a},
$S:z+29}
A.cHY.prototype={
$2(d,e){return C.c.ba(" ",e).gC(0)+1>d?C.c.ba(" ",e).gC(0)+1:d},
$S:195};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dow","e88",30)
w(A,"eq4","enk",6)
v(A.Hc.prototype,"gId","d2",23)
w(A,"eq6","egD",6)
w(A,"eq5","egB",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j3,[A.cHr,A.cHT,A.cHy,A.cHR,A.cHP,A.cHQ,A.cC_,A.cC4,A.cC9,A.cA8,A.cBR,A.cC8,A.cHV,A.cHW,A.cHX,A.aIS,A.aJ3,A.aJ4,A.aJ5,A.aIV,A.aIW,A.aIX,A.aIY,A.aIZ,A.aJ_,A.aJ1,A.aJ2,A.aJ0,A.aIT,A.aIU,A.cHZ,A.cI_,A.cI0,A.cI1,A.cI2,A.aJe,A.aJf,A.aJl,A.aJg,A.aJh,A.aJi,A.aJj,A.aJk,A.aJb,A.aJc,A.aJd,A.aJ8,A.aJ9,A.caD,A.caB,A.caC,A.caE,A.cax,A.cay,A.caw,A.cau,A.caz,A.caA,A.cav,A.cbp,A.cbq,A.cbe,A.cbf,A.cbj,A.cbl,A.c9j,A.c9k,A.cbs,A.cbt,A.cbu,A.cbv,A.cbw,A.c8a,A.c8b,A.c9r,A.c9m,A.c9n,A.c9o,A.c9p,A.c9q,A.c9Z,A.can,A.cao,A.cam,A.cas,A.cat,A.c9M,A.c9F,A.c9G,A.c9V,A.c9X,A.c9a,A.c99,A.c98,A.c8s,A.c8t,A.c8u,A.c8F,A.c8G,A.c8H,A.c8I,A.c8K,A.c8r,A.c8J,A.c8L,A.cab,A.cac,A.cad,A.cae,A.c8e,A.c8f,A.c8g,A.c8i,A.c8j,A.c9l,A.caR,A.caS,A.caT,A.caG,A.caH,A.caP,A.caQ,A.caJ,A.caK,A.caL,A.caM,A.caN,A.caO,A.caF,A.c8q,A.c8U,A.c8V,A.c8W,A.c90,A.c91,A.c92,A.c93,A.c94,A.caX,A.caY,A.ca9,A.cb9,A.cba,A.cbc,A.caZ,A.cb_,A.cb0,A.cb1,A.cb2,A.bIl,A.bHK,A.bHL,A.bHN,A.bI_,A.bI0,A.bI1,A.bIc,A.bId,A.bIe,A.bIf,A.bIg,A.bIh,A.bIi,A.bIj,A.bI2,A.bHI,A.bHm,A.bHn,A.bHo,A.bHy,A.bHz,A.bHA,A.bHB,A.bHC,A.bHD,A.bHE,A.bHW,A.bHX,A.bKM,A.bKN,A.bKY,A.bL5,A.bLd,A.bLf,A.bL6,A.bL7,A.bLe,A.bL8,A.bL9,A.bLa,A.bLb,A.bKO,A.bKP,A.bKQ,A.bKR,A.bKS,A.bKT,A.bKU,A.bKV,A.bKW,A.bKX,A.bKZ,A.bL_,A.bL0,A.bL1,A.bL2,A.bL3,A.bL4,A.bLH,A.bLx,A.bLy,A.bLw,A.bLB,A.bLC,A.bLv,A.bLu,A.bKK,A.bKt,A.bKu,A.bKv,A.bKC,A.bKD,A.bKE,A.bKF,A.bKG,A.bKI,A.bKJ,A.bKw,A.bKx,A.bKy,A.bKz,A.bKA,A.bKB,A.bLg,A.bLh,A.bLi,A.bLm,A.bLn,A.bLo,A.bLp,A.bLq,A.bLr,A.bLs,A.bLt,A.bLk,A.bLl,A.bM_,A.bM0,A.bLM,A.bLL,A.bLK,A.bLJ,A.bLW,A.bLI,A.aK5,A.aK6,A.aKc,A.aJY,A.aJX,A.aK7,A.aK8,A.aK1,A.aKd,A.aKe,A.aKa,A.aK9,A.aK2,A.aK3,A.aK4,A.aJV,A.aJW,A.bXH,A.bXI,A.bXJ,A.bXU,A.bY4,A.bYf,A.bYq,A.bYr,A.bYs,A.bYt,A.bYu,A.bXK,A.bXL,A.bXM,A.bXN,A.bXO,A.bXP,A.bXQ,A.bXR,A.bXS,A.bXT,A.bXV,A.bXW,A.bXX,A.bXY,A.bXZ,A.bY_,A.bY0,A.bY1,A.bY2,A.bY3,A.bY5,A.bY6,A.bY7,A.bY8,A.bY9,A.bYa,A.bYb,A.bYc,A.bYd,A.bYe,A.bYg,A.bYh,A.bYi,A.bYj,A.bYk,A.bYl,A.bYm,A.bYn,A.bYo,A.bYp,A.bXF,A.bXG,A.bXB,A.bYv,A.bYw,A.bXC,A.bXD,A.bZT,A.c21,A.c1K,A.c2X,A.c2W,A.c22,A.c23,A.c24,A.c25,A.c26,A.c27,A.c28,A.c2j,A.c2u,A.c2F,A.c2Q,A.c2R,A.c2S,A.c2T,A.c2U,A.c29,A.c2a,A.c2b,A.c2c,A.c2d,A.c2e,A.c2f,A.c2g,A.c2h,A.c2i,A.c2k,A.c2l,A.c2m,A.c2n,A.c2o,A.c2p,A.c2q,A.c2r,A.c2s,A.c2t,A.c2v,A.c2w,A.c2x,A.c2y,A.c2z,A.c2A,A.c2B,A.c2C,A.c2D,A.c2E,A.c2G,A.c2H,A.c2I,A.c2J,A.c2K,A.c2L,A.c2M,A.c2N,A.c2O,A.c2P,A.c2_,A.c1L,A.c1M,A.c1N,A.c1P,A.c1Q,A.c1R,A.c1S,A.c1X,A.c1Y,A.c1T,A.c1U,A.c1V,A.c1W,A.c3C,A.c3L,A.c3M,A.c31,A.c3n,A.c34,A.c35,A.c3f,A.c32,A.c3g,A.c3h,A.c3i,A.c3j,A.c3k,A.c3l,A.c3o,A.c3m,A.c37,A.c38,A.c39,A.c3a,A.c3b,A.c3c,A.c3d,A.c3e,A.c3Q,A.c3R,A.c3O,A.c3P,A.c3H,A.c3I,A.c3J,A.c3K,A.c3q,A.c3r,A.c3s,A.c3D,A.c3E,A.c3F,A.c3G,A.c3A,A.c3B,A.c3z,A.c3y,A.c3u,A.c3t,A.c3x,A.c3v,A.c3w,A.cdr,A.cds,A.ccu,A.ccv,A.ccw,A.ccH,A.ccS,A.cd2,A.cdd,A.cdm,A.cdn,A.cdo,A.cdp,A.ccx,A.ccy,A.ccz,A.ccA,A.ccB,A.ccC,A.ccD,A.ccE,A.ccF,A.ccG,A.ccI,A.ccJ,A.ccK,A.ccL,A.ccM,A.ccN,A.ccO,A.ccP,A.ccQ,A.ccR,A.ccT,A.ccU,A.ccV,A.ccW,A.ccX,A.ccY,A.ccZ,A.cd_,A.cd0,A.cd1,A.cd3,A.cd4,A.cd5,A.cd6,A.cd7,A.cd8,A.cct,A.cd9,A.cda,A.cdb,A.cdc,A.cde,A.cdf,A.cdg,A.cdh,A.cdi,A.cdj,A.cdk,A.cdl,A.cdq,A.aKg,A.aKr,A.aKs,A.aLd,A.aLe,A.aLf,A.aKR,A.aKT,A.aKU,A.aKS,A.aKV,A.aKu,A.aKv,A.aKw,A.aKx,A.aKy,A.aKX,A.aL9,A.aKY,A.aKZ,A.aLa,A.aLb,A.aLc,A.aL1,A.aL2,A.aL3,A.aL5,A.aKW,A.aL6,A.aL7,A.aKh,A.aKi,A.aKj,A.aKk,A.aKl,A.aKm,A.aKn,A.aKo,A.aKp,A.aKq,A.aKf,A.aKA,A.aKB,A.aKC,A.aKI,A.aKJ,A.aKK,A.aKL,A.aKM,A.aKz,A.aKN,A.aKO,A.aKP,A.aKD,A.aKE,A.aKF,A.aKG,A.aKH,A.cI3,A.aHN,A.aHL,A.cI8,A.cFl,A.cF6,A.cFf,A.cF5])
w(B.lu,[A.cHS,A.cHs,A.cHt,A.cHu,A.cHF,A.cHI,A.cHJ,A.cHK,A.cHL,A.cHM,A.cHN,A.cHO,A.cHv,A.cHw,A.cHx,A.cHz,A.cHA,A.cHB,A.cHC,A.cHD,A.cHE,A.cHG,A.cHH,A.cCf,A.cAl,A.cAm,A.cAn,A.cAy,A.cAJ,A.cAU,A.cB4,A.cBf,A.cBq,A.cBB,A.cBL,A.cAo,A.cA7,A.cAp,A.cAq,A.cA6,A.cBM,A.cAr,A.cAs,A.cAt,A.aJ7,A.aJa,A.cbm,A.c9t,A.c9u,A.c9v,A.c9x,A.c9y,A.c9z,A.c9A,A.ca0,A.cap,A.caq,A.car,A.c9N,A.c9O,A.c9I,A.c9K,A.c9L,A.c9P,A.c9Q,A.c9R,A.c9b,A.c9c,A.c9d,A.c9e,A.caI,A.bHJ,A.bHM,A.bHO,A.bKL,A.bLc,A.bLz,A.bLA,A.bLD,A.bLE,A.bLF,A.bLG,A.bKH,A.bLj,A.bLZ,A.bLN,A.bLO,A.bLP,A.bLR,A.bLS,A.bLT,A.bLU,A.bLV,A.bLX,A.bLY,A.bLQ,A.aK0,A.aJZ,A.aKb,A.c2V,A.c20,A.c1Z,A.c1O,A.c3N,A.c36,A.c33,A.aKt,A.aKQ,A.aL4,A.aL8,A.aL_,A.aL0,A.aHM,A.cI7,A.cI6,A.cHY])
w(B.av,[A.qt,A.EF,A.aIR,A.aJ6,A.asE,A.kI,A.zT,A.ccs,A.bA,A.qr,A.p6])
w(B.n2,[A.cvc,A.aK_,A.c3p,A.cE6,A.cE5,A.cI5,A.cI4])
v(A.Hc,E.qG)
v(A.PT,E.pE)
v(A.ty,B.wR)})()
B.uG(b.typeUniverse,JSON.parse('{"Hc":{"qG":[]},"PT":{"pE":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a3
return{l:w("Y<j,j>"),I:w("Y<j,m>"),M:w("a0<j>"),F:w("bA"),e:w("p6"),U:w("G<bA>"),k:w("G<qt>"),g:w("G<A<bA>>"),R:w("G<aP>"),O:w("G<cn>"),w:w("G<+(d0,j)>"),o:w("G<+(j,cn)>"),m:w("G<+(j,m)>"),c:w("G<+(t,A<m>)>"),f:w("G<+(m,j)>"),A:w("G<+(m,m,aP)>"),s:w("G<j>"),u:w("G<u>"),t:w("G<m>"),q:w("G<j?>"),B:w("qG"),v:w("bO<j,wU>"),C:w("am<j,j>"),X:w("i7<j>"),a:w("aP"),d:w("cK"),N:w("j"),i:w("k<aP>"),p:w("k<cn>"),D:w("iz<j>"),V:w("t"),S:w("m"),T:w("j?"),H:w("ev")}})();(function constants(){var w=a.makeConstList
D.an=new A.ty(0,"word")
D.aqj=new A.bA(D.an,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.c2=new A.ty(2,"sep")
D.GT=new A.bA(D.c2,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.vo=new A.bA(D.an,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.GU=new A.bA(D.an,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.aql=new A.bA(D.an,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fA=new A.ty(3,"fix")
D.aqm=new A.bA(D.fA,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.GV=new A.bA(D.an,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.aqn=new A.bA(D.an,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.GW=new A.bA(D.an,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.aqo=new A.bA(D.an,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a4=new A.ty(1,"num")
D.e0=new A.ty(4,"date")
D.j7=new A.ty(5,"rhythm")
D.yS=new A.ty(6,"pot")
D.e1=new A.ty(7,"cat")
D.cUC=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cRG=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eRD=new B.ay("account_balance_rounded",D.cUC,D.cRG)
D.d7i=w(["bargeld","bar","cash","wallet"],x.s)
D.cHA=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eTc=new B.ay("mdi_cash",D.d7i,D.cHA)
D.d9F=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.d_C=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eSy=new B.ay("",D.d9F,D.d_C)
D.d6W=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eRs=new B.ay("",K.mB,D.d6W)
D.cEv=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.czl=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eSm=new B.ay("",D.cEv,D.czl)
D.dmA=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.d1s=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eSM=new B.ay("",D.dmA,D.d1s)
D.cEM=w([D.eRD,D.eTc,D.eSy,D.eRs,D.eSm,D.eSM],B.a3("G<+(j,A<j>,A<j>)>"))
D.aqk=new A.bA(D.an,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cO6=w([D.vo,D.aqk,D.GU],x.U)
D.cu=w([],x.U)
D.PP=w(["first","second","third","fourth"],x.s)
D.aqp=new A.bA(D.an,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dm3=w([D.aqp],x.U)
D.dWX={half:0,third:1,quarter:2,fifth:3}
D.kQ=new B.Y(D.dWX,[2,3,4,5],x.I)
D.e_5={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dO3=new B.Y(D.e_5,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dW7={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fH=new B.Y(D.dW7,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dYa={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dOU=new B.Y(D.dYa,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.e_z={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hl=new B.Y(D.e_z,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dW2={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zY=new B.Y(D.dW2,[20,30,40,40,50,60,70,80,90],x.I)
D.dZU={two:0,three:1}
D.dP9=new B.Y(D.dZU,[2,3],x.I)
D.dVY={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dQG=new B.Y(D.dVY,[10,15,20,30,40,50,10,5,100],x.I)
D.dYN={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.XO=new B.Y(D.dYN,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dV5={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dR4=new B.Y(D.dV5,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dZ_={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.XV=new B.Y(D.dZ_,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dWl={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.A1=new B.Y(D.dWl,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dUr={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kT=new B.Y(D.dUr,[1,2,3,4,5,6,7],x.I)
D.dV0={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qJ=new B.Y(D.dV0,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dZt={h:0,t:1,q:2,fo:3,fi:4}
D.Y0=new B.Y(D.dZt,[2,3,4,4,5],x.I)
D.dWB={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dRC=new B.Y(D.dWB,[G.lc,G.ld,G.lb,G.ff,G.la,G.l9,G.le,G.ff],B.a3("Y<j,+(ea,m)>"))
D.dW3={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.Y3=new B.Y(D.dW3,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dXR={two:0,three:1,four:2}
D.dRP=new B.Y(D.dXR,[2,3,4],x.I)
D.ecG=new B.b("every month","")
D.ecR=new B.b("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.ekd=new B.b("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.emB=new B.b("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.emK=new B.b("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.eoz=new B.b("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.epr=new B.b("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.epQ=new B.b("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.etr=new B.b("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.euR=new B.b("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.eyu=new B.b("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.eyz=new B.b("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.ezH=new B.b("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.ezL=new B.b("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.eBL=new B.b("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eC9=new B.b("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eD_=new B.b("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.eDR=new B.b("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.eIk=new B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eOV=new B.b("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.eQ6=new B.b("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dYo={"":0,and:1,my:2,the:3}
D.eZ_=new B.a0(D.dYo,4,x.M)
D.dZB={it:0,that:1,this:2,one:3,first:4,second:5}
D.eZ2=new B.a0(D.dZB,6,x.M)
D.dYH={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eZb=new B.a0(D.dYH,14,B.a3("a0<av?>"))
D.dZH={savings:0,gov:1}
D.eZy=new B.a0(D.dZH,2,x.M)
D.dWk={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eZN=new B.a0(D.dWk,11,x.M)
D.dWv={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.f_K=new B.a0(D.dWv,7,x.M)
D.dVU={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.f_Z=new B.a0(D.dVU,35,x.M)
D.f0n=new B.eN([5,10,20,50,100,200],B.a3("eN<m>"))
D.dVC={says:0,said:1,thinks:2,remembers:3}
D.f19=new B.a0(D.dVC,4,x.M)
D.dVc={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.f1f=new B.a0(D.dVc,30,x.M)
D.e_c={cash:0,paypal:1,savings:2}
D.f1l=new B.a0(D.e_c,3,x.M)
D.dZF={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.f1u=new B.a0(D.dZF,11,x.M)})();(function staticFields(){$.elY=B.D(x.N,B.a3("p6?"))
$.dou=!1
$.d5f=null
$.dkk=!1
$.uy=!1
$.d5x=!1
$.dkT=B.D(x.N,B.a3("d0"))
$.e8p=B.aM(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f8L","azI",()=>{var v=D.hl.gck()
return"(?:"+v.ac(v,"|")+")"})
w($,"f8l","dXH",()=>{var v,u,t,s=B.d([],B.a3("G<by<j,p6>>"))
for(v=$.FT().gds(),v=v.ga1(v);v.q();){u=v.gE()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"f5e","d0F",()=>{var v=B.a3("G<EF>")
return B.bn(["pets",B.d([A.nH("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nH("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nH("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nH("Birds","birds?|v\xf6gel","bird"),A.nH("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nH("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.d([A.nH("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nH("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nH("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nH("Parking","parking|parken","park")],v),"transit",B.d([A.nH("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nH("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.d([A.nH("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nH("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nH("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a3("A<EF>"))})
w($,"f1Q","dS7",()=>{var v,u,t=B.d([],x.w)
for(v=D.dO3.gds(),v=v.ga1(v);v.q();){u=v.gE()
t.push(new B.b(B.c("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1,!1),u.b))}return t})
w($,"fbq","e_o",()=>{var v,u,t=B.d([],x.w)
for(v=D.dR4.gds(),v=v.ga1(v);v.q();){u=v.gE()
t.push(new B.b(B.c("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1,!1),u.b))}return t})
w($,"fd4","e0R",()=>B.c("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1,!1))
w($,"feT","e2v",()=>B.c("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1,!1))
w($,"f2G","dSU",()=>B.c("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1,!1))
w($,"f6a","dVU",()=>B.c("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1,!1))
w($,"f9o","dYv",()=>B.c("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1,!1))
w($,"f9X","dZ0",()=>B.c("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1,!1))
w($,"ew6","az1",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.dcH().gds().ga1(0);v.q();){u=v.gE()
t=u.a
if(!$.az2().af(t)&&!D.A1.af(t)&&t!=="bucks")r.m(0,t,u.b)}r.m(0,"franc",s)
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
w($,"ewa","az2",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.dcH().gds().ga1(0);v.q();){u=v.gE()
t=u.a
if(C.c.j(t,B.c("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1,!1)))s.m(0,t,u.b)}return s})
w($,"ew2","az0",()=>{var v=B.dge(D.A1.gck(),!0,x.N)
C.a.A(v,$.az1().gck())
return A.d29(v)})
w($,"ew9","d8m",()=>A.y3("(?<![a-z])("+A.d29($.az2().gck())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"ew1","dr9",()=>A.y3("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.d29($.az2().gck())+")(?!\\d)"))
w($,"ew8","dre",()=>B.c("^[$\xa3\u20ac]$",!0,!1,!1))
w($,"ewb","d8n",()=>{var v=$.az0()
return A.y3("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"ew4","drb",()=>A.y3("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"ew5","drc",()=>A.y3("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"ewc","drf",()=>A.y3("^\\s+(?:of\\s)"))
w($,"ew3","dra",()=>A.y3("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.az0()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"ew7","drd",()=>A.y3("^\\W*("+$.az0()+")\\s(\\d\\d)\\W*$"))
w($,"ewe","drh",()=>{var v=D.qJ.gck()
return v.ac(v,"|")})
w($,"ewd","drg",()=>{var v=$.drh()
return A.y3("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.az0()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"f0F","dRa",()=>B.c("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1,!1))
w($,"f0J","dRd",()=>B.c("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1,!1))
w($,"f0H","dRc",()=>B.c("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"f0z","dR5",()=>B.c("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"f0K","dRe",()=>A.Ae("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f0G","dRb",()=>A.Ae("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f0r","dR_",()=>A.Ae("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f0B","dR7",()=>A.Ae("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"f0E","dR9",()=>A.Ae("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"f0w","dR2",()=>A.Ae("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"f0y","dR4",()=>A.Ae("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"f0C","dR8",()=>A.Ae("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"f0u","dR1",()=>A.Ae("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"f0A","dR6",()=>B.c("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1,!1))
w($,"f0D","a4m",()=>B.c("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1,!1))
w($,"f0v","d0A",()=>B.c("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1,!1))
w($,"f0L","dRf",()=>B.c("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1,!1))
w($,"f0t","dbn",()=>B.c("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1,!1))
w($,"f0I","dbo",()=>B.c("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1,!1))
w($,"f0x","dR3",()=>B.c("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1,!1))
w($,"f0s","dR0",()=>B.c("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1,!1))
w($,"eUq","dKH",()=>B.c("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1,!1))
w($,"eUr","azu",()=>B.c("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1,!1))
w($,"eUs","d0t",()=>B.c("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1,!1))
w($,"eUz","daS",()=>B.c("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1,!1))
w($,"eUA","dKO",()=>B.c("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1,!1))
w($,"ewi","dri",()=>B.c("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1,!1))
w($,"eV0","azw",()=>A.x("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eV7","dL8",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.d([new B.b(A.x("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.b(A.x("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.b(A.x("\\bincome protection\\b"),"life"),new B.b(A.x("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.b(A.x("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.b(A.x("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.b(A.x("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.b(A.x("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.b(A.x("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.b(A.x("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.b(A.x("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.b(A.x("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.b(A.x("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.b(A.x("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.b(A.x("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.b(A.x("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.b(A.x("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.b(A.x("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.b(A.x("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.b(A.x("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.b(A.x("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.b(A.x("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.b(A.x("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.b(A.x("\\binterest[ -]free\\b"),v),new B.b(A.x("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.b(A.x("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.b(A.x("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.b(A.x("\\bkey deposit\\b"),t),new B.b(A.x("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.b(A.x("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.b(A.x("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.b(A.x("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.b(A.x("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.b(A.x("\\bovertime (?=parking\\b)"),""),new B.b(A.x("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.b(A.x(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.b(A.x("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.b(A.x("\\b(?:owed|owe|paid) the irs\\b"),u),new B.b(A.x("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eVa","dL9",()=>A.x("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eV5","db_",()=>A.x("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eUS","dKW",()=>A.x("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eVb","dLa",()=>A.x("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eV_","dL2",()=>A.x("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eUU","dKY",()=>A.x("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eUW","azv",()=>A.x("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eV4","dL6",()=>A.x("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eV3","dL5",()=>A.x("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eV6","dL7",()=>B.d([new B.b(A.x("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bXH()),new B.b(A.x("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bXI()),new B.b(A.x("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bXJ()),new B.b(A.x("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bXU()),new B.b(A.x("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY4()),new B.b(A.x("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYf()),new B.b(A.x("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYq()),new B.b(A.x("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYr()),new B.b(A.x(y.a),new A.bYs()),new B.b(A.x("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bYt()),new B.b(A.x("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYu()),new B.b(A.x("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXK()),new B.b(A.x("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXL()),new B.b(A.x("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bXM()),new B.b(A.x("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXN()),new B.b(A.x("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXO()),new B.b(A.x("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXP()),new B.b(A.x("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bXQ()),new B.b(A.x("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bXR()),new B.b(A.x("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXS()),new B.b(A.x("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXT()),new B.b(A.x("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bXV()),new B.b(A.x("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXW()),new B.b(A.x("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bXX()),new B.b(A.x("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXY()),new B.b(A.x("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXZ()),new B.b(A.x("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY_()),new B.b(A.x("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY0()),new B.b(A.x("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY1()),new B.b(A.x("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY2()),new B.b(A.x("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY3()),new B.b(A.x("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY5()),new B.b(A.x("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bY6()),new B.b(A.x("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY7()),new B.b(A.x("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY8()),new B.b(A.x("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY9()),new B.b(A.x("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bYa()),new B.b(A.x("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bYb()),new B.b(A.x("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bYc()),new B.b(A.x("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bYd()),new B.b(A.x("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bYe()),new B.b(A.x("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYg()),new B.b(A.x("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bYh()),new B.b(A.x("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bYi()),new B.b(A.x("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYj()),new B.b(A.x("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bYk()),new B.b(A.x("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bYl()),new B.b(A.x("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bYm()),new B.b(A.x("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYn()),new B.b(A.x("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bYo()),new B.b(A.x("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bYp())],B.a3("G<+(d0,j(e0))>")))
w($,"eVc","dLb",()=>A.x("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eUY","dL0",()=>A.x("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eUX","dL_",()=>A.x("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eV1","dL3",()=>A.x("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eV8","db0",()=>A.x("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eV2","dL4",()=>A.x("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eUZ","dL1",()=>A.x("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eUV","dKZ",()=>A.x(y.a))
w($,"eV9","d0v",()=>A.x("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eUT","dKX",()=>A.x("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eVk","dLi",()=>C.a.i1(C.c.bZ("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.c("\\s+",!0,!1,!1)),new A.bZT()).jf(0))
w($,"eVg","dLe",()=>A.x("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eVf","dLd",()=>A.x("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eVm","dLk",()=>A.x("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eVj","dLh",()=>A.x("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eVi","dLg",()=>A.x("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eVh","dLf",()=>A.x("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eVl","dLj",()=>A.x("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eVY","dLW",()=>A.x("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eY7","dNX",()=>A.x("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eVJ","dLH",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWt","dMp",()=>A.x("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eYW","dOJ",()=>A.x("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eVV","dLT",()=>A.x("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eWQ","dMK",()=>A.x("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eXp","dNg",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eYj","dO7",()=>A.x("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eYi","dO6",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eVD","dLB",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eWE","dMz",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eZ3","dOR",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eYL","dOz",()=>A.x("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eW8","dM5",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eVZ","dLX",()=>A.x("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eX4","db7",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eY4","dNU",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZ6","dOU",()=>A.x("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eY8","dNY",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXb","dN3",()=>A.x("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eZi","dP5",()=>A.x("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eYY","dOL",()=>A.x("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXE","dNt",()=>A.x("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eW2","dM0",()=>A.x("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eW5","dM3",()=>A.x("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eWu","dMq",()=>A.x("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eYH","dOv",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eYg","dO4",()=>A.x("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eYh","dO5",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eWg","dMd",()=>A.x("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eXm","dNe",()=>A.x("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eWU","dMO",()=>A.x("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eWm","dMj",()=>A.x("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eYm","dOa",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eXW","dNL",()=>A.x("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eZj","dP6",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eZh","dP4",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eWb","dM8",()=>A.x("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eWX","dMR",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eYT","dOG",()=>A.x("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eXi","dNa",()=>A.x("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eWe","dMb",()=>A.x("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eVw","dLu",()=>A.x("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVW","dLU",()=>A.x("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWG","dMB",()=>A.x("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eYy","dOm",()=>A.x(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eYt","dOh",()=>A.x("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eWi","dMf",()=>A.x("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eX6","dMZ",()=>A.x("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eZf","dP2",()=>A.x("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eVA","dLy",()=>A.x("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eY5","dNV",()=>A.x("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eXv","dNl",()=>A.x("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eX0","dMV",()=>A.x("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eVM","dLK",()=>A.x("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eYz","dOn",()=>A.x("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eXy","dNo",()=>A.x("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eZa","dOY",()=>A.x("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eXd","dN5",()=>A.x("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXa","dN2",()=>A.x("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eYP","dOD",()=>A.x("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eZm","dP9",()=>A.x("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eY3","dNT",()=>A.x("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eX2","dMW",()=>A.x("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eW3","dM1",()=>A.x("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eWS","dMM",()=>A.x("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eXT","dNI",()=>A.x("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eY_","dNP",()=>A.x("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eYr","dOf",()=>A.x("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eWp","dMl",()=>A.x("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eXt","dNk",()=>A.x("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eWP","dMJ",()=>A.x("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eYO","dOC",()=>A.x("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eZe","dP1",()=>A.x("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eZd","dP0",()=>A.x("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eVK","dLI",()=>A.x("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eWY","dMS",()=>A.x("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eX5","dMY",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.d([new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.b(A.x("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.b(A.x("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eWV","dMP",()=>A.x("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eWT","dMN",()=>A.x("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eXn","db8",()=>B.d([A.x("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.x("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.x("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.x("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.x("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.x("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.x("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.x("\\b\\d (?:nil|to nothing|all)\\W*$"),A.x("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.x("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.x("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.x("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.x("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.x("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.x("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.x("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.x("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.x("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.x("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.x("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.x("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.x("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.x("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.x("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.x("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.x("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.x("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.x("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.x("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.x("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.x("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a3("G<d0>")))
w($,"eVR","dLP",()=>B.d([A.x("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.x("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.x("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.x("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.x("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.x("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.x("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.x("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.x("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.x("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a3("G<d0>")))
w($,"eWR","dML",()=>A.x("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eXI","dNx",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eY2","dNS",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eZc","dP_",()=>A.x("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eXV","dNK",()=>A.x("\\b(?:each|per|a head|apiece)\\b"))
w($,"eWz","dMu",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXl","dNd",()=>A.x("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eVs","dLq",()=>A.x("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eX7","dN_",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eYU","dOH",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eY9","dNZ",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eZ4","dOS",()=>A.x("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZo","dPb",()=>A.x("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eZn","dPa",()=>A.x("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eZg","dP3",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eZk","dP7",()=>A.x("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYu","dOi",()=>A.x("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eYE","dOs",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eWL","dMF",()=>A.x("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eYv","dOj",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eWx","db4",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eWs","dMo",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eW1","dM_",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eXg","dN8",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYG","dOu",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZ5","dOT",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYR","dOE",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eZ9","dOX",()=>A.x("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eW9","dM6",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eW6","dM4",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZb","dOZ",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eVp","dLn",()=>A.x("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eXe","dN6",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXf","dN7",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eYI","dOw",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eXc","dN4",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eVt","dLr",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eYD","dOr",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eXK","dNz",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eYc","dbb",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYa","dO_",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eYw","dOk",()=>A.x("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eY0","dNQ",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eY6","dNW",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eYM","dOA",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eXk","dNc",()=>A.x("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eXG","dNv",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eXD","dNs",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eYd","dO1",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWl","dMi",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eXU","dNJ",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVn","dLl",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eVv","dLt",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWW","dMQ",()=>A.x("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eVX","dLV",()=>A.x("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eVz","dLx",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eWA","dMv",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eYn","dOb",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWK","db5",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYQ","dbc",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eVE","dLC",()=>A.x("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eVB","dLz",()=>A.x("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eWZ","dMT",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eWn","db3",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eXo","dNf",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eVI","dLG",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eZ2","dOQ",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eYN","dOB",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZ1","dOP",()=>A.x("^(?:electric|gas|heating|power|energy)"))
w($,"eVu","dLs",()=>A.x("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWq","dMm",()=>A.x("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eXu","db9",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZ7","dOV",()=>A.x("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVF","dLD",()=>A.x("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eXq","dNh",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eWk","dMh",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eWo","dMk",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eZ8","dOW",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eXs","dNj",()=>A.x("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eWM","dMG",()=>A.x("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eYk","dO8",()=>A.x("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eWa","dM7",()=>A.x("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eXY","dNN",()=>A.x("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eXB","dba",()=>A.x("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eX3","dMX",()=>A.x("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eVr","dLp",()=>A.x("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eVy","dLw",()=>A.x("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eXL","dNA",()=>A.x("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eWO","dMI",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eVx","dLv",()=>A.x("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eW7","db2",()=>A.x("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eYJ","dOx",()=>A.x("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eVN","dLL",()=>A.x("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eW_","dLY",()=>A.x("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eW0","dLZ",()=>A.x("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eY1","dNR",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eXQ","dNF",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eXO","dND",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXF","dNu",()=>A.x("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eWw","dMs",()=>A.x("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWy","dMt",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eZl","dP8",()=>A.x("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eXr","dNi",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eYC","dOq",()=>A.x("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eVo","dLm",()=>A.x("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eXC","dNr",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eVU","dLS",()=>A.x("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eW4","dM2",()=>A.x("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eYx","dOl",()=>A.x("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eXJ","dNy",()=>A.x("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eVq","dLo",()=>A.x("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eX9","dN1",()=>A.x("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eYF","dOt",()=>A.x("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eZ0","dOO",()=>A.x("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eXM","dNB",()=>A.x("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eWB","dMw",()=>A.x("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eYA","dOo",()=>A.x("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eVP","dLN",()=>A.x("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eWd","dMa",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eWf","dMc",()=>A.x("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eXh","dN9",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eYp","dOd",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eWF","dMA",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eVS","dLQ",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWj","dMg",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eVT","dLR",()=>A.x("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eYo","dOc",()=>A.x("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eYe","dO2",()=>A.x("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eYX","dOK",()=>A.x("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eZ_","dON",()=>A.x("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eXj","dNb",()=>A.x("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eX1","db6",()=>A.x("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eYb","dO0",()=>A.x("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eYS","dOF",()=>A.x("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eYf","dO3",()=>A.x("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVL","dLJ",()=>A.x("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWv","dMr",()=>A.x("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWD","dMy",()=>A.x("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eXR","dNG",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eXH","dNw",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eWc","dM9",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eYs","dOg",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eXX","dNM",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eXZ","dNO",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eVO","dLM",()=>A.x("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eWJ","dME",()=>A.x("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eXP","dNE",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eYq","dOe",()=>A.x("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWC","dMx",()=>A.x("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eVQ","dLO",()=>A.x("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYl","dO9",()=>A.x("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWH","dMC",()=>A.x("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eXS","dNH",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.d([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.emB,D.eIk,D.ezL,D.epQ,D.ekd,D.emK,D.etr,D.eOV,D.ezH,D.eD_,D.eQ6,D.eC9,D.eyu,D.epr,D.eBL,D.eyz,D.euR,D.ecR,D.eoz,D.eDR],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.b(A.x(q+o.a+"\\W*$"),o.b))}m.push(new B.b(A.x("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.b(A.x("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.b(A.x("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.b(A.x("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.b(A.x("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.b(A.x("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.b(A.x("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.b(A.x("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.b(A.x("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eYB","dOp",()=>A.x("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eWr","dMn",()=>A.x("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eWI","dMD",()=>A.x("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eXN","dNC",()=>A.x("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eXz","dNp",()=>A.x("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eXA","dNq",()=>A.x("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eXw","dNm",()=>A.x("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eWN","dMH",()=>A.x("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eYZ","dOM",()=>A.x("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eYK","dOy",()=>A.x("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eVH","dLF",()=>A.x("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eX_","dMU",()=>A.x("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eWh","dMe",()=>A.x("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eYV","dOI",()=>A.x("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eX8","dN0",()=>A.x("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eVC","dLA",()=>A.x("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eVG","dLE",()=>A.x("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eXx","dNn",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eZz","dPl",()=>A.x("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"f05","dbl",()=>A.x("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"f_9","dPT",()=>A.x("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"f_q","dbg",()=>A.x("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"f_g","dbf",()=>A.x("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eZT","d0w",()=>A.x("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"f0b","dQM",()=>A.x("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eZQ","dPB",()=>A.x("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"f_u","dQb",()=>A.x("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"f_V","dQz",()=>A.x("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"f0d","dQO",()=>A.x("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"f__","dbe",()=>A.x("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eZq","dPd",()=>A.x("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"f_G","dQl",()=>A.x("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"f_6","dPQ",()=>A.x("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eZR","dPC",()=>A.x("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"f_h","dQ_",()=>A.x("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"f_T","dQx",()=>A.x("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"f_b","dPV",()=>A.x("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"f_w","dbh",()=>A.x("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"f06","dQI",()=>A.x("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eZD","dPp",()=>A.x("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"f_4","dPO",()=>A.x("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"f_M","dQr",()=>A.x("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eZO","dPz",()=>A.x("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"f0g","dQR",()=>A.x("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eZB","dPn",()=>A.x("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"f_j","dQ1",()=>A.x("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eZH","dPt",()=>A.x("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f0i","dQT",()=>A.x("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eZZ","dPJ",()=>A.x("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eZP","dPA",()=>A.x("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"f_d","dPX",()=>A.x("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"f0m","dQX",()=>A.x("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f0l","dQW",()=>A.x("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"f_o","dQ6",()=>A.x("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"f_5","dPP",()=>A.x("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"f_0","dPK",()=>A.x("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"f04","dbk",()=>A.x("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"f_J","dQo",()=>A.x("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"f_v","dQc",()=>A.x("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"f_7","dPR",()=>A.x("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"f_R","dQv",()=>A.x("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eZU","dPE",()=>A.x("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"f0h","dQS",()=>A.x("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"f_x","dQd",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eZv","dPi",()=>A.x("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f_f","dPZ",()=>A.x("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eZX","dPH",()=>A.x("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eZF","dPr",()=>A.x("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"f_y","dQe",()=>A.x("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eZp","dPc",()=>A.x("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"f0c","dQN",()=>A.x("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f_I","dQn",()=>A.x("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"f_r","dQ8",()=>A.x("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"f_k","dQ2",()=>A.x("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f_Z","dQD",()=>A.x("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"f0e","dQP",()=>A.x("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"f02","dbj",()=>A.x("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"f_n","dQ5",()=>A.x("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eZC","dPo",()=>A.x("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eZE","dPq",()=>A.x("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"f_S","dQw",()=>A.x("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"f_E","dQj",()=>A.x("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"f_D","dQi",()=>A.x("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eZY","dPI",()=>A.x("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"f_W","dQA",()=>B.d([A.x("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.x("\\d # (?:a|per) head\\W*$"),A.x("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.x("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.x("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.x("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.x("\\bfound .* in # my "),A.x("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.x("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.x("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.x("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.x("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.x("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.x("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\bice # cream\\b|^\\W*paid # with \\d"),A.x("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\b(?:first|second|third) class # ticket\\b"),A.x("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.x("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.x("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.x("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.x("\\bless than # (?:usual|normal|before)\\W*$"),A.x("\\bblack # friday\\b"),A.x("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.x("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.x("^\\W*size \\d+ # [a-z]"),A.x("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.x("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.x("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.x("\\blast (?:night|week|weekend)'?s # [a-z]"),A.x("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.x("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.x("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.x("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.x("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.x("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\bthe day after # tomorrow\\b"),A.x("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\bnew category for # (?:it|that|this|them)\\W*$"),A.x("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.x("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.x("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.x("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.x("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.x("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.x("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.x("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.x("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.x("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.x("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.x("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.x("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.x("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.x("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.x("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.x("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.x("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.x("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.x("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.x("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.x("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.x("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.x("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.x("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.x("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.x("^\\W*half (?:of )?(?:the )?# "),A.x("\\bcategory for # (?:it|that)\\W*$"),A.x("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.x("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.x("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.x("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a3("G<d0>")))
w($,"f_C","dQh",()=>A.x("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eZW","dPG",()=>A.x("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"f01","dQG",()=>A.x("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f_3","dPN",()=>A.x("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"f_X","dQB",()=>A.x("^\\W*\\d+ [a-z]+\\W*$"))
w($,"f_p","dQ7",()=>A.x("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"f0f","dQQ",()=>A.x("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eZN","dPy",()=>A.x("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eZA","dPm",()=>A.x("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eZV","dPF",()=>A.x("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"f_z","dQf",()=>A.x("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"f03","dQH",()=>A.x("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"f_1","dPL",()=>A.x("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"f_2","dPM",()=>A.x("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eZG","dPs",()=>A.x("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f_8","dPS",()=>A.x("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"f_F","dQk",()=>A.x("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"f_t","dQa",()=>A.x("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"f_e","dPY",()=>A.x("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"f_c","dPW",()=>A.x("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f_i","dQ0",()=>A.x("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"f08","dQK",()=>A.x("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"f_Y","dQC",()=>A.x("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eZu","dPh",()=>A.x("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"f_P","dbi",()=>A.x("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"f_U","dQy",()=>A.x("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eZx","dPj",()=>A.x("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"f_N","dQs",()=>A.x("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eZM","a4l",()=>B.c("\\d",!0,!1,!1))
w($,"f09","dQL",()=>A.x("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eZI","dPu",()=>A.x("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eZw","dbd",()=>A.x("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"f_m","dQ4",()=>A.x("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"f0a","dbm",()=>A.x("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eZt","dPg",()=>A.x("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f00","dQF",()=>A.x("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"f0_","dQE",()=>A.x("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eZy","dPk",()=>A.x("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"f_H","dQm",()=>A.x("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"f_B","d0x",()=>A.x("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eZL","dPx",()=>A.x("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"f_O","dQt",()=>A.x("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eZs","dPf",()=>A.x("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eZr","dPe",()=>A.x("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"f_Q","dQu",()=>A.x("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"f07","dQJ",()=>A.x("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"f_A","dQg",()=>A.x("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"f_l","dQ3",()=>A.x("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eZS","dPD",()=>A.x("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"f0k","dQV",()=>A.x("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"f0j","dQU",()=>A.x("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eZJ","dPv",()=>A.x("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eZK","dPw",()=>A.x("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"f_L","dQq",()=>A.x("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"f_a","dPU",()=>A.x("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"f_s","dQ9",()=>A.x("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"f_K","dQp",()=>A.x("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"f0S","azx",()=>A.x("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"f13","dRu",()=>A.x("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"f0W","dRn",()=>A.x("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"f0R","dRj",()=>A.x("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"f0U","dRl",()=>A.x("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"f0X","dRo",()=>A.x("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"f0Y","dRp",()=>A.x("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"f12","dRt",()=>A.x("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"f11","dRs",()=>A.x("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"f0Z","dRq",()=>A.x("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"f0V","dRm",()=>A.x("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"f14","dRv",()=>A.x("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"f1_","dbp",()=>A.x("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"f10","dRr",()=>A.x("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"f0T","dRk",()=>A.x("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"ewm","qa",()=>B.c("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1,!1))
w($,"exl","az4",()=>B.c("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1,!1))
w($,"exd","drZ",()=>B.c("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1,!1))
w($,"ewK","drB",()=>B.c("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1,!1))
w($,"exm","ds4",()=>B.c("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1,!1))
w($,"ex8","drU",()=>B.c("^\\W*\\d{1,3}\\W*$",!0,!1,!1))
w($,"ewz","drr",()=>B.c("(?:^|\\s)\\d{1,3}$",!0,!1,!1))
w($,"exc","drY",()=>B.c("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1,!1))
w($,"ewx","d8r",()=>B.c("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1,!1))
w($,"ex_","drO",()=>B.c("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1,!1))
w($,"ex3","drR",()=>B.c("^\\W*percent\\b",!1,!1,!1))
w($,"ewM","drD",()=>B.c("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1,!1))
w($,"ewH","dry",()=>B.c("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1,!1))
w($,"ewN","drE",()=>B.c("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1,!1))
w($,"ewu","drp",()=>B.c("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1,!1))
w($,"eww","drq",()=>B.c("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1,!1))
w($,"ewZ","drN",()=>B.c("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1,!1))
w($,"ewC","dru",()=>B.c("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1,!1))
w($,"ewO","d8t",()=>B.c("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1,!1))
w($,"exb","drX",()=>B.c("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1,!1))
w($,"ex1","a3W",()=>B.c("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1,!1))
w($,"exf","ds_",()=>B.c("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1,!1))
w($,"ewX","drL",()=>B.c("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1,!1))
w($,"exg","ds0",()=>B.c("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1,!1))
w($,"ex5","drS",()=>B.c("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1,!1))
w($,"ex2","drQ",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1,!1))
w($,"ewv","d8q",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1,!1))
w($,"ewD","drv",()=>B.c("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1,!1))
w($,"ewA","drs",()=>B.c("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1,!1))
w($,"ewn","d_E",()=>B.c("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1,!1))
w($,"exi","ds2",()=>B.c("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1,!1))
w($,"ewk","drj",()=>B.c("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"ewG","drx",()=>B.c("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"exk","ds3",()=>B.c("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1,!1))
w($,"ewJ","drA",()=>B.c("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1,!1))
w($,"ewI","drz",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1,!1))
w($,"exh","ds1",()=>B.c("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1,!1))
w($,"ewj","d8o",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1,!1))
w($,"ewU","d_F",()=>B.c("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1,!1))
w($,"ewT","drJ",()=>B.c("^\\W*(?:(?:a|an|another) )?"+$.d_F().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1,!1))
w($,"ewS","drI",()=>B.c($.d_F().a+"\\W*$",!1,!1,!1))
w($,"ex9","drV",()=>A.x("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"ewF","drw",()=>A.x("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"exe","d8w",()=>A.x("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"ewP","drF",()=>A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"ewo","drl",()=>A.x("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"ex4","d8u",()=>A.x("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"exj","d_H",()=>A.x("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"exa","drW",()=>A.x("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"ex6","drT",()=>A.x("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"ewY","drM",()=>A.x("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"ewB","drt",()=>A.x("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"ewl","drk",()=>A.x("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"ewQ","drG",()=>A.x("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"ewW","drK",()=>A.x("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"ewV","d_G",()=>A.x("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"ewE","d8s",()=>A.x("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"ewR","drH",()=>B.c("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1,!1))
w($,"ewp","drm",()=>B.c("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1,!1))
w($,"ex0","drP",()=>B.c("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1,!1))
w($,"ews","d8p",()=>B.c("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1,!1))
w($,"ewr","drn",()=>B.c("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1,!1))
w($,"ewy","lq",()=>B.c("\\d",!0,!1,!1))
w($,"ewq","az3",()=>B.c("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1,!1))
w($,"ewt","dro",()=>B.c("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1,!1))
w($,"ewL","drC",()=>B.c("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1,!1))
w($,"ex7","d8v",()=>B.c("^(?:split|share|shared|halve|half|each)\\b",!1,!1,!1))
w($,"f8K","a4p",()=>B.c("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1,!1))
w($,"f3m","d0C",()=>B.c("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1,!1))
w($,"fbh","e_f",()=>B.c("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1,!1))
w($,"fh4","FT",()=>new A.cI5().$0())
w($,"fh1","e48",()=>{var v=$.FT().gck()
return v.ca(v,0,new A.cHY(),x.S)})
w($,"fh2","e49",()=>{var v,u,t=B.D(B.a3("d0"),x.N)
for(v=D.dOU.gds(),v=v.ga1(v);v.q();){u=v.gE()
t.m(0,B.c("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1,!1),u.b)}return t})
w($,"fgZ","e46",()=>H.d6N("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"fh_","jf",()=>H.d6N("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"fh0","e47",()=>B.c("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1,!1))
w($,"fh3","e4a",()=>B.c("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1,!1))
w($,"fh6","dcH",()=>{var v,u="kr",t=x.N
t=B.is($.dck(),t,t)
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
t.A(0,E.dC("USD",B.d(["american"],v),F.ek,C.bu))
t.A(0,E.dC("AUD",B.d(["australian","aussie"],v),F.ek,C.bu))
t.A(0,E.dC("CAD",B.d(["canadian"],v),F.ek,C.bu))
t.A(0,E.dC("HKD",B.d(["hong kong"],v),F.ek,C.bu))
t.A(0,E.dC("NZD",B.d(["new zealand","kiwi"],v),F.ek,C.bu))
t.A(0,E.dC("SGD",B.d(["singapore"],v),F.ek,C.bu))
t.A(0,E.dC("CZK",B.d(["czech"],v),B.d(["crowns","koruna"],v),C.bu))
t.A(0,E.dC("DKK",B.d(["danish"],v),B.d(["crowns","kroner","krone"],v),C.bu))
t.A(0,E.dC("NOK",B.d(["norwegian"],v),B.d(["crowns","kroner","krone"],v),C.bu))
t.A(0,E.dC("SEK",B.d(["swedish"],v),B.d(["crowns","kronor","krona"],v),C.bu))
t.A(0,E.dC("ISK",B.d(["icelandic"],v),B.d(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bu))
t.A(0,E.dC("PLN",B.d(["polish"],v),B.d(["zloty","zlotys","z\u0142oty"],v),C.bu))
t.A(0,E.dC("BRL",B.d(["brazilian"],v),B.d(["real","reais","reals"],v),C.bu))
t.A(0,E.dC("CNY",B.d(["chinese"],v),B.d(["yuan"],v),C.bu))
t.A(0,E.dC("HUF",B.d(["hungarian"],v),B.d(["forint","forints"],v),C.bu))
t.A(0,E.dC("IDR",B.d(["indonesian"],v),B.d(["rupiah","rupiahs"],v),C.bu))
t.A(0,E.dC("ILS",B.d(["israeli"],v),B.d(["shekel","shekels"],v),C.bu))
t.A(0,E.dC("INR",B.d(["indian"],v),B.d(["rupee","rupees"],v),C.bu))
t.A(0,E.dC("JPY",B.d(["japanese"],v),B.d(["yen"],v),C.bu))
t.A(0,E.dC("KRW",B.d(["korean","south korean"],v),B.d(["won"],v),C.bu))
t.A(0,E.dC("MXN",B.d(["mexican"],v),B.d(["peso","pesos"],v),C.bu))
t.A(0,E.dC("PHP",B.d(["philippine","filipino"],v),B.d(["peso","pesos"],v),C.bu))
t.A(0,E.dC("MYR",B.d(["malaysian"],v),B.d(["ringgit","ringgits"],v),C.bu))
t.A(0,E.dC("RON",B.d(["romanian"],v),B.d(["lei","leu"],v),C.bu))
t.A(0,E.dC("THB",B.d(["thai"],v),B.d(["baht"],v),C.bu))
t.A(0,E.dC("TRY",B.d(["turkish"],v),B.d(["lira","liras"],v),C.bu))
t.A(0,E.dC("ZAR",B.d(["south african"],v),B.d(["rand"],v),C.bu))
t.m(0,"euro","EUR")
t.m(0,"euros","EUR")
t.m(0,"\u20ac","EUR")
return t})})()};
(a=>{a["qy57ttileok87A1x9liqJNUME+M="]=a.current})($__dart_deferred_initializers__);