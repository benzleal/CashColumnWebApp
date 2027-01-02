((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
At(d){var w,v,u,t=B.c("^\\d+",!0,!1,!1).p(d),s=d.split(" ")
if(s.length===2){w=B.ar(s[0],null)
v=D.Y4.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.Y4.h(0,d)
else{w=t.b[0]
w.toString
u=B.ar(w,null)}return u!=null&&u>=1&&u<=31?u:null},
ry(d,e,f){var w=B.a9(B.aj(d,e+1,0,0,0,0,0))
return B.aj(d,e,f>w?w:f,0,0,0,0)},
d7N(d,e){var w=B.aj(B.C(d),B.I(d),B.a9(d),0,0,0,0),v=A.ry(B.C(d),B.I(d),e)
return v.dB(w)?A.ry(B.C(d),B.I(d)+1,e):v},
eqV(d,e){var w,v,u,t=B.c("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.azY()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).p(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.aj(B.ar(w,null),12,31,0,0,0,0)}v=D.hp.h(0,w[1])
v.toString
w=w[2]
u=B.b2(w==null?"":w,null)
if(u==null)u=v<B.I(e)?B.C(e)+1:B.C(e)
return B.aj(u,v+1,0,0,0,0,0)},
a3N(d,e,f){var w,v,u,t,s=B.aj(B.C(e),B.I(e),B.a9(e),0,0,0,0)
A.enD(d,s)
w=new A.cI7(s)
v=new A.cIy()
d.bY(B.c("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1,!1),new A.cI8(v))
d.bY(B.c("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1,!1),new A.cI9(v))
d.bY(B.c("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1,!1),new A.cIa(v))
d.bY(B.c("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1,!1),new A.cIl(v,w,s))
d.bY(B.c("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1,!1),new A.cIo(s,v))
d.bY(B.c("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1,!1),new A.cIp(v,w,s))
d.bY(B.c("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1,!1),new A.cIq(v,s))
d.bY(B.c("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1,!1),new A.cIr(v))
d.bY(B.c("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1,!1),new A.cIs(v))
d.bY(B.c("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1,!1),new A.cIt(v))
d.bY(B.c("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1,!1),new A.cIu(v,s))
d.bY(B.c("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1,!1),new A.cIb(s,v))
d.bY(B.c("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1,!1),new A.cIc(v))
d.bY(B.c("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1,!1),new A.cId(v))
if(!C.a.u(d.a,new A.cIe())){u=new A.cIx(d)
d.bY(B.c("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1,!1),new A.cIf(u,v,w,s))
d.bY(B.c("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.azY()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1,!1),new A.cIg(s,w,u,v))}d.bY(B.c("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1,!1),new A.cIh(v))
d.bY(B.c("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1,!1),new A.cIi(s,v))
u=new A.cIv(w,s,v)
t=$.azY()
d.bY(B.c("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cIj(u))
d.bY(B.c("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cIk(u))
d.bY(B.c("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1,!1),new A.cIm(u))
d.bY(B.c("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1,!1),new A.cIn(s,v,w))},
enD(d,e){var w,v=new A.cCD(e),u=new A.cCN(e),t=new A.cCT(e)
d.bY(B.c("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1,!1),new A.cAZ())
w=new A.cCu(v,e)
d.bY(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cB_(w))
d.bY(B.c("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cB0(w))
d.bY(B.c("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cBb(w))
d.bY(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1,!1),new A.cBm(w))
d.bY(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1),new A.cBx(w))
w=$.azY()
d.bY(B.c("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1,!1),new A.cBI(v,t))
d.bY(B.c("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1,!1),new A.cBT(v,t))
d.bY(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1,!1),new A.cC3(v,u))
d.bY(B.c("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1,!1),new A.cCe(v,u))
d.bY(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.cCo(v,new A.cCM()))
D.dRG.aQ(0,new A.cB1(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bY(B.c("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cB2(e))
d.bY(B.c("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1,!1),new A.cB3())
v=new A.cCp()
d.bY(B.c("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cB4(e,v))
d.bY(B.c("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1,!1),new A.cB5(v))
d.bY(B.c("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1,!1),new A.cB6(e,v))},
cI7:function cI7(d){this.a=d},
cIy:function cIy(){},
cIz:function cIz(){},
cI8:function cI8(d){this.a=d},
cI9:function cI9(d){this.a=d},
cIa:function cIa(d){this.a=d},
cIl:function cIl(d,e,f){this.a=d
this.b=e
this.c=f},
cIo:function cIo(d,e){this.a=d
this.b=e},
cIp:function cIp(d,e,f){this.a=d
this.b=e
this.c=f},
cIq:function cIq(d,e){this.a=d
this.b=e},
cIr:function cIr(d){this.a=d},
cIs:function cIs(d){this.a=d},
cIt:function cIt(d){this.a=d},
cIu:function cIu(d,e){this.a=d
this.b=e},
cIb:function cIb(d,e){this.a=d
this.b=e},
cIc:function cIc(d){this.a=d},
cId:function cId(d){this.a=d},
cIe:function cIe(){},
cIx:function cIx(d){this.a=d},
cIf:function cIf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cIg:function cIg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cIh:function cIh(d){this.a=d},
cIi:function cIi(d,e){this.a=d
this.b=e},
cIv:function cIv(d,e,f){this.a=d
this.b=e
this.c=f},
cIw:function cIw(d){this.a=d},
cIj:function cIj(d){this.a=d},
cIk:function cIk(d){this.a=d},
cIm:function cIm(d){this.a=d},
cIn:function cIn(d,e,f){this.a=d
this.b=e
this.c=f},
cCD:function cCD(d){this.a=d},
cCI:function cCI(){},
cCN:function cCN(d){this.a=d},
cCT:function cCT(d){this.a=d},
cAZ:function cAZ(){},
cAM:function cAM(){},
cCu:function cCu(d,e){this.a=d
this.b=e},
cB_:function cB_(d){this.a=d},
cB0:function cB0(d){this.a=d},
cBb:function cBb(d){this.a=d},
cBm:function cBm(d){this.a=d},
cBx:function cBx(d){this.a=d},
cBI:function cBI(d,e){this.a=d
this.b=e},
cBT:function cBT(d,e){this.a=d
this.b=e},
cC3:function cC3(d,e){this.a=d
this.b=e},
cCe:function cCe(d,e){this.a=d
this.b=e},
cCM:function cCM(){},
cCo:function cCo(d,e){this.a=d
this.b=e},
cB1:function cB1(d,e,f){this.a=d
this.b=e
this.c=f},
cAL:function cAL(d,e){this.a=d
this.b=e},
cB2:function cB2(d){this.a=d},
cB3:function cB3(){},
cAK:function cAK(){},
cCp:function cCp(){},
cB4:function cB4(d,e){this.a=d
this.b=e},
cB5:function cB5(d){this.a=d},
cB6:function cB6(d,e){this.a=d
this.b=e},
dnf(d){return new B.iA(A.elp(d),x.D)},
elp(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dnf(e,f,g){if(f===1){t.push(g)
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
N3(d){var w,v,u
for(w=new B.mI(A.dnf(d).a());w.q();){v=w.b
u=$.FZ().h(0,v)
if(u!=null)return u}return null},
dh(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.d([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.an){++w
continue}u=Math.min($.e4W(),v-w)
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
if(C.a.u(m,new A.cIB()))break A
l=B.r(m).i("am<1,j>")
k=new B.am(m,new A.cIC(),l).ac(0," ")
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
i=$.FZ().h(0,"birthday card")
i.toString
n=new A.qt(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.c("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.a.gD(m)
i=$.FZ().h(0,"superdrug")
i.toString
n=new A.qt(w,1,k,l.b,i)
break A}i=B.c("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.N3(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.N3(k)
if(f==null)break A
e=new B.am(m,new A.cID(),l).ac(0," ")
l=B.c("^(?:the|a|an|my|our)\\s+",!1,!1,!1)
n=new A.qt(w,u,k,B.h9(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.emH(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
emH(d,e){var w,v
if(d.a===D.an&&$.jf().j(0,d.c))return null
w=d.c
v=$.emP.cN(w,new A.cvQ(w))
return v==null?null:new A.qt(e,1,w,d.b,v)},
do_(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.do_(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.a9(d,v)===C.c.a9(e,v):C.c.a9(d,v)===C.c.a9(e,w)},
nI(d,e,f){return new A.EI(d,B.c("^(?:"+e+")$",!0,!1,!1),B.c("\\b(?:"+e+"|"+f+")",!0,!1,!1))},
d2Q(d){var w=B.D(d.toLowerCase(),"&","and"),v=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
return C.c.X(B.D(w,v," "))},
e8W(d){var w=d.length
return w>3&&C.c.bJ(d,"s")&&!C.c.bJ(d,"ss")?C.c.R(d,0,w-1):d},
y4(d){var w=C.c.c_(A.d2Q(d),B.c("\\s+",!0,!1,!1))
return new B.am(w,A.dpi(),B.r(w).i("am<1,j>")).ac(0," ")},
Hc(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.r(d).i("k<1>")
v=w.i("w.E")
u=B.y(new B.k(d,new A.aJc(),w),v)
t=B.y(new B.k(d,new A.aJd(),w),v)
w=new A.aJf()
v=new A.aJg()
if(t.length!==0){s=C.a.gD(t)
if(u.length===0)return s
r=A.dfx(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.a.gD(w)===B.a2(r.e.a)&&D.f_W.j(0,C.a.gD(w))||D.eZZ.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.dfx(u)
if(v.$1(r))v=C.a.u(u,w)||C.a.u(e,new A.aJe())
else v=!1
if(v){w=B.a2(new B.k(u,w,B.r(u).i("k<1>")))
return w==null?r:w}return r},
dfx(d){var w=B.r(d).i("k<1>"),v=new B.k(d,new A.aJ6(),w)
if(!v.gan(0))return v.gD(0)
w=B.a2(new B.k(d,new A.aJ7(),w))
return w==null?C.a.gD(d):w},
qt:function qt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cIB:function cIB(){},
cIC:function cIC(){},
cID:function cID(){},
cvQ:function cvQ(d){this.a=d},
EI:function EI(d,e,f){this.a=d
this.b=e
this.c=f},
aJ4:function aJ4(d){this.a=d
this.b=$},
aJ5:function aJ5(){},
aJh:function aJh(d){this.a=d},
aJi:function aJi(d){this.a=d},
aJj:function aJj(d){this.a=d},
aJ8:function aJ8(d,e){this.a=d
this.b=e},
aJ9:function aJ9(d){this.a=d},
aJa:function aJa(d){this.a=d},
aJb:function aJb(d){this.a=d},
aJc:function aJc(){},
aJd:function aJd(){},
aJf:function aJf(){},
aJg:function aJg(){},
aJe:function aJe(){},
aJ6:function aJ6(){},
aJ7:function aJ7(){},
eob(d){var w,v,u,t,s,r,q,p=d.h(0,2)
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
return p}}if(w<=12)t=$.dpg&&v<=12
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
dph(d){var w,v,u,t=null,s=B.aq(B.aq(d,$.e1E(),A.eqW(),t),$.e3i(),new A.cIF(),t),r=$.dTH(),q=B.aq(B.aq(B.aq(B.D(s,r,"a hundred"),$.dWH(),new A.cIG(),t),$.dZi(),new A.cIH(),t),$.dZO(),new A.cII(),t)
for(s=$.dSV(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.D(q,v.a,v.b)}for(s=$.e0b(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.aq(q,u.a,new A.cIJ(v),t)}return q},
cIF:function cIF(){},
cIG:function cIG(){},
cIH:function cIH(){},
cII:function cII(){},
cIJ:function cIJ(d){this.a=d},
d2R(d){var w=J.NH(d)
C.a.cc(w,new A.aJl())
return new B.am(w,B.ayB(),B.r(w).i("am<1,j>")).ac(0,"|")},
y5(d){return B.c(d,!1,!1,!1)},
d2S(d){var w=B.c("\\s+",!0,!1,!1),v=B.D(d.toLowerCase(),w," ")
w=D.A5.h(0,v)
return w==null?$.azi().h(0,v):w},
dfA(d){var w,v,u
if(d==null)return null
w=C.c.c_(d.toLowerCase(),B.c("[\\s-]",!0,!1,!1))
v=D.qP.h(0,C.a.gD(w))
v.toString
if(w.length<2)return v
u=D.qP.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
dfy(d){var w=B.dl(C.c.F(B.D(d,",","")," ","."))
return C.h.a6((w==null?0:w)*100)},
e8Y(d){var w,v,u,t=$.drY().p(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.FK(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.d2S(v)
v.toString
u=B.c("\\b(?:all|both|every)",!1,!1,!1)
w=w[1]
w.toString
return new B.a_f(u.b.test(w),v)},
dfz(d,e){var w=C.e.S(d,100)===0&&!E.d7F(E.xm(e).a)?0:2
return C.h.av(d/100,w)+" dollars"},
e8Z(d){var w,v,u,t=null,s={},r=B.d([],x.f),q=B.aq(d,$.ds3(),new A.aJs(),t)
s.a=q
q=B.aq(q,$.drZ(),new A.aJt(),t)
s.a=q
w=new A.aJz(r)
q=B.aq(B.aq(q,$.d95(),new A.aJu(w),t),$.drX(),new A.aJv(w),t)
s.a=q
q=B.aq(q,$.d96(),new A.aJw(s,r),t)
s.a=q
q=B.aq(q,$.ds_(),new A.aJx(r),t)
s.a=q
v=$.ds0().p(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.FK(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.d2S(u)
u.toString
r.push(new B.b(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.a.aS(r,new A.aJy()))return t
return new A.aJk(s.a,r)},
e8X(d,e){var w,v,u,t,s,r,q,p,o,n,m
for(w=e.a,v=x.a,u=B.bh(w,0,v),t=J.an(u.a),u=u.b,s=new B.bP(t,u);s.q();){r=s.c
r=r>=0?new B.b(u+r,t.gE()):B.a4(B.aY())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.d([],x.m)
for(v=B.bh(d,0,v),t=J.an(v.a),v=v.b,s=new B.bP(t,v);s.q();){r=s.c
r=r>=0?new B.b(v+r,t.gE()):B.a4(B.aY())
q=r.a
o=r.b
r=o.ch
if(r!=null&&q<w.length&&Math.abs(w[q].a)<Math.abs(o.a))u.push(new B.b(r,Math.abs(o.a)-Math.abs(w[q].a)))}if(u.length!==1)return
w=e.b
v=B.r(w).i("k<1>")
n=B.y(new B.k(w,new A.aJn(),v),v.i("w.E"))
if(C.a.ca(n,0,new A.aJo(),x.S)===C.a.gZ(u).b)for(w=n.length,m=0;m<n.length;n.length===w||(0,B.p)(n),++m)n[m].ch=C.a.gZ(u).a},
aJk:function aJk(d,e){this.a=d
this.b=e},
aJl:function aJl(){},
aJs:function aJs(){},
aJt:function aJt(){},
aJz:function aJz(d){this.a=d},
aJu:function aJu(d){this.a=d},
aJv:function aJv(d){this.a=d},
aJw:function aJw(d,e){this.a=d
this.b=e},
aJx:function aJx(d){this.a=d},
aJy:function aJy(){},
aJp:function aJp(d){this.a=d},
aJq:function aJq(d){this.a=d},
aJr:function aJr(){},
aJm:function aJm(d){this.a=d},
aJn:function aJn(){},
aJo:function aJo(){},
Af(d,e,f,g){return new A.asQ(d,e,f,g,B.d([],x.R),B.K(x.a))},
Ag(d){return B.c(d,!1,!1,!1)},
ei5(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a4||u===D.c2||v.c==="and")return!1
if(u===D.an){v=$.jf().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
d6b(d){return C.c.X(new B.am(B.d(d.b.split(" "),x.s),new A.c9P(),x.C).ac(0," "))},
ML(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.K(x.N)
if(s.length!==0)r.B(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.jf().j(0,t))r.B(0,t)}w=d.y
if(w!=null)r.B(0,w.toLowerCase())
return r},
egB(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bY(B.c("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1,!1),new A.bLd())
w=B.c("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1,!1).p(c5.gc3())
if(w!=null){v=c4.b
u=B.aE(new B.k(v,new A.bLe(w),B.r(v).i("k<1>")))
if(u!=null){u.e=!0
c4.r.B(0,u)
return!0}}v=c4.b
t=B.r(v).i("k<1>")
s=B.y(new B.k(v,new A.bLf(),t),t.i("w.E"))
if(s.length===0)return!1
A.egD(c4,c5,s)
t=c5.gc3()
r=B.c(" [.,](?= |$)",!0,!1,!1)
q=C.c.X(C.c.F(B.D(t,r,""),$.dbB(),""))
t=c5.a
r=B.r(t).i("k<1>")
p=B.y(new B.k(t,new A.bLq(),r),r.i("w.E"))
t=B.r(s).i("k<1>")
o=B.aE(new B.k(s,new A.bLy(),t))
if(o==null)o=C.a.gG(s)
r=c5.a
n=new A.zV(c4,v,r,"!!",!1)
m=new A.bLG(n)
l=new A.bLF(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.a.gG(r).a===D.an){r=B.c("\\$?\\d+ (?:too|also|as well)$",!0,!1,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.d([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.an)r.push(g)}f=c4.a.pA(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dh(c5.a).length!==0
else r=!0
else r=!1
if(r){v=c5.a
e=B.d(v.slice(0),B.r(v))
e.pop()
C.a.cK(e,new A.bLz())
c4.aad(e)
for(v=c4.f,t=v.length,h=0;h<t;++h){u=v[h]
u.z=k
u.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.c("^(?:make|split|turn|divide)\\b",!0,!1,!1)
r=r.b.test(q)}if(r){d=c4.fp(p[p.length-2],n.mE(o))
a0=c4.fp(C.a.gG(p),n.mE(o))
if(d+a0===Math.abs(o.a)){u=o.aZ()
u.db=null
u.bv(a0)
c4.f.push(u)
return l.$2(B.d([o],x.R),new A.bLA(d))}}if(A.egA(c4,c5.gc3(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.egC(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.c("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1,!1)
if(r.b.test(q)){r=B.c("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.a.gZ(p)
a2=new A.bLH(c4,a1,n)
t=B.c("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=B.c("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bLB(a2))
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
return l.$2(B.d([o],x.R),new A.bLC(a3,a4,a5))}t=B.c("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fp(a1,D.cu)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bLD(a4))}t=B.c("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fp(a1,D.cu)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bLE(a4))}if(B.c("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1,!1).p(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.a.mg(c5.a,new A.bLg())
a7=n.a_t("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.A(0,a7.a)
v=B.d([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){u=t[h]
u.c=i?j:j[0].toUpperCase()+C.c.a9(j,1)
if(u.b==null)u.b=o.b
v.push(u)}C.a.A(c4.f,v)
return!0}}a8=c4.fp(a1,D.cu)
t=B.c("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bLh(a8))
t=B.c("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1,!1)
if(t.b.test(q))return!0
t=B.c("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fp(a1,D.cu)
return l.$2(B.d([o],x.R),new A.bLi(a4))}t=B.c("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bLj(a2))
t=B.c("^(?:times|x) \\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bLk(a1))
t=B.c("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1,!1)
if(t.b.test(q)&&c4.fp(a1,D.cu)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bLl(c4,a1))
a9=B.c("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1,!1).p(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){v=a9.b[2]
v.toString
b0=B.ar(v,c3)
v=B.c("minus|less",!0,!1,!1)
v=v.b.test(q)
return l.$2(B.d([o],x.R),new A.bLm(b0,!v,q))}b1=B.c("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1,!1).p(q)
if(b1!=null){v=b1.b
t=v[1]
t.toString
a9=B.ar(t,c3)
v=m.$1(C.c.R(q,0,v.index))
return l.$2(B.d([v==null?o:v],x.R),new A.bLn(a9))}b2=B.c("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1,!1).p(q)
if(b2!=null){v=b2.b[1]
v.toString
b0=B.ar(v,c3)
return l.$2(B.d([o],x.R),new A.bLo(b0))}t=B.c("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1,!1)
if(t.b.test(q)){u=m.$1(q)
return l.$2(B.d([u==null?o:u],x.R),new A.bLp(a2))}t=B.c("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bLr(a4))}b3=B.c("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1,!1).p(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bLI().$1(r))u=o
else{t=t[1]
t.toString
u=m.$1(t)}a4=c4.fp(a1,D.cu)
if(u!=null&&a4<Math.abs(u.a))return l.$2(B.d([u],x.R),new A.bLs(a4))}t=B.c("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1,!1)
r=n.tb(q)
r=r==null?c3:r.b
if(t.p(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.ML(t)
r=B.d([a1,D.aqq,D.aqn],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.an){b6=g.c
if(!b4.j(0,b6)){b5=B.c("^(?:also|includ|contain|has|had)",!0,!1,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zV(c4,v,r,"",!1).a_t(new A.qr(r).gc3(),t)
if(a7!=null){c4.r.A(0,a7.a)
C.a.A(c4.f,a7.b)
return!0}}return!1}r=B.c("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1,!1)
b7=r.b.test(q)
if(b7){u=B.aE(new B.k(s,new A.bLt(c4,p,n),t))
if(u!=null)return l.$2(B.d([u],x.R),new A.bLu(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){u=B.aE(new B.k(s,new A.bLv(p),t))
if(u!=null)return l.$2(B.d([u],x.R),new A.bLw(p))}t=s.length
r=p.length
if(t===r){b8=B.E(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.a.bn(c5.a,a1)
t=new A.qr(C.a.b6(c5.a,b9,c0)).gc3()
j=B.c("(?:^| )[.,](?= |$)",!0,!1,!1)
t=B.D(t,j,"")
j=$.dbB()
c1=C.c.X(B.h9(t,j,"",0))
c2=new A.zV(c4,v,c5.a,"!!",!1).tb(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.c("^ref(?: (?:was|is|were))?$",!0,!1,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.l(0,C.a.gZ(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
v=b8.$ti.i("bd<1>")
v=B.y(new B.bd(b8,v),v.i("w.E"))
return l.$2(v,new A.bLx(c4,b8,n))}return!1},
egD(d,e,f){var w,v,u,t,s,r,q,p=new A.bM9(f)
e.bY(B.c("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1,!1),new A.bM1(d,p))
e.bY(B.c("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1,!1),new A.bM2(d,p))
w=B.r(f).i("k<1>")
v=B.y(new B.k(f,new A.bM3(),w),w.i("w.E"))
w=!1
if(v.length===1)if(C.a.gZ(v).c.length!==0){w=B.c("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1,!1)
u=e.gc3()
w=w.b.test(u)}if(w){t=C.a.dz(e.a,new A.bM4())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a4)++t
w=B.d([D.aqp],x.U)
C.a.A(w,C.a.dK(e.a,t))
w.push(D.GX)
for(u=C.a.gZ(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.p8(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bY(B.c("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1,!1),new A.bM5(f))
e.bY(B.c("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1,!1),new A.bM6())
e.bY(B.c("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1,!1),new A.bM7(f))
e.bY(B.c("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1,!1),new A.bM8())},
egA(a7,a8,a9,b0,b1,b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=new A.bLc(b2),a6=b0.length
if(a6===0){a6=B.c("(?:^|[ .,])no [a-z]",!0,!1,!1)
if(a6.b.test(a8)&&J.q(a5.$1(a9),b1))return b3.$2(B.d([b1],x.R),new A.bKW())
w=B.c("^round (?:up )?(.+?)(?: up)?$",!0,!1,!1).p(a9)
if(w!=null){v=a5.$1(w.b[1])
if(v==null)return!1
return b3.$2(B.d([v],x.R),new A.bKX())}u=B.c("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1,!1).p(a9)
if(u!=null){a6=u.b
t=a6[1]
v=a5.$1(t==null?a6[2]:t)
if(v==null)return!1
return b3.$2(B.d([v],x.R),new A.bKY())}s=B.c("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1,!1).p(a9)
if(s!=null){v=a5.$1(s.b[1])
if(v==null)return!1
for(a6=a7.b,t=a6.length,r=0;r<t;++r){q=a6[r]
q.dy=q===v}return!0}a6=B.c("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1,!1)
t=B.c("!+",!0,!1,!1)
p=a6.p(B.D(a9,t,"wrong"))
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
return b3.$2(B.d([n,m],x.R),new A.bL4(n,Math.abs(t),Math.abs(a6)))}return!1}if(a6===2){a6=B.c("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1,!1)
if(a6.b.test(a9)){for(a6=a7.b,t=a6.length,r=0;r<t;++r){q=a6[r]
q.dy=q===b1}return!0}a6=B.c("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1,!1)
if(!a6.b.test(a9))return!1
a6=a7.b
v=B.aE(new B.k(a6,new A.bL5(a7,b0,b2),B.r(a6).i("k<1>")))
if(v==null)return!1
return b3.$2(B.d([v],x.R),new A.bL6(a7,b0,b2))}if(a6!==1)return!1
l=C.a.gZ(b0)
k=B.c("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1,!1).p(a9)
if(k!=null){v=a5.$1(k.b[1])
if(v==null)return!1
return b3.$2(B.d([v],x.R),new A.bL7(a7,l,b2))}a6=$.dLB()
if(a6.b.test(a9)&&a7.fp(l,D.cu)<Math.abs(b1.a))return!0
a6=a7.b
t=B.r(a6).i("k<1>")
j=B.y(new B.k(a6,new A.bL8(),t),t.i("w.E"))
if(j.length>1){a6=B.c("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1,!1)
a6=a6.b.test(a9)&&C.a.ca(j,0,new A.bL9(),x.S)===a7.fp(l,D.cu)}else a6=!1
if(a6)return!0
a6=B.c("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1,!1)
if(a6.b.test(a9)&&a7.fp(l,b2.mE(b1))===Math.abs(b1.a))return!0
a6=B.c("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1,!1)
if(a6.b.test(a9)){a6=B.c("\\b(?:everyone|everybody|each)\\b",!0,!1,!1)
a6=a6.b.test(a9)}else a6=!1
if(a6){i=a7.fp(l,b2.mE(b1))
if(i<Math.abs(b1.a))return b3.$2(B.d([b1],x.R),new A.bLa(i))}a6=B.c("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1,!1)
if(a6.b.test(a9)){h=l.e
if(h==null)h=0
if(h<2||h>30)return!1
return b3.$2(B.d([b1],x.R),new A.bLb(h))}a6=B.c("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1,!1)
w=a6.b.test(a9)
a6=B.c("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1,!1)
g=a6.b.test(a9)
if(w||g){i=a7.fp(l,D.cu)
if(g&&C.a.u(j,new A.bKZ(i)))return!1
return b3.$2(j,new A.bL_(w,i))}a6=B.c("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1,!1)
if(a6.b.test(a9)){h=l.e
if(h==null)h=0
if(h<2||h>30)return!1
return b3.$2(B.d([b1],x.R),new A.bL0(h))}f=B.c("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1,!1).p(a9)
if(f!=null){v=a5.$1(f.b[1])
h=l.e
if(h==null)h=0
if(v==null||h<2||h>30)return!1
return b3.$2(B.d([v],x.R),new A.bL1(h))}e=B.c("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1,!1).p(a9)
if(e!=null){v=a5.$1(e.b[1])
if(v==null)return!1
i=a7.fp(l,b2.mE(v))
d=Math.abs(v.a)
if(i<=d||i>d*1.6)return!1
return b3.$2(B.d([v],x.R),new A.bL2(i,d))}i=a7.fp(l,D.cu)
a0=B.c("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1,!1).p(a9)
a1=B.c("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1,!1).p(a9)
a6=a0==null
a2=a6?a1:a0
if(a2==null)return!1
t=B.d([],x.q)
for(a3=a2.b,a4=1;a4<=a3.length-1;++a4)t.push(a3[a4])
v=a5.$1(B.a2(new B.i6(t,x.X)))
if(v!=null)a6=!a6&&i>=Math.abs(v.a)
else a6=!0
if(a6)return!1
return b3.$2(B.d([v],x.R),new A.bL3(a9,i,a0))},
egC(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.c("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1,!1).p(a2)
if(a0==null)w=null
else{v=a1.a.gjf()
u=a0.b[1]
u.toString
w=v.nQ(u)}if(w!=null)return a7.$2(new B.k(a4,new A.bLJ(),B.r(a4).i("k<1>")),new A.bLK(w))
if(B.c("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1,!1).p(a2)!=null){t=C.a.im(a3.a,new A.bLL())
v=B.d([],x.U)
for(u=a3.a,u=B.b0(u,t+1,null,B.r(u).c),s=u.$ti,u=new B.b5(u,u.gC(0),s.i("b5<aN.E>")),s=s.i("aN.E");u.q();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.an)v.push(r)}q=a1.a.pA(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aZ()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fH(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.c("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1,!1)
if(v.b.test(a2)){v=a6.tb(a2)
o=v==null?null:B.aE(v.a)
v=B.y(a3.a,x.F)
n=new A.qr(v)
v=a1.d
A.a3N(n,v,!1)
u=n.a
m=B.a2(new B.k(u,new A.bLP(),B.r(u).i("k<1>")))
if(o!=null&&m!=null){u=o.aZ()
u.db=null
u.pa(m.w,v)
a1.f.push(u)
return!0}}v=B.c("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1,!1)
l=v.b.test(a2)
v=B.c("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.d([a5],x.R),new A.bLQ())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.c("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1,!1)
v=v.b.test(a2)?new B.k(a4,new A.bLR(),B.r(a4).i("k<1>")):B.d([a5],x.R)
return a7.$2(v,new A.bLS())}k=B.c("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1,!1).p(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.tb(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bLT())}i=B.c("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1,!1).p(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.tb(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bLU())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.c("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1,!1)
if(v.b.test(a2)&&h.z!=null&&C.a.gG(a4).z==null)return a7.$2(B.d([C.a.gG(a4)],x.R),new A.bLV(h))
g=B.c("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1,!1).p(a2)
if(g!=null&&C.a.aS(a4,new A.bLW())){f=C.a.ca(a4,0,new A.bLM(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bLN(a4,f,C.c.F(v,B.c("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.c("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1,!1)
if(u.b.test(a2)){v=B.c("round|revers|versa|swap|switch|mix",!0,!1,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.a.gG(a4)
v=e.a
u=d.a
return a7.$2(B.d([e,d],x.R),new A.bLO(e,Math.abs(u),Math.abs(v)))}return!1},
egE(d,e){var w,v,u=new A.bMr(),t=new A.bMs(d,e)
e.bY(B.c("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bMf())
e.bY(B.c("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bMg())
e.bY(B.c("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1,!1),new A.bMh(u,t))
e.bY(B.c("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1,!1),new A.bMj(t,u))
e.bY(B.c("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1,!1),new A.bMk(t,d,u))
e.bY(B.c("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1,!1),new A.bMl(u,t))
e.bY(B.c("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1,!1),new A.bMm(u,d))
e.bY(B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1,!1),new A.bMn(u,t))
w=e.a
if(new B.k(w,new A.bMo(),B.r(w).i("k<1>")).gC(0)===2){w=B.c("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1,!1)
v=e.gc3()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bY(B.c("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1,!1),new A.bMp(w))
w=w.a
if(w!=null){e.bY(B.c("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1,!1),new A.bMq(t,d,w,u))
e.bY(B.c("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1,!1),new A.bMi())}}},
e97(d,e){var w=x.N,v=x.v
return new A.Hi(d,e,B.E(w,x.B),B.d([],x.s),C.j,B.E(w,v),B.E(w,v))},
lC(d){return d.length===0?d:d[0].toUpperCase()+C.c.a9(d,1)},
e99(d){var w,v,u,t,s,r=A.d2(d)
A.a3N(r,new B.Z(Date.now(),0,!1),!1)
w=A.Hc(A.dh(r.a),r.a)
if(w!=null)return B.d([C.c.F(w.c,B.c("^(?:the|a|an|my) ",!0,!1,!1),"")],x.s)
v=B.d([],x.s)
for(u=A.vj(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.b0(v,0,B.cD(3,"count",x.S),x.N).dJ(0)},
e9a(d){var w=A.d2(d).a,v=A.Hc(A.dh(w),w),u=v==null?null:B.a2(v.e.a)
return u==null?"":$.AU().h(0,u).a},
d2V(d,e){if(e!=null&&A.y4(e.b)===A.y4(d.c))return""
return A.lC(B.D(d.d,"_"," "))},
vj(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.an){t=u.c
s=$.jf().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e98(d){var w=B.r(d).i("k<1>")
w=B.JN(new B.k(d,new A.aK8(),w),3,w.i("w.E"))
w=B.iv(w,new A.aK9(),B.J(w).i("w.E"),x.N).ac(0," ")
return A.lC(B.D(w,"_"," "))},
asQ:function asQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
cb6:function cb6(d){this.a=d},
cb4:function cb4(d){this.a=d},
cb5:function cb5(){},
cb7:function cb7(){},
cb0:function cb0(d){this.a=d},
cb1:function cb1(){},
cb_:function cb_(d,e){this.a=d
this.b=e},
caY:function caY(){},
cb2:function cb2(){},
cb3:function cb3(d){this.a=d},
caZ:function caZ(d){this.a=d},
cbT:function cbT(d){this.a=d},
cbU:function cbU(){},
cbI:function cbI(d){this.a=d},
cbJ:function cbJ(){},
cbN:function cbN(){},
cbP:function cbP(){},
cbQ:function cbQ(){},
c9N:function c9N(){},
c9O:function c9O(){},
cbW:function cbW(){},
cbX:function cbX(){},
cbY:function cbY(){},
cbZ:function cbZ(){},
cc_:function cc_(d){this.a=d},
c8E:function c8E(){},
c8F:function c8F(){},
c9X:function c9X(){},
c9Y:function c9Y(){},
c9V:function c9V(){},
c9Z:function c9Z(){},
ca0:function ca0(d){this.a=d},
ca1:function ca1(){},
ca2:function ca2(){},
ca3:function ca3(d){this.a=d},
c9Q:function c9Q(){},
c9R:function c9R(){},
c9S:function c9S(){},
c9T:function c9T(){},
c9U:function c9U(){},
cau:function cau(d,e,f){this.a=d
this.b=e
this.c=f},
cas:function cas(d){this.a=d},
caT:function caT(d){this.a=d},
caR:function caR(){},
caS:function caS(){},
caU:function caU(){},
caV:function caV(d){this.a=d},
caQ:function caQ(){},
caW:function caW(){},
caX:function caX(){},
caf:function caf(){},
cag:function cag(){},
ca8:function ca8(){},
ca9:function ca9(){},
cah:function cah(){},
cao:function cao(){},
caq:function caq(){},
cab:function cab(){},
cad:function cad(d,e,f){this.a=d
this.b=e
this.c=f},
cae:function cae(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cai:function cai(d){this.a=d},
caj:function caj(){},
cak:function cak(){},
c9F:function c9F(){},
c9G:function c9G(){},
c9E:function c9E(){},
c9H:function c9H(){},
c9D:function c9D(){},
c9I:function c9I(){},
c9C:function c9C(){},
c8W:function c8W(d){this.a=d},
c8X:function c8X(){},
c8Y:function c8Y(d){this.a=d},
c98:function c98(){},
c99:function c99(){},
c9a:function c9a(){},
c9b:function c9b(){},
c9d:function c9d(d){this.a=d},
c8V:function c8V(){},
c9c:function c9c(){},
c9e:function c9e(){},
caF:function caF(){},
caG:function caG(){},
caH:function caH(){},
caI:function caI(){},
c8I:function c8I(d){this.a=d},
c8J:function c8J(){},
c8K:function c8K(){},
c8M:function c8M(){},
c8N:function c8N(d){this.a=d},
c9P:function c9P(){},
cbk:function cbk(){},
cbl:function cbl(){},
cbm:function cbm(){},
cb9:function cb9(d){this.a=d},
cba:function cba(d){this.a=d},
cbb:function cbb(){},
cbi:function cbi(){},
cbj:function cbj(){},
cbc:function cbc(){},
cbd:function cbd(){},
cbe:function cbe(){},
cbf:function cbf(){},
cbg:function cbg(){},
cbh:function cbh(){},
cb8:function cb8(d){this.a=d},
c8U:function c8U(d){this.a=d},
c9n:function c9n(){},
c9o:function c9o(){},
c9p:function c9p(){},
c9u:function c9u(){},
c9v:function c9v(){},
c9w:function c9w(){},
c9x:function c9x(d){this.a=d},
c9y:function c9y(){},
cbq:function cbq(){},
cbr:function cbr(){},
caD:function caD(){},
cbD:function cbD(d){this.a=d},
cbE:function cbE(d,e,f){this.a=d
this.b=e
this.c=f},
cbG:function cbG(d){this.a=d},
cbs:function cbs(){},
cbt:function cbt(d){this.a=d},
cbu:function cbu(d){this.a=d},
cbv:function cbv(d){this.a=d},
cbw:function cbw(d){this.a=d},
kL:function kL(d,e){this.a=d
this.b=e},
zV:function zV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bIO:function bIO(){},
bIb:function bIb(){},
bIc:function bIc(d){this.a=d},
bId:function bId(){},
bIe:function bIe(){},
bIf:function bIf(d){this.a=d},
bIg:function bIg(){},
bIs:function bIs(){},
bIt:function bIt(){},
bIu:function bIu(){},
bIF:function bIF(){},
bIG:function bIG(){},
bIH:function bIH(){},
bII:function bII(){},
bIJ:function bIJ(d){this.a=d},
bIK:function bIK(d){this.a=d},
bIL:function bIL(d){this.a=d},
bIM:function bIM(){},
bIv:function bIv(){},
bIa:function bIa(){},
bHP:function bHP(){},
bHQ:function bHQ(){},
bHR:function bHR(){},
bI0:function bI0(){},
bI1:function bI1(){},
bI2:function bI2(){},
bI3:function bI3(){},
bI4:function bI4(){},
bI5:function bI5(){},
bI6:function bI6(){},
bIo:function bIo(){},
bIp:function bIp(){},
bLd:function bLd(){},
bLe:function bLe(d){this.a=d},
bLf:function bLf(){},
bLq:function bLq(){},
bLy:function bLy(){},
bLG:function bLG(d){this.a=d},
bLI:function bLI(){},
bLF:function bLF(d,e){this.a=d
this.b=e},
bLz:function bLz(){},
bLA:function bLA(d){this.a=d},
bLH:function bLH(d,e,f){this.a=d
this.b=e
this.c=f},
bLB:function bLB(d){this.a=d},
bLC:function bLC(d,e,f){this.a=d
this.b=e
this.c=f},
bLD:function bLD(d){this.a=d},
bLE:function bLE(d){this.a=d},
bLg:function bLg(){},
bLh:function bLh(d){this.a=d},
bLi:function bLi(d){this.a=d},
bLj:function bLj(d){this.a=d},
bLk:function bLk(d){this.a=d},
bLl:function bLl(d,e){this.a=d
this.b=e},
bLm:function bLm(d,e,f){this.a=d
this.b=e
this.c=f},
bLn:function bLn(d){this.a=d},
bLo:function bLo(d){this.a=d},
bLp:function bLp(d){this.a=d},
bLr:function bLr(d){this.a=d},
bLs:function bLs(d){this.a=d},
bLt:function bLt(d,e,f){this.a=d
this.b=e
this.c=f},
bLu:function bLu(d,e,f){this.a=d
this.b=e
this.c=f},
bLv:function bLv(d){this.a=d},
bLw:function bLw(d){this.a=d},
bLx:function bLx(d,e,f){this.a=d
this.b=e
this.c=f},
bM9:function bM9(d){this.a=d},
bM1:function bM1(d,e){this.a=d
this.b=e},
bM_:function bM_(){},
bM0:function bM0(d,e){this.a=d
this.b=e},
bM2:function bM2(d,e){this.a=d
this.b=e},
bLZ:function bLZ(d){this.a=d},
bM3:function bM3(){},
bM4:function bM4(){},
bM5:function bM5(d){this.a=d},
bM6:function bM6(){},
bM7:function bM7(d){this.a=d},
bLY:function bLY(d){this.a=d},
bM8:function bM8(){},
bLX:function bLX(){},
bLc:function bLc(d){this.a=d},
bKW:function bKW(){},
bKX:function bKX(){},
bKY:function bKY(){},
bL4:function bL4(d,e,f){this.a=d
this.b=e
this.c=f},
bL5:function bL5(d,e,f){this.a=d
this.b=e
this.c=f},
bL6:function bL6(d,e,f){this.a=d
this.b=e
this.c=f},
bL7:function bL7(d,e,f){this.a=d
this.b=e
this.c=f},
bL8:function bL8(){},
bL9:function bL9(){},
bLa:function bLa(d){this.a=d},
bLb:function bLb(d){this.a=d},
bKZ:function bKZ(d){this.a=d},
bL_:function bL_(d,e){this.a=d
this.b=e},
bL0:function bL0(d){this.a=d},
bL1:function bL1(d){this.a=d},
bL2:function bL2(d,e){this.a=d
this.b=e},
bL3:function bL3(d,e,f){this.a=d
this.b=e
this.c=f},
bLJ:function bLJ(){},
bLK:function bLK(d){this.a=d},
bLL:function bLL(){},
bLP:function bLP(){},
bLQ:function bLQ(){},
bLR:function bLR(){},
bLS:function bLS(){},
bLT:function bLT(){},
bLU:function bLU(){},
bLV:function bLV(d){this.a=d},
bLW:function bLW(){},
bLM:function bLM(){},
bLN:function bLN(d,e,f){this.a=d
this.b=e
this.c=f},
bLO:function bLO(d,e,f){this.a=d
this.b=e
this.c=f},
bMr:function bMr(){},
bMs:function bMs(d,e){this.a=d
this.b=e},
bMt:function bMt(){},
bMf:function bMf(){},
bMg:function bMg(){},
bMh:function bMh(d,e){this.a=d
this.b=e},
bMj:function bMj(d,e){this.a=d
this.b=e},
bMk:function bMk(d,e,f){this.a=d
this.b=e
this.c=f},
bMe:function bMe(){},
bMl:function bMl(d,e){this.a=d
this.b=e},
bMd:function bMd(){},
bMm:function bMm(d,e){this.a=d
this.b=e},
bMc:function bMc(){},
bMn:function bMn(d,e){this.a=d
this.b=e},
bMb:function bMb(){},
bMo:function bMo(){},
bMp:function bMp(d){this.a=d},
bMa:function bMa(){},
bMq:function bMq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bMi:function bMi(){},
Hi:function Hi(d,e,f,g,h,i,j){var _=this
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
aKj:function aKj(){},
aKk:function aKk(){},
aKq:function aKq(){},
aKd:function aKd(d){this.a=d},
aKe:function aKe(d,e){this.a=d
this.b=e},
aKb:function aKb(d){this.a=d},
aKa:function aKa(d){this.a=d},
aKc:function aKc(){},
aKl:function aKl(){},
aKm:function aKm(){},
aKf:function aKf(){},
aKr:function aKr(){},
aKs:function aKs(){},
aKo:function aKo(d){this.a=d},
aKp:function aKp(d,e){this.a=d
this.b=e},
aKn:function aKn(){},
aKg:function aKg(){},
aKh:function aKh(){},
aKi:function aKi(d){this.a=d},
aK8:function aK8(){},
aK9:function aK9(){},
bY7(d,e){var w,v,u=A.dh(A.d2(d).a),t=A.dh(A.d2(e).a),s=B.c("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.K(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.p)(u),++v)s.A(0,u[v].e.a)
if(!C.a.u(t,new A.bY8(s)))s=s.j(0,"home")&&C.a.u(t,new A.bY9())
else s=!0
return s},
ehb(d){var w=B.c("\\d",!1,!1,!1)
return w.b.test(d)&&C.a.u(A.dh(A.d2(d).a),new A.bY4())},
dl3(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
ehd(d,e){var w,v,u,t=B.D(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.c("\\d",!1,!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.dbK()
if(w.b.test(t)){if(e!=null){w=B.c("\\b(?:the|my|a|of)\\W*$",!1,!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dLS()
if(w.b.test(t))return e!=null
w=$.dbJ()
if(w.b.test(t)){w=$.azM()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.d5Y(t)
u=A.dl3(e)
w=!1
if(v!=null)if(A.dh(A.d2(v).a).length!==0)w=u==null||u.length===0||!A.bY7(u,v)
return w},
ehc(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.dbK()
if(u.b.test(w))return A.ehb(v)?null:d+" "+e
u=B.c("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1,!1)
if(!u.b.test(w)){u=B.c("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.c("\\d",!1,!1,!1)
if(u.b.test(v)){u=B.c("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1,!1)
u=A.dh(A.d2(B.D(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
dl4(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.D(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dLP().p(g).b[0]
v=w.length
if(v!==0){u=A.dl4(C.c.a9(g,v))
return u==null?h:w+u}t=$.d5Z
if(t==="")t=h
v=!1
if($.dl5){s=$.azL()
if(s.b.test(g)){v=$.azM()
v=!v.b.test(g)}}if(v){r=$.dLO().p(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.c("\\d",!1,!1,!1)
if(!v.b.test(g))return h
v=$.dLX()
s=C.c.F(g,v," ")
q=B.c("\\byet\\b(?=.*\\d)",!1,!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dLW(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dLT()
if(B.ev(p,n,0))break
p=B.AM(p,q.a,new A.bYZ(s),0)}if(p!==g){v=B.c("\\s+",!1,!1,!1)
return C.c.X(B.D(p,v," "))}v=$.dLN()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.c("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dLR().p(p)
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
return B.e(v[1])+C.h.av(s-q,2)}for(s=$.dLV(),o=0;o<51;++o){q=s[o]
r=q.a.p(p)
if(r!=null){n=$.azM()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.c_(p,B.c("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1,!1))
s=l.length
if(s>1&&s<5&&C.a.aS(l,new A.bZ_())){for(k=1;k<l.length;++k){v=B.c("^(?:the|my) ",!1,!1,!1)
s=l[k]
if(v.b.test(s)&&A.apj(l[k])==null&&A.apj(l[k-1])!=null)l[k]="returned "+l[k]}v=B.d([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o)v.push(A.apj(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bY7(l[s],l[k])}else s=!1
if(s)return h}v=B.d([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o){j=l[o]
q=A.apj(j)
v.push(q==null?j:q)}return C.a.ac(v,", ")===C.a.ac(l,", ")?h:C.a.ac(v,", ")}i=A.apj(p)
if(i!=null&&v&&A.bY7(t,i))return h
return i},
apj(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.azM(),h=B.c("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1,!1)
h=B.D(d,h," ")
if(i.b.test(h))return j
i=$.dbJ()
w=i.b.test(d)
i=$.dLY()
v=i.b.test(d)
i=$.dLJ()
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
d=C.c.v(C.c.F(C.c.F(d,B.c("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1,!1),""),B.c("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1,!1),""),$.dLL(),new A.bY5())
i=new A.bY6()
s=$.dLU().p(d)
h=!1
if(s!=null){t=$.azL()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.ar(t,j))/100
o=C.c.dk(d,h.index,q.gbp()," ")}else{n=$.dLQ().p(d)
h=!1
if(n!=null){h=$.azL()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.dk(d,h.index,q.gbp()," "+B.e(h[2])+" ")}else{h=$.d1a().bb(0,d)
l=B.y(h,B.J(h).i("w.E"))
if(l.length!==1)return j
q=C.a.gZ(l)
h=q.b
t=h.index
if(A.dh(A.d2(C.c.R(d,0,t)).a).length!==0&&A.dh(A.d2(C.c.a9(d,q.gbp())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.dk(d,t,q.gbp()," ")
if(p===C.h.ih(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.d5Y(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.d5Y(o)
return k==null?j:"refund "+k+" "+C.h.av(p,2)},
d5Y(d){var w,v=$.dLK(),u=v.p(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.D(d,v," ")
u=$.dLZ()
v=B.D(v,u," ")
u=B.c("[^a-z&' -]",!1,!1,!1)
v=B.D(v,u," ")
u=B.c("\\s+",!1,!1,!1)
w=C.c.X(B.D(v,u," "))
return w.split(" ").length>5?null:C.c.X(w+" "+t)},
ehe(d){var w,v=null,u=$.dM3().bb(0,d),t=B.y(u,B.J(u).i("w.E"))
if(t.length===1){u=$.dM2()
u=u.b.test(d)}else u=!1
if(u)return C.a.gZ(t).b[0]
if(t.length===1){u=$.dM1()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dM0().p(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.FZ().af(w))return v
u=$.dM4()
if(!u.b.test(d)&&A.dh(A.d2(d).a).length!==0)return v
return A.dl7(C.c.dk(d,C.a.gZ(t).b.index,C.a.gZ(t).gbp()," "))?C.a.gZ(t).b[0]:v},
dl7(d){var w,v,u,t,s,r=B.d([],x.s)
for(w=B.c("[a-z'\u2019]+",!1,!1,!1).bb(0,d),w=new B.dB(w.a,w.b,w.c),v=x.d;w.q();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.D(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.f1l.j(0,r[1])?1:0
r=B.b0(r,s,null,x.N)
w=$.dM5()
return r.aS(0,w.gbf(w))},
ehu(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.c_(p,B.c("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
p=x.s
v=B.d([],p)
u=B.c("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1,!1)
t=q[2]
t.toString
t=u.bb(0,t)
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
return q}if(w.length!==v.length||!C.a.aS(w,A.eqX())){q=q[0]
q.toString
return q}q=B.d([],p)
for(p=B.bh(w,0,x.N),u=J.an(p.a),p=p.b,t=new B.bP(u,p);t.q();){r=t.c
r=r>=0?new B.b(p+r,u.gE()):B.a4(B.aY())
q.push(r.b+" "+v[r.a])}return C.a.ac(q,", ")},
dlh(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.Y1.h(0,C.c.R(u,0,2))
if(t==null){w=D.Y1.h(0,u[0])
w.toString
t=w}v=D.dPf.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
ehv(d,e){var w,v=$.dNA().p(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eZe.j(0,w)&&C.a.aS(d,new A.c2w(w))},
dlf(d,e){return C.a.u(d.a,new A.c2e(e))},
dlg(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bv(v)
break A}return w},
bv(d){var w=B.c("[^\\d.]",!1,!1,!1)
w=B.dl(B.D(d,w,""))
return w==null?0:w},
ehx(d,e){var w=new A.c3r(),v=new A.c3q(w),u=d+" "+e,t=$.dbR(),s=!1
if(t.b.test(u)){t=$.lr()
if(!t.b.test(u)){t=$.dNP()
if(!t.b.test(d)){t=B.c("^\\W*and\\b",!1,!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lr()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.ehy(d,e,u,w,v)},
ehy(d,e,f,g,h){var w=$.dPg()
if(w.b.test(d)){w=$.dPB()
w=!w.b.test(e)}else w=!1
$.uz=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.uz=!1}},
ehw(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c3p(),j=$.dN_().p(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dMY().p(d)
if(w!=null){v=B.c("each|apiece|head|person",!1,!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.c("\\b(?:each|all)\\b",!1,!1,!1)
t=u[2]
s=t
s.toString
t=C.c.a9(d,C.c.bn(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iY(v)}v=u[4]
v.toString
v=A.bv(v)
return k.$2(w,v*(r?q:1))}p=$.dNn().p(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bv(v)/2)}o=$.dNX().p(d)
if(o!=null){v=B.c(",|\\band\\b",!1,!1,!1)
u=o.b
t=u[3]
t.toString
q=v.bb(0,B.D(t,", and"," and")).gC(0)
v=u[4]
v.toString
return k.$2(o,A.bv(v)*(q+1))}n=$.dP0().p(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bv(v))}m=$.dMD().p(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bv(v))}l=$.dN3().p(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bv(v)
k=k[2]
k.toString
k=v<A.bv(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
dlj(d,e){var w,v,u,t,s=B.aE(d),r=s==null||!s.e?null:$.dOQ().p(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.ar(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.dk(e,0,r.gbp(),B.e(v[1])+B.e(v[2])+".00"):e},
ET(d){var w,v,u,t,s,r,q
d=C.c.v(C.c.v(C.c.v(C.c.v(d,$.dPI(),new A.c2x()),$.dMq(),new A.c2y()),$.dMf(),new A.c2z()),$.dN9(),new A.c2A())
w=$.uz?null:A.dl4(d)
if(w!=null)return w
v=$.uz?null:A.Fc(d)
u=A.dli(v==null?d:v)
if(u!==d)return u
t=$.d97().p(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.a9(d,s.length)
q=A.dli(r)
return q===r?u:s+q},
dli(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.avu(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(A.dph(d),$.dMJ(),new A.c2B()),$.dMG(),""),$.dMr(),""),$.dMn(),new A.c2C()),$.dNO(),""),$.dPx(),new A.c2D()),$.dPA(),new A.c2O()),$.dNl(),new A.c2Z()),$.dNZ(),new A.c39()),$.dOO(),new A.c3k()),$.dPs(),new A.c3l()),$.dOR(),new A.c3m()),$.dMw(),new A.c3n()),$.dNe(),new A.c3o()),$.dPv(),new A.c2E()),$.dN1(),new A.c2F()),$.dNH(),""),$.dMs(),new A.c2G()),$.dPl(),new A.c2H()),$.dPz(),new A.c2I()),$.dNu(),""),$.dPw(),""),$.dNc(),new A.c2J()),$.dNx(),""),$.dOK(),new A.c2K()),$.dPH(),new A.c2L()),$.dNR(),"create it"),$.dMO(),new A.c2M()),$.dP8(),new A.c2N()),$.dOg(),new A.c2P()),$.dPy(),new A.c2Q())),j=$.dMF().p(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.D("make those "+w+" into one","  "," ")}k=C.c.v(k,$.dNg(),new A.c2R())
v=$.dPW().p(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dh(A.d2(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.dlg(u)
t=w[3]
t.toString
s=u-A.bv(t)
if(s>0)k=B.e(w[1])+" "+C.h.av(s,2)}r=$.dPi().p(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dOS().p(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dh(A.d2(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dMR().p(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.F(A.ehw(C.c.v(k,$.dNd(),new A.c2S())),$.dO7(),""),$.dN8(),"on the 1st"),$.dP2(),new A.c2T()),$.dOC(),new A.c2U()),$.dNz(),new A.c2V()),$.dOv(),new A.c2W()),$.dMP(),new A.c2X()),$.dNJ(),new A.c2Y()),$.dPX(),new A.c3_()),$.dOG(),new A.c30()),$.dOb(),new A.c31()),$.dPL(),new A.c32()),$.dNT(),new A.c33())
u=$.dNM()
w=C.c.v(C.c.v(C.c.v(B.aq(C.c.v(C.c.v(C.c.v(C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(C.c.v(B.aq(C.c.F(C.c.F(C.c.v(B.D(w,u,""),$.dPQ(),new A.c34()),$.dMl(),""),$.dOI(),"gas "),$.dO8(),new A.c35(),null),$.dNI(),new A.c36()),$.dPa(),"split it "),$.dMx(),"between "),$.dP4(),new A.c37()),$.dN2(),"split it in half"),$.dNw(),new A.c38()),$.dNY(),A.eqY()),$.dMZ(),new A.c3a()),$.dMh(),new A.c3b()),$.dMH(),new A.c3c()),$.dNo(),new A.c3d(),null),$.dP9(),new A.c3e()),$.dPt(),new A.c3f()),$.dPp(),new A.c3g())
u=$.dPP()
w=B.D(w,u,"last Saturday")
u=$.dPO()
k=C.c.v(C.c.v(C.c.F(C.c.v(C.c.F(C.c.F(B.D(w,u,"weekly shop"),$.dMv(),"refund for bottles"),$.dNF(),"every month on the 31st"),$.dOo(),new A.c3h()),$.dMA(),"cashback"),$.dNj(),new A.c3i()),$.dPb(),new A.c3j())
if(!$.uz)k=A.aqf(k)
o=$.dO3().p(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dMu().p(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dOV().p(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dh(A.d2(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.av(A.bv(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
aqf(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.c2v(),b3=$.dOt().p(b4)
if(b3==null)b3=$.dOj().p(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dh(A.d2(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.ju(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.ju(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dMX().p(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dh(A.d2(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.ju(v,w)/2)}r=$.dP3().p(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ju(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iY(w))}p=$.dOz().p(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ju(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.aqe(w))/100)}o=$.dOB().p(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ju(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.aqe(w))/100)}n=$.dMz().p(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bv(v)
u=w[1]
u.toString
t=v-A.bv(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dNr().p(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bv(v)
u=w[3]
u.toString
t=v-A.bv(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dOr().p(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bv(v)
v=t>0?t:A.aqe(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.ju(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.ju(v,w))}k=$.dP1().p(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dNk().p(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bv(v)
u=w[2]
u.toString
t=v-A.bv(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dMB().p(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bv(v)
u=w[3]
u.toString
t=v-A.bv(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dOX().p(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dNp().p(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dPc().p(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.ju(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iY(w))}e=$.dNa().p(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.ju(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.ju(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dNq().p(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.ju(v,w)/2)}a0=$.dOp().p(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.ju(v,q)
w=D.kP.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dOc().p(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.ju(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.aqe(w))/100)}a3=$.dOd().p(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.ju(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.aqe(w))/100)}a4=$.dO9().p(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.ju(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.ju(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dOu(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.p(b4)
if(a6==null)continue
a7=new A.c2u(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.ju(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.ju(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.b2(a8,null)
a8=b0==null?D.XW.h(0,a8.toLowerCase()):b0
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
default:u=t>a2&&D.f0z.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dOa().p(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dh(A.d2(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.ju(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.ju(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.Fc(b4)
return w==null?b4:w},
a__(d){var w,v,u,t,s=B.K(x.V)
for(w=B.c("\\d+(?:\\.\\d+)?",!1,!1,!1).bb(0,d),w=new B.dB(w.a,w.b,w.c),v=x.d;w.q();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.B(0,B.cH(t))}return s},
c3s(d,e){var w,v,u,t,s,r,q=$.dLM()
if(q.b.test(d)){q=$.d1a()
q=q.b.test(e)&&A.dh(A.d2(e).a).length!==0}else q=!1
if(q)return!1
w=$.uz
$.d6f=$.uz=!0
q=d+" "+e
v=A.ET(q)
u=A.aqf(v)
t=A.aqf(A.ET(d))
s=A.aqf(A.ET(e))
$.uz=w
$.d6f=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.eik(d,e))return!0
r=A.a__(q)
return r.Pv(A.a__(t))&&r.Pv(A.a__(s))&&!r.Pv(A.a__(u))},
aqe(d){var w=B.b2(d,null)
if(w==null)w=D.dQK.h(0,d.toLowerCase())
return w==null?0:w},
ju(d,e){var w=A.bv(e),v=A.dh(A.d2(d).a),u=B.c("^\\D*\\d{3,4}\\D*$",!1,!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.a.gG(v).e.b*12?w/100:w},
ehs(d){return A.dh(A.d2(d).a).length!==0},
eht(k9,l0,l1,l2,l3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3=null,k4="same again",k5="delete that",k6="swap them",k7=$.dbR().p(l2),k8=k7==null?k3:k7.b[1]
if(k8!=null){k7=C.c.c_(k8,B.c("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
w=B.r(k7).i("k<1>")
v=B.y(new B.k(k7,new A.c2f(),w),w.i("w.E"))
if(v.length>1){u=B.d([],x.R)
for(k7=v.length,w=x.a,t=l1,s=0;s<v.length;v.length===k7||(0,B.p)(v),++s,t=q){r=l0.b2(C.j,"create a category "+v[s],l3)
q=B.y(t,w)
p=r.b
C.a.A(q,p)
C.a.A(u,p)}k9.bV=k9.b_=k9.bk=""
return new E.L(t,u,F.aR)}}k7=B.d([],x.R)
for(w=l1.length,s=0;s<l1.length;l1.length===w||(0,B.p)(l1),++s){o=l1[s]
if(o.e)q=!(o.x!=null&&o.w!=null)&&!o.at
else q=!1
if(q)k7.push(o)}n=new A.c2t(k9,l1)
m=$.dOH().p(l2)
l=m==null?k3:l0.rk("move 1 to "+B.e(m.b[1]))
if(l!=null){w=B.r(l1).i("k<1>")
o=B.aE(new B.k(new B.k(l1,new A.c2g(),w),new A.c2h(l),w.i("k<w.E>")))
if(o!=null){k7=m.b[2]
k7.toString
return n.$2(o,C.h.a6(A.bv(k7)*100))}}w=$.dNB()
if(w.b.test(l2)){k=B.aE(new B.k(l1,new A.c2j(),B.r(l1).i("k<1>")))
if(k==null)return new E.L(l1,C.j,B.K(x.a))
k.e=!0
k.db=null
k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.aM([k],x.a))}j=B.aE(l1)
i=B.aE(k9.jW)
w=!1
if(j!=null)if(i!=null)if(j.e)if(i.e)if(l1.length===k9.jW.length)if(j.a===i.a){q=j.c
p=i.c
if(q!==p)if(p.length!==0){q=B.c("\\d",!0,!1,!1)
p=k9.es
if(!q.b.test(p)){w=$.dMm()
w=w.b.test(l2)}}}if(w){j.db=null
j.db=j.aZ()
j.c=i.c
j.b=i.b
k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.aM([j],x.a))}h=B.aE(l1)
w=!1
if(h!=null){if(h.e)w=!(h.x!=null&&h.w!=null)
o=h}else o=k3
if(w){g=$.dNG().p(l2)
if(g==null)g=$.dbN().p(l2)
if(g!=null){w=o.a
q=g.b[1]
q.toString
q=Math.abs(w)>A.bv(q)*100
w=q}else w=!1
if(w)k9.bS="minus "+B.e(g.b[1])
w=$.dPo().p(l2)
f=w==null?k3:w.b[1]
if(f!=null){w=$.dPC()
q=o.c
w=w.b.test(q)}else w=!1
if(w)k9.bS="and water bill "+f}w=$.dMe().p(l2)
e=w==null?k3:w.b[1]
if(e!=null&&l1.length!==0)k9.bS="make it "+e
w=$.dPe()
if(w.b.test(l2)){w=B.aE(l1)
w=(w==null?k3:w.z)==null}else w=!1
if(w)k9.bS="monthly"
d=B.aE(l1)
w=!1
if(d!=null){if(d.e)w=!(d.x!=null&&d.w!=null)
o=d}else o=k3
if(w){a0=$.dN5().p(l2)
w=$.dOw().p(l2)
a1=w==null?k3:w.b[1]
w=$.dM8().p(l2)
a2=w==null?k3:w.b[1]
a3=A.d2(l2).a
if(a3.length===1&&C.a.gZ(a3).a===D.a4){w=C.a.gZ(a3).e
if((w==null?0:w)>=100){w=C.a.gZ(a3).e
w.toString
a4=w}else{w=C.a.gZ(a3).d
a4=w}}else a4=0
a5=$.dMg().p(l2)
w=$.dMI().p(l2)
if(w==null)a6=k3
else{w=w.b[1]
a6=w==null?k3:w.toLowerCase()}w=$.dOi()
if(w.b.test(l2))k9.bS="twice"
w=$.dOf()
if(w.b.test(l2))k9.bS=k4
w=$.dOP().p(l2)
a7=w==null?k3:w.b[1]
if(a7!=null)k9.bS="another "+a7
if(a0!=null){w=a0.b
q=w[1]
if(q==null){w=w[2]
w.toString}else w=q
a8=C.h.a6(A.bv(w)*100)
w=Math.abs(o.a)
if(a8<w)return n.$2(o,w+a8)}w=$.dbV().p(l2)
a9=w==null?k3:w.b[1]
if(a9!=null&&A.bv(a9)*100>Math.abs(o.a))k9.bS="make it "+a9
w=$.dON().p(l2)
b0=w==null?k3:w.b[1]
if(b0!=null&&o.a<0&&A.bv(b0)*100<Math.abs(o.a))k9.bS="minus "+b0
w=$.dP7().p(l2)
b1=w==null?k3:w.b[1]
if(b1!=null)return n.$2(o,Math.abs(o.a)*A.iY(b1))
b2=$.dOD().p(l2)
if(b2!=null){k7=b2.b
w=k7[1]
w.toString
w=A.iY(w)
k7=k7[2]
k7.toString
a8=w*C.h.a6(A.bv(k7)*100)
return a8===Math.abs(o.a)?new E.L(l1,C.j,B.K(x.a)):n.$2(o,a8)}b3=$.dOJ().p(l2)
w=!1
if(b3!=null){q=b3.b
p=q[2]
p.toString
if(A.dlf(l0,p)){w=q[2]
w.toString
w=!C.c.ae(w,"saving")}b4=b3}else b4=k3
if(w){w=b4.b
k9.bS="another booking, "+B.e(w[2])+" "+B.e(w[1])}w=$.dPn().p(l2)
b5=w==null?k3:w.b[1]
if(b5!=null)k9.bS="delete "+b5
w=$.dO_().p(l2)
b6=w==null?k3:w.b[1]
if(b6!=null){w=A.dlf(l0,b6)
b7=b6}else{b7=k3
w=!1}if(w)k9.bS="put it under "+B.e(b7)
if(a1!=null&&A.bv(a1)*100<Math.abs(o.a))k9.bS="make it "+a1
if(a2!=null&&A.bv(a2)*150<Math.abs(o.a)){n.$2(o,C.h.a6(A.bv(a2)*100))
k9.bS="monthly"}w=!1
if(a5!=null)if(o.a>0){w=$.dND()
q=k9.es
w=w.b.test(q)&&!k9.ma}if(w){w=a5.b
k9.bS=B.e(w[1])+" gave me "+B.e(w[2])}if(C.e.S(a4,100)!==0){w=Math.abs(o.a)
w=C.e.S(w,100)===0&&C.e.a7(a4,100)===C.e.a7(w,100)}else w=!1
if(w)k9.bS="make it "+C.h.av(a4/100,2)
w=$.dMk()
if(w.b.test(l2)&&l1.length>1&&k9.jW.length===0)k9.bS="put it together"
w=$.dOm().p(l2)
b8=w==null?k3:w.b[1]
if(b8!=null&&C.c.bJ(o.c.toLowerCase()," bill")){o.db=null
o.db=o.aZ()
o.c=A.lC(b8)
return new E.L(l1,C.j,B.aM([o],x.a))}if(!(a6!=null&&C.a.u(B.d(o.c.toLowerCase().split(" "),x.s),new A.c2k(a6)))){w=$.dNi()
w=w.b.test(l2)}else w=!0
if(w)return new E.L(l1,C.j,B.K(x.a))}b9=$.dOZ().p(l2)
if(b9!=null)k9.bS="scrap that, "+B.e(b9.b[1])
c0=$.dbP().p(l2)
if(c0!=null){w=c0.b
k9.bS=B.e(w[2])+" of that was "+B.e(w[1])}w=!1
if(l1.length>1)if(k9.jW.length===0){w=$.dbW().p(l2)
w=(w==null?k3:w.b[1])!=null}if(w)k9.bS="all "+B.e($.dbW().p(l2).b[1])
if(l1.length!==0){w=$.dMp()
w=w.b.test(l2)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dNt().p(l2)
c1=w==null?k3:w.b[1]
if(c1!=null&&l1.length!==0)k9.bS="no "+c1
w=$.dMV()
if(w.b.test(l2)){w=$.dbM()
q=k9.es
w=!w.b.test(q)}else w=!1
if(w)k9.bS=k5
w=$.dOA().p(l2)
c2=w==null?k3:w.b[1]
if(c2!=null){w=$.dbU()
q=k9.es
w=w.b.test(q)}else w=!1
if(w)k9.bS=c2+" percent off"
w=$.dbU()
if(w.b.test(l2))return new E.L(l1,C.j,B.K(x.a))
c3=B.aE(l1)
if(c3!=null&&c3.e&&c3.x!=null&&c3.w!=null){w=$.dOk().p(l2)
c4=w==null?k3:w.b[1]
if(c4!=null)return n.$2(c3,C.h.a6(A.bv(c4)*100))
w=$.dOF().p(l2)
c5=w==null?k3:w.b[1]
if(c5!=null)return n.$2(c3,Math.abs(c3.a)+C.h.a6(A.bv(c5)*100))}if(k7.length===0)return k3
c6=C.a.gG(k7)
w=$.dMK()
if(w.b.test(l2)){w=B.d([],x.t)
for(q=B.c("\\d",!1,!1,!1).bb(0,l2),q=new B.dB(q.a,q.b,q.c),p=x.d;q.q();){b4=q.d
c7=(b4==null?p.a(b4):b4).b[0]
c7.toString
w.push(B.ar(c7,k3))}if(B.bh(w,0,x.S).aS(0,new A.c2l(w)))return new E.L(l1,C.j,B.K(x.a))}w=$.dPm()
if(w.b.test(l2)&&k7.length>1){o=k7[k7.length-2]
c8=Math.abs(o.a)-Math.abs(c6.a)
if(c8>0)return n.$2(o,c8)}w=$.dOl()
q=k9.es
if(w.b.test(q)){w=$.d9c()
w=w.b.test(l2)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dPT().p(l2)
c9=w==null?k3:w.b[1]
if(c9!=null&&C.h.a6(A.bv(c9)*100)===Math.abs(c6.a))return new E.L(l1,C.j,B.K(x.a))
w=$.dOL().p(l2)
d0=w==null?k3:w.b[1]
if(d0!=null)k9.bS="no it was "+d0
w=$.dMo().p(l2)
d1=w==null?k3:w.b[1]
if(d1!=null)k9.bS="put that in a new category "+d1
d2=$.dNm().p(l2)
if(d2!=null)if(d2.b[1]==null){w=B.c("already",!1,!1,!1)
w=w.b.test(l2)}else w=!0
else w=!1
if(w)k9.bS=k5
d3=$.dPE().p(l2)
if(d3!=null){w=d3.b
d4=w[2]
if(d4==null){q=w[3]
q.toString
d4=q}d5=w[1]
if(d5==null){w=w[4]
w.toString
d5=w}if(A.bv(d4)*100<Math.abs(c6.a))k9.bS=d4+" of that was "+d5}w=$.dMT().p(l2)
d6=w==null?k3:w.b[1]
if(d6!=null){w=B.c("\\b(?:back|return|refund)",!1,!1,!1)
w=w.b.test(l2)}else w=!1
if(w)k9.bS="minus "+d6
w=$.dME().p(l2)
d7=w==null?k3:w.b[1]
if(d7!=null){w=B.c("^(?:that|it|this|the last one)$",!1,!1,!1)
k9.bS=w.b.test(d7)?k5:"delete "+d7}if(c6===C.a.gG(l1))for(w=$.dNL(),s=0;s<31;++s){q=w[s]
d8=q.b
b4=q.a.p(l2)
if(b4==null)continue
w=b4.b
if(w.length-1>0){q=w[1]
q.toString}else q=""
q=B.h9(d8,"{1}",q,0)
if(w.length-1>1){w=w[2]
w.toString}else w=""
k9.bS=B.h9(q,"{2}",w,0)
break}w=$.dNy().p(l2)
d9=w==null?k3:w.b[1]
if(!(C.a.u($.dMC(),new A.c2m(l2))&&l0.rk(l2)==null))w=d9!=null&&C.h.a6(A.bv(d9)*100)===Math.abs(c6.a)
else w=!0
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dNC()
if(!w.b.test(l2)){w=$.dPN()
if(w.b.test(l2)){w=$.dOx()
q=k9.es
w=!w.b.test(q)}else w=!1}else w=!0
if(w)return new E.L(l1,C.j,B.K(x.a))
e0=$.dNQ().p(l2)
e1=$.dPq().p(l2)
if(c6===C.a.gG(l1))w=(e0==null?e1:e0)!=null
else w=!1
if(w){if(e0!=null)e2=A.dlh(e0)
else{e1.toString
e2=1-A.dlh(e1)}if(e2>0&&e2<1)return n.$2(c6,C.h.a6(Math.abs(c6.a)*e2))}w=$.dO6().p(l2)
e3=w==null?k3:w.b[1]
if(e3!=null)k9.bS="add a note "+e3
w=$.dOW()
if(w.b.test(l2))k9.bS=k4
e4=new A.c2r(k7)
e5=$.dPf().p(l2)
e6=$.dNs().p(k9.es)
w=!1
if(e5!=null)if(e6!=null){w=e5.b[1]
w.toString
w=C.h.a6(A.bv(w)*100)
q=e6.b[1]
q.toString
q=w*A.iY(q)===Math.abs(c6.a)
w=q}if(w)return new E.L(l1,C.j,B.K(x.a))
e7=$.dP6().p(l2)
if(e7!=null){w=e7.b[1]
w.toString
a8=C.h.a6(A.bv(w)*100)
if(a8>0&&a8<Math.abs(c6.a))return n.$2(c6,a8)}e8=$.dbO().p(l2)
if(e8!=null){w=e8.b[1]
w.toString
w=e4.$1(w)!=null}else w=!1
if(w)k9.bS="delete "+B.e(e8.b[1])
e9=$.dNb().p(l2)
if(e9!=null){w=e9.b[1]
w.toString
w=e4.$1(w)!=null}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
f0=$.dMN().p(l2)
if(f0!=null){w=f0.b[1]
w.toString
f1=e4.$1(w)
if(f1!=null){f1.db=null
f1.db=f1.aZ()
k7=f1.d
f1.d=B.aj(B.C(k7),B.I(k7),B.a9(k7)-1,0,0,0,0)
k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.aM([f1],x.a))}}f2=$.dNW().p(l2)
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
if(w)return n.$2(o,a8)}f3=$.dPh().p(l2)
if(f3!=null){w=f3.b
q=w[2]
q.toString
f4=new B.k(k7,new A.c2n(C.h.a6(A.bv(q)*100)),x.i)
if(f4.gC(0)===1){k7=f4.gZ(0)
w=w[1]
w.toString
return n.$2(k7,C.h.a6(A.bv(w)*100))}}f5=$.dPG().p(l2)
if(f5!=null){w=f5.b
q=w[1]
q.toString
o=e4.$1(q)
if(o!=null){k7=w[2]
k7.toString
return n.$2(o,C.h.a6(A.bv(k7)*100))}}f6=$.dPr().p(l2)
if(f6!=null){w=f6.b
q=w[2]
q.toString
o=e4.$1(q)
if(o!=null){k7=o.a
w=w[1]
w.toString
return n.$2(o,Math.abs(k7)+C.h.a6(A.bv(w)*100))}}if(k7.length===2){w=$.dPK()
w=w.b.test(l2)}else w=!1
if(w)k9.bS=k6
f7=$.dMU().p(l2)
if(f7!=null){w=f7.b[1]
w.toString
w=e4.$1(w)!=null
b4=f7}else{b4=k3
w=!1}if(w)k9.bS="delete "+B.e(b4.b[1])
f8=$.dMS().p(l2)
w=!1
if(f8!=null){q=f8.b
p=q[1]
p.toString
if(e4.$1(p)!=null){w=q[2]
w.toString
w=A.dh(A.d2(w).a).length!==0}b4=f8}else b4=k3
if(w){w=b4.b
k9.bS="delete "+B.e(w[1])+", "+B.e(w[2])}w=$.dPM().p(l2)
f9=w==null?k3:w.b[1]
w=c6.db
g0=w==null?k3:Math.abs(w.a)
if(f9!=null&&g0!=null&&C.h.a6(g0/2)===Math.abs(c6.a))return n.$2(c6,C.h.a6(g0/A.iY(f9)))
g1=B.a2(new B.k(k7,new A.c2o(),x.i))
if(g1!=null){w=$.dMa()
w=w.b.test(l2)}else w=!1
if(w){for(w=k7.length,s=0;s<w;++s){o=k7[s]
o.b=g1.b
o.f=g1.f
o.as=null
o.y=g1.y}k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.bu(k7,x.a))}g2=$.dNU().p(l2)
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
return n.$2(o,C.h.a6(A.bv(k7)*100))}}g3=$.dNV().p(l2)
if(g3!=null){w=g3.b
q=w[1]
q.toString
g4=e4.$1(q)
if(g4!=null){k7=g4.a
w=w[2]
w.toString
return n.$2(g4,Math.abs(k7)+C.h.a6(A.bv(w)*100))}}g5=$.dPj().p(l2)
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
return new E.L(l1,C.j,B.aM([g6,g7],x.a))}}g8=$.dNS().p(l2)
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
return new E.L(l1,C.j,B.aM([g6,g7],x.a))}}g9=$.dO2().p(l2)
if(g9!=null){w=g9.b
q=w[1]
if(q==null)q=w[2]
w=q==null?w[3]:q
w.toString
if(e4.$1(w)!=null)k9.bS=k7.length===1?k5:"delete "+w}if(k7.length>1){w=$.dMt()
w=w.b.test(l2)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dPD().p(l2)
h0=w==null?k3:w.b[1]
if(h0!=null)if(k7.length===1&&e4.$1(h0)!=null)k9.bS=k5
if(k7.length>1){h1=$.dO4().p(l2)
w=h1==null
h2=w?k3:h1.b[1]
if(h2==null)h2=w?k3:h1.b[2]
if(h2!=null&&e4.$1(h2)!=null)k9.bS="delete "+h2
g=$.dN4().p(l2)
if(g!=null){w=g.b[1]
w.toString
w=e4.$1(w)!=null}else w=!1
if(w){w=g.b
k9.bS="everything except "+B.e(w[1])+" was "+B.e(w[2])}h3=$.dN7().p(l2)
if(h3!=null&&C.a.gD(k7).c.length!==0)k9.bS=(C.a.gD(k7).c+" and "+c6.c+" "+B.e(h3.b[1])).toLowerCase()}h4=$.dPJ().p(l2)
if(h4!=null){w=h4.b
q=w[1]
q.toString
h5=e4.$1(q)
if(h5!=null){q=w[2]
q.toString
q=A.dh(A.d2(q).a).length!==0
o=h5}else{o=k3
q=!1}if(q){o.db=null
o.db=o.aZ()
k7=w[2]
k7.toString
o.c=A.lC(k7)
k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.aM([o],x.a))}}a9=$.dNN().p(l2)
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
return n.$2(g6,Math.abs(k7)+Math.abs(w))}}h6=$.dPu().p(l2)
if(h6==null)h7=k3
else{w=h6.b
q=w[1]
if(q==null){w=w[2]
w.toString}else w=q
h7=e4.$1(w)}if(h7!=null)return n.$2(h7,Math.abs(h7.a)*2)
h8=$.dOM().p(l2)
if(h8==null)h9=k3
else{w=h8.b[1]
w.toString
h9=e4.$1(w)}if(h9!=null){h9.db=null
h9.db=h9.aZ()
k7=h8.b[2]
k7.toString
h9.c=A.lC(k7)
k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.aM([h9],x.a))}if(c6===C.a.gG(l1)){i0=Math.abs(c6.a)
w=$.dPZ()
if(w.b.test(l2)&&i0>=1000)return n.$2(c6,C.e.a7(i0,10))
w=$.dPY()
if(w.b.test(l2))return n.$2(c6,i0*10)
w=$.dPR()
if(w.b.test(l2))return n.$2(c6,i0*2)
w=$.dPV().p(l2)
d4=w==null?k3:w.b[1]
if(d4==null){w=$.dP5().p(l2)
d4=w==null?k3:w.b[1]}a8=d4==null?0:C.h.a6(A.bv(d4)*100)
if(a8>i0&&a8<=i0*2)return n.$2(c6,a8)}i1=$.dPF().p(l2)
if(i1!=null){w=i1.b
q=w[1]
q.toString
q=e4.$1(q)
q=q==null?k3:Math.abs(q.a)
w=w[2]
w.toString
w=q===C.h.a6(A.bv(w)*100)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dO0()
if(w.b.test(l2)){c6.db=null
c6.db=c6.aZ()
c6.y=null
c6.Q=!1
c6.b=c6.as=null
k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.aM([c6],x.a))}i2=$.dMd().p(l2)
if(i2!=null){w=x.X
l=B.a2(new B.k(new B.i6(new B.am(l1,new A.c2p(),B.r(l1).i("am<1,j?>")),w),new A.c2q(i2),w.i("k<w.E>")))
if(l!=null)k9.bS=B.e(i2.b[1])+" in a new category "+l}w=$.dNh().p(l2)
i3=w==null?k3:w.b[1]
if(i3!=null){a8=C.h.a6(A.bv(i3)*100)
i0=Math.abs(c6.a)
if(a8>i0&&a8<=i0*3/2)return n.$2(c6,a8)}w=$.dMi().p(l2)
i4=w==null?k3:w.b[1]
if(i4!=null){w=$.dbM()
q=k9.es
w=w.b.test(q)}else w=!1
if(w)k9.bS="delete "+i4
w=$.dOn()
if(w.b.test(l2)){w=B.c("\\bhalf\\b",!1,!1,!1)
q=k9.es
w=w.b.test(q)}else w=!1
if(w)return new E.L(l1,C.j,B.K(x.a))
w=$.dNv()
if(w.b.test(l2)&&k7.length>1)return new E.L(l1,C.j,B.K(x.a))
w=$.dNK().p(l2)
i5=w==null?k3:w.b[1]
if(i5!=null&&k7.length>1&&C.h.a6(A.bv(i5)*100)===C.a.ca(k7,0,new A.c2i(),x.S))return new E.L(l1,C.j,B.K(x.a))
w=$.dMc().p(k9.es)
i6=w==null?k3:w.b[1]
if(i6!=null){w=$.dMj()
w=w.b.test(l2)}else w=!1
if(w)k9.bS=l2+" "+i6
w=$.dPk()
if(w.b.test(l2)&&k7.length>1)k9.bS=k6
k7=$.dMy().p(l2)
d5=k7==null?k3:k7.b[1]
if(d5!=null&&!c6.Q&&c6.y==null&&!C.c.ae(d5.toLowerCase(),"a ")){c6.db=null
c6.db=c6.aZ()
c6.c=A.lC(d5)
k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.aM([c6],x.a))}k7=$.dML().p(l2)
i7=k7==null?k3:k7.b[1]
if(i7!=null)k9.bS="that was "+(C.c.ae(i7,"the ")?"on ":"")+i7
k7=$.dMM()
if(k7.b.test(l2)){i8=c6.d
c6.db=null
c6.db=c6.aZ()
c6.d=B.aj(B.C(i8),B.I(i8),B.a9(i8)-1,0,0,0,0)
k9.bV=k9.b_=k9.bk=""
return new E.L(l1,C.j,B.aM([c6],x.a))}k7=$.dOE().p(l2)
i9=k7==null?k3:k7.b[1]
if(i9!=null)return n.$2(c6,Math.abs(c6.a)+C.h.a6(A.bv(i9)*100))
k7=$.dOs().p(l2)
k7=k7==null?k3:k7.b[1]
j0=A.iY(k7==null?"":k7)
if(j0>1)return n.$2(c6,Math.abs(c6.a)*j0)
k7=$.dPS()
if(k7.b.test(l2))return new E.L(l1,C.j,B.K(x.a))
k7=$.dMW()
if(k7.b.test(l2))k9.bS=k5
j1=$.dNE().p(l2)
if(j1!=null){k7=j1.b
w=k7[1]
k9.bS="minus "+B.e(w==null?k7[2]:w)}k7=$.dP_()
if(k7.b.test(l2))k9.bS="start over"
k7=$.dOq().p(l2)
j2=k7==null?k3:k7.b[1]
if(j2!=null){a8=C.h.a6(A.bv(j2)*100)
i0=Math.abs(c6.a)
if(C.e.S(i0,100)===0&&a8>i0&&a8<i0+100)return n.$2(c6,a8)}j3=$.dOY().p(l2)
k7=j3==null
j4=k7?k3:j3.b[1]
if(j4==null)j4=k7?k3:j3.b[2]
if(j4!=null)k9.bS="no it was "+j4
k7=$.dM9()
w=k9.es
j5=k7.b.test(w)&&c6===C.a.gG(l1)?$.dPd().p(l2):k3
k7=$.dOy().p(l2)
if(k7==null)k7=j5
k7=k7==null?k3:k7.b[1]
j6=A.iY(k7==null?"":k7)
if(j6>1)return n.$2(c6,Math.abs(c6.a)*j6)
j7=$.dPU().p(l2)
if(j7!=null){k7=j7.b
w=k7[2]
if(w==null){k7=k7[3]
k7.toString}else k7=w
a8=C.h.a6(A.bv(k7)*100)
i0=Math.abs(c6.a)
if(a8>i0&&a8<i0*2)return n.$2(c6,a8)}j8=$.dOe().p(l2)
if(j8!=null){k7=j8.b
k9.bS="plus "+B.e(k7[1])+" "+B.e(k7[2])}k7=$.dN6()
if(k7.b.test(l2)){a8=k9.jY
return a8>Math.abs(c6.a)?n.$2(c6,a8):new E.L(l1,C.j,B.K(x.a))}if(c6.z!=null){k7=$.dOh()
k7=k7.b.test(l2)}else k7=!1
if(k7)k9.bS="not monthly"
if(c6.z==null)j9=k3
else{k7=$.dNf().p(l2)
j9=k7==null?k3:k7.b[1]}if(j9!=null)return n.$2(c6,C.h.a6(A.bv(j9)*100))
k7=$.dO1()
if(k7.b.test(l2))return new E.L(l1,C.j,B.K(x.a))
k7=$.dN0().p(l2)
if(k7==null)k0=k3
else{k7=k7.b[1]
k0=k7==null?k3:k7.toLowerCase()}if(k0!=null){switch(k0){case"third":k7=3
break
case"quarter":k7=4
break
default:k7=2
break}return n.$2(c6,C.h.a6(Math.abs(c6.a)/k7))}k7=$.dOT().p(l2)
k1=k7==null?k3:k7.b[1]
if(k1!=null&&A.dh(A.d2(k1).a).length!==0)k9.bS=k1+" "+C.h.av(Math.abs(c6.a)/100,2)
k2=$.dOU().p(l2)
if(k2!=null){k7=k2.b[1]
k7.toString
k7=A.dh(A.d2(k7).a).length!==0}else k7=!1
if(k7){a8=C.h.av(Math.abs(c6.a)/100,2)
k7=k2.b
w=k7[1]
k7=k7[2]==null?a8:C.h.av(A.bv(a8)/2,2)
k9.bS=B.e(w)+" "+k7}return k3},
x(d){return B.c(d,!1,!1,!1)},
iY(d){var w=B.b2(d,null)
if(w==null)w=D.XW.h(0,d.toLowerCase())
return w==null?0:w},
d64(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dQt()
if(q.b.test(e)){q=$.dQA()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dRt()
if(q.b.test(e)){w=$.uz
$.uz=!0
v=A.aqf(A.ET(d))
$.uz=w
q=!A.a__(d).Pv(A.a__(v))}else q=!1
if(q)return!1
q=C.c.X(d)
u=C.c.X(e)
t=q+" # "+u
if(f){s=$.dQv()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.a.u($.dRn(),new A.c44(t))&&!A.ehK(d,e))return!0
if(A.ehx(q,u))return!0
q=B.c("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1,!1)
if(!q.b.test(e)&&A.c3s(d,e))return!0
q=$.qa()
if(!q.b.test(e))return!1
q=$.dR4().p(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.c("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1,!1)
q=q.b.test(r)&&A.dh(A.d2(r).a).length!==0}else q=!1
return q},
ehK(d,e){var w,v,u=$.dRo()
if(u.b.test(d)){u=B.c("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dh(A.d2(d).a)
v=A.dh(A.d2(e).a)
return w.length!==0&&v.length!==0&&C.a.gD(C.a.gG(w).e.a)!==C.a.gD(C.a.gG(v).e.a)},
ehI(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.c("\\btwice\\b",!1,!1,!1),"2 times"),o=g.b
if(o.length===1){w=$.dc2()
w=w.b.test(p)}else w=!1
if(w)d.kv=p
w=g.a
if(w.length===f.length){v=$.dRw()
v=v.b.test(h)}else v=!1
if(v){v=B.bh(w,0,x.a)
u=B.J(v)
d.nG=new B.er(new B.k(v,new A.c4d(f),u.i("k<w.E>")),new A.c4e(),u.i("er<w.E,m>")).ca(0,-1,new A.c4f(),x.S)}v=!1
if(o.length===0){u=g.c
if(u.gC(u)===1){u=$.a4x()
if(u.b.test(h)){v=$.qa()
v=!v.b.test(h)}}}if(v)d.dW=C.a.bn(w,g.c.gZ(0))
if(o.length===1){o=$.dQm()
o=o.b.test(h)}else o=!1
if(o)d.mY=!0
t=d.e0
d.e0=""
if(t.length!==0){d.lH=t
return}o=f.length
v=!0
if(o!==0)if(!d.ft)if(w.length===o){o=$.dRz()
if(!o.b.test(h)){o=$.azk()
o=o.b.test(h)||!e.f3(h)}else o=v}else o=v
else o=v
else o=v
if(o)return
o=B.d([],x.t)
for(v=B.bh(w,0,x.a),u=J.an(v.a),v=v.b,s=new B.bP(u,v);s.q();){r=s.c
r=r>=0?new B.b(v+r,u.gE()):B.a4(B.aY())
q=r.a
if(!A.BJ(r.b,f[q]))o.push(q)}v=o.length
if(v>1)return
w=v!==0&&f[C.a.gZ(o)].c.length!==0&&w[C.a.gZ(o)].c!==f[C.a.gZ(o)].c&&w[C.a.gZ(o)].a===f[C.a.gZ(o)].a
d.nF=w
if(o.length!==0&&!w)return
d.lH=h
d.lI=f},
ehF(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.ea.length===0?m:$.dRy().p(f)
if(l!=null){w=l.b
d.bS=B.e(w[1])+"."+B.e(w[2])}w=$.a4x()
if(w.b.test(f))return!1
v=$.dQh().p(f)
u=$.dQg().p(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.d2W(e,w)
if(s.length<2)return!1
w=B.d([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.ea=w
d.bV=d.b_=d.bk=""
return!0}w=$.dbX().p(f)
o=w==null?m:w.b[1]
if(o==null||!e.f3(o))return!1
n=C.c.F(d.bk,". ","")
if(d.ea.length===0&&n.length===0)return!1
w=B.d([],x.s)
r=d.ea
if(r.length===0)w.push(n)
else C.a.A(w,r)
w.push(o)
s=A.d2W(e,C.a.ac(w," and "))
if(s.length<2)return!1
d.ea=s
d.bV=d.b_=d.bk=""
return!0},
EU(d,e){var w,v=A.d2(e).a,u=B.a2(new B.k(v,new A.c3u(),B.r(v).i("k<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
ehA(d6,d7,d8,d9,e0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4=null,d5=$.dQu().p(d9)
if((d5==null?d4:d5.b[5])!=null){w=new A.c3Q()
v=d5.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d6.bS=B.e(v[5])+" "+C.h.av(s,2)
return d4}}r=d6.nH
q=d6.nI
p=d6.jb
d6.nH=null
d6.nI=!1
d6.jb=""
w=B.r(d8)
v=w.i("k<1>")
o=B.aE(new B.k(d8,new A.c3x(),v))
if(o==null)return d4
if(r!=null&&r.a<d8.length){u=$.dQU()
if(u.b.test(d9)){n=d8[r.a]
n.bv(r.b)
d6.bV=d6.b_=d6.bk=""
return new E.L(d8,C.j,B.aM([n],x.a))}u=$.dRJ()
if(u.b.test(d9))return new E.L(d8,C.j,B.K(x.a))}m=$.dRK().p(d9)
if(m==null)m=$.dRq().p(d9)
l=$.dQK().p(d9)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
u=k.b[1]
u.toString
s=A.EU(o,u)
if(s===j)return new E.L(d8,C.j,B.K(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d6.nH=new B.b(C.a.bn(d8,o),j)
o.db=null
o.db=o.aZ()
o.bv(s)
d6.bV=d6.b_=d6.bk=""
return new E.L(d8,C.j,B.aM([o],x.a))}}if(q){u=$.dQx()
u=u.b.test(d9)}else u=!1
if(u){d6.nI=!0
return new E.L(d8,C.j,B.K(x.a))}i=$.dQC().p(d9)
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
s=A.EU(o,u)}u=B.c("\\b(?:them|him|her|with|over|handed)\\b",!1,!1,!1)
g=u.b.test(d9)
u=o.a
t=g?1:1.35
if(s>Math.abs(u)*t&&C.e.S(s,500)===0){d6.nI=!0
d6.jY=s
d6.bV=d6.b_=d6.bk=""
return new E.L(d8,C.j,B.K(x.a))}}f=d6.kt
u=!1
if(f!=null){t=d6.i8
if(t.length!==0)if(f<d8.length)if(C.a.aS(t,new A.c3y(d8))){u=$.dc3()
u=u.b.test(d9)}}if(u){n=d8[f]
w=B.d([],x.R)
for(v=d6.i8,u=v.length,e=0;e<v.length;v.length===u||(0,B.p)(v),++e)w.push(d8[v[e]])
n.bv(C.a.ca(w,Math.abs(n.a),new A.c3z(),x.S))
for(v=w.length,e=0;e<v;++e){d=w[e]
d.db=null
d.e=!1}d6.i8=B.d([],x.t)
d6.kt=null
d6.ma=!1
d6.bV=d6.b_=d6.bk=""
v=B.aM([n],x.a)
v.A(0,w)
return new E.L(d8,C.j,v)}a0=d6.dW
a1=d6.bw
a2=d6.e1
d6.dW=-1
d6.bw=!1
d6.e1=""
a3=$.dQQ().p(d9)
if(a3!=null&&o===C.a.gG(d8)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){u=a3.b[2]
u.toString
s=A.EU(o,u)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aZ()
o.bv(s)
d6.bV=d6.b_=d6.bk=""
return new E.L(d8,C.j,B.aM([o],x.a))}}a4=d6.iw
d6.iw=""
if(a4.length!==0){s=$.d1c().p(d9)
if(s!=null){u=s.b[1]
u.toString
u=A.EU(o,u)<Math.abs(o.a)}else u=!1
if(u){d6.bV=d6.b_=d6.bk=""
d6.bS=B.e(s.b[1])+" of that was "+a4
return d4}}u=$.dRC().p(d9)
a5=u==null?d4:u.b[1]
if(a5!=null&&d7.f3(a5)){d6.iw=a5
return new E.L(d8,C.j,B.K(x.a))}a6=d6.kv
d6.kv=""
a7=a6.length===0?d4:$.dQT().p(d9)
if(a7!=null){u=$.dc2().p(a6).b
t=u.index
u=u[1].length
a8=a7.b[1]
a8.toString
a9=C.c.dk(a6,t,t+u,a8)
s=E.pf(d7.b2(C.j,a9,e0).b)
if(s!=null){o.db=null
o.db=o.aZ()
o.bv(Math.abs(s.a))
d6.kv=a9
d6.bV=d6.b_=d6.bk=""
return new E.L(d8,C.j,B.aM([o],x.a))}}b0=$.dQb().p(d9)
if(b0!=null){u=b0.b
t=u[2]
t.toString
b1=d7.vI(t,"")
b2=u[1].toLowerCase()
if(b1!=null&&C.a.u(d8,new A.c3I(b2))){w=B.d([],x.R)
for(v=d8.length,e=0;e<d8.length;d8.length===v||(0,B.p)(d8),++e){n=d8[e]
if(n.e)u=!(n.x!=null&&n.w!=null)&&!n.at&&n.c.toLowerCase()!==b2
else u=!1
if(u)w.push(n)}for(v=w.length,e=0;e<w.length;w.length===v||(0,B.p)(w),++e){n=w[e]
n.db=null
n.db=n.aZ()
n.b=b1
n.y=null
n.f=n.Q=!1
n.as=null}d6.bV=d6.b_=d6.bk=""
return new E.L(d8,C.j,B.bu(w,x.a))}}u=$.dQe()
if(u.b.test(d9)){d6.bw=!0
return new E.L(d8,C.j,B.K(x.a))}if(a1){u=$.dR1()
u=u.b.test(d9)}else u=!1
if(u)return new E.L(d8,C.j,B.K(x.a))
b3=$.dQ_().p(d9)
if(b3!=null){u=b3.b[1]
u.toString
s=A.EU(o,u)
b4=Math.abs(o.a)
if(s>0&&s<b4&&C.e.S(b4,s)===0&&C.e.fa(b4,s)<32)return new E.L(d8,C.j,B.K(x.a))}b5=$.dRA().p(d9)
if(b5!=null)d6.bS="rounded up to "+B.e(b5.b[1])
b6=new A.c3v(d8)
b7=new A.c3w(d6,d8)
if(a0<0||a0>=d8.length)b8=d4
else{u=$.dQ5().p(d9)
b8=u==null?d4:u.b[1]}if(b8!=null){u=B.a2(d7.b2(C.j,"lunch 1 "+b8,e0).b)
b9=u==null?d4:u.d
if(b9!=null)return b7.$2(B.d([d8[a0]],x.R),new A.c3J(b9))}c0=$.dQM().p(d9)
if(c0!=null){c1=new B.k(d8,new A.c3K(),v).gC(0)
if(c1!==2)u=c1>2&&c0.b[1]!=="two"
else u=!0
if(u){d6.bV=d6.b_=d6.bk=""
return d7.b2(d8,"put them together",e0)}}u=p.length!==0
if(u){c2=$.dRb().p(d9)
if(c2==null)b1=d4
else{t=c2.b[2]
t.toString
b1=d7.vI(C.c.F(t,B.c("^ (?:in|into|under|to) (?:the )?",!1,!1,!1),""),"")}if(b1!=null)return b7.$2(b6.$1(p),new A.c3L(b1))
t=$.dbY()
if(t.b.test(d9))return b7.$2(b6.$1(p),new A.c3M())}t=$.dRi()
if(t.b.test(d9)){if(u)c3=b6.$1(p)
else{u=d6.mX
if(u.length===0){u=B.d([],x.R)
c3=u}else{u=A.dll(u)
t=B.r(u).i("iL<1,aQ>")
u=B.y(new B.iL(u,b6,t),t.i("w.E"))
c3=u}}if(J.bg(c3)!==0){d6.mX=""
return b7.$2(c3,new A.c3N())}}u=$.a4x()
t=!1
if(!u.b.test(d9)){u=$.dQs()
if(u.b.test(d9)){u=$.dR2()
if(!u.b.test(d9))if(d7.f3(d9)){u=$.dRu()
u=u.b.test(d9)}else u=!0
else u=t}else u=t}else u=t
if(u)return new E.L(d8,C.j,B.K(x.a))
c4=d6.fj
d6.fj=!1
if(c4){u=$.qa()
u=u.b.test(d9)}else u=!1
if(u){s=$.d1c().p(d9)
if(s!=null){u=s.b[1]
u.toString
c1=A.EU(o,u)
if(c1>0)return b7.$2(B.d([o],x.R),new A.c3O(c1))}}u=$.dRD()
if(u.b.test(d9)){d6.fj=!0
return new E.L(d8,C.j,B.K(x.a))}c5=new A.c3R()
u=o.db
j=u==null?d4:Math.abs(u.a)
u=$.dQl().b
if(u.test(d9)&&j!=null&&j!==Math.abs(o.a)&&J.q(c5.$1(j),c5.$1(Math.abs(o.a))))return new E.L(d8,C.j,B.K(x.a))
if(u.test(d9)){d6.fj=!0
c1=Math.abs(o.a)
f=C.e.a7(c1,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new E.L(d8,C.j,B.K(x.a))
return b7.$2(B.d([o],x.R),new A.c3P(f,c1))}u=$.dQ9()
if(u.b.test(d9))return b7.$2(B.d([o],x.R),new A.c3A())
c6=$.dQV().p(d9)
if(c6!=null){u=c6.b[1]
u.toString
u=d7.vI(u,"")==o.b}else u=!1
if(u){u=c6.b[2]
u.toString
b1=d7.vI(u,"")
u=b1==null
if(!u&&b1!==o.b)return b7.$2(B.d([o],x.R),new A.c3B(b1))
if(u)return b7.$2(B.d([o],x.R),new A.c3C(c6))}u=$.dR6()
if(u.b.test(d9)){w=B.d([],x.R)
for(v=d8.length,e=0;e<d8.length;d8.length===v||(0,B.p)(d8),++e){n=d8[e]
if(n.e)u=!(n.x!=null&&n.w!=null)&&!n.at
else u=!1
if(u)w.push(n)}return b7.$2(w,new A.c3D())}c7=$.dRj().p(d9)
u=B.d([],x.R)
for(t=d8.length,e=0;e<d8.length;d8.length===t||(0,B.p)(d8),++e){n=d8[e]
if(n.e)a8=!(n.x!=null&&n.w!=null)&&!n.at
else a8=!1
if(a8)u.push(n)}t=!1
if(c7!=null)if(u.length===2)if(C.a.aS(u,new A.c3E())){t=u[0]
a8=t.c
c8=u[1]
t=a8!==c8.c&&Math.abs(t.a)!==Math.abs(c8.a)}if(t){t=u[0].a
a8=u[1].a
c8=c7.b
n=u[Math.abs(t)>Math.abs(a8)===(c8[1]!=null)?0:1]
d9=C.c.dk(d9,c8.index,c7.gbp(),"the "+n.c)
d6.bS=d9}c9=$.dRF().p(d9)
if(c9!=null){n=B.aE(new B.k(d8,new A.c3F(c9),v))
if(n!=null){d9=C.c.dk(d9,c9.b.index,c9.gbp(),"the "+n.c)
d6.bS=d9}}v=$.dQr().p(d9)
if(v==null)d0=d4
else{v=v.b[1]
d0=v==null?d4:v.toLowerCase()}if(d0!=null){d1=C.a.dz(d8,new A.c3G(d0))
v=B.d([],x.s)
u=d1<0?d8.length:d1
w=B.b0(d8,u,d4,w.c)
u=w.$ti
w=new B.b5(w,w.gC(0),u.i("b5<aN.E>"))
u=u.i("aN.E")
while(w.q()){t=w.d
if(t==null)t=u.a(t)
if(t.e&&t.c.length!==0)v.push(t.c)}if(v.length===1)d6.jb=C.a.gZ(v).toLowerCase()
if(v.length>1)d6.mX=C.a.ac(v," and ")
if(v.length!==0)return new E.L(d8,C.j,B.K(x.a))}d2=d8.length<2?d4:$.dR0().p(d9)
if(d2!=null){w=d2.b[1]
w.toString
d6.e1=w
return new E.L(d8,C.j,B.K(x.a))}w=$.dR_().p(d9)
if(w==null)d3=d4
else{w=w.b[1]
d3=w==null?d4:w.toLowerCase()}if(d3!=null&&C.a.u(d8,new A.c3H(d3))){if(a2.length!==0){d6.bS="the "+d3+" "+a2
return d4}d6.jb=d3}return d4},
ehJ(c5,c6,c7,c8,c9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null,c4=$.dQS()
if(c4.b.test(c8))c5.bS="new category"
w=A.eht(c5,c6,c7,c8,c9)
if(w!=null)return w
c4=x.R
v=B.d([],c4)
for(u=c7.length,t=0;t<c7.length;c7.length===u||(0,B.p)(c7),++t){s=c7[t]
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c4i(v)
if(v.length!==0){p=$.dQz().p(c8)
if(p!=null){u=p.b
r=u[1]
o=("all "+B.e(r==null?u[2]:r)).toLowerCase()}else{u=$.dQy().p(c8)
if(u==null)o=c3
else{u=u.b[1]
u=u==null?c3:u.toLowerCase()
o=u}}if(o!=null){n=o==="both"?2:A.iY(C.a.gG(o.split(" ")))
m=n===0?v:B.b0(v,v.length-n,c3,x.a)
if(n<=v.length&&J.bg(m)>1){for(c4=J.an(m);c4.q();){v=c4.gE()
v.db=null
v.db=v.aZ()
u=v.a
r=Math.abs(C.h.a6(Math.abs(u)/2))
v.a=u<0?-r:r}c5.bV=c5.b_=c5.bk=""
return new E.L(c7,C.j,B.bu(m,x.a))}}l=$.dQf().p(c8)
u=l==null
k=u?c3:l.b[1]
if(k==null)k=u?c3:l.b[2]
if(k!=null&&q.$1(k))c5.bS=k+" was "+B.e(l.b[3])
u=$.dQF().p(c8)
j=u==null?c3:u.b[1]
if(j!=null)c5.bS="that was "+C.a.gG(j.split(" "))+"'s treat"
i=$.dQY().p(c8)
if(i!=null){u=i.b
r=u[1]
r.toString
if(q.$1(r))c5.bS="delete "+B.e(u[1])
else{r=B.c("^(?:it|that|this)$",!1,!1,!1)
h=u[1]
h.toString
if(r.b.test(h))c5.bS="that was "+B.e(u[2])+"'s treat"}}g=$.dQL().p(c8)
if(g!=null){u=g.b[2]
u.toString
u=q.$1(u)}else u=!1
if(u){u=g.b
c5.bS="I meant "+B.e(u[1])+" instead of "+B.e(u[2])}u=$.dQJ().p(c8)
f=u==null?c3:u.b[1]
if(f!=null)c5.bS="no it was "+f
e=$.dR7().p(c8)
u=e==null
d=u?c3:e.b[1]
if(d==null)d=u?c3:e.b[2]
if(d!=null&&q.$1(d))c5.bS="delete "+d
u=$.dQ6().p(c8)
a0=u==null?c3:u.b[1]
u=$.dRf().p(c5.es)
a1=u==null?c3:u.b[1]
if(a0!=null&&a1!=null)c5.bS=a1+" "+a0
s=C.a.gG(v)
a2=$.dRl().p(c8)
if(a2!=null&&s===C.a.gG(c7)){v=a2.b[1]
v.toString
a3=A.EU(s,v)
a4=Math.abs(s.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){s.db=null
s.db=s.aZ()
s.bv(a3)
c5.bV=c5.b_=c5.bk=""
return new E.L(c7,C.j,B.aM([s],x.a))}}}a5=B.aE(c7)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dQP()
v=v.b.test(c8)}if(v){s=E.pf(c6.b2(C.j,c8,c9).b)
if(s!=null)v=!(s.x!=null&&s.w!=null)&&s.b==null&&s.y==null&&s.c.length!==0
else v=!1
if(v){s.y=a5.y
c5.bV=c5.b_=c5.bk=""
v=B.y(B.b0(c7,0,B.cD(c7.length-1,"count",x.S),B.r(c7).c),x.a)
v.push(s)
return new E.L(v,B.d([s],c4),F.aR)}}if(c7.length===0){v=$.dc5()
v=v.b.test(c8)}else v=!1
if(v)return new E.L(c7,C.j,B.K(x.a))
v=$.dc5().p(c8)
if(v==null)a6=c3
else{v=v.b[1]
a6=v==null?c3:v.toLowerCase()}if(a6!=null&&C.a.u(c7,new A.c4g(a6)))c5.bS="delete "+a6
a7=c5.jX
c5.jX=-1
v=!1
if(a7>=0)if(a7<c7.length){v=$.qa()
v=v.b.test(c8)}if(v){s=c7[a7]
a3=c6.b2(C.j,"lunch "+c8,c9).b
if(a3.length===1){s.bv(Math.abs(C.a.gZ(a3).a))
c5.bV=c5.b_=c5.bk=""
return new E.L(c7,C.j,B.aM([s],x.a))}}a8=$.dRv().p(c8)
if(a8!=null)c5.bS="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dQc().p(c8)
if(a9!=null){v=a9.b
if(v[4]==null){u=v[3]
u.toString
b0=u}else{u=v[3]
u.toString
u=B.dl(u)
b0=C.h.av((u==null?0:u)/100,2)}u=B.c("increase|raise",!1,!1,!1)
r=v[1]
r.toString
if(u.b.test(r)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c5.bS=v}b1=c5.pH
c5.pH=C.q6
v=$.dRE()
if(v.b.test(c8)){v=B.d([],x.u)
for(u=c7.length,t=0;t<c7.length;c7.length===u||(0,B.p)(c7),++t)v.push(c7[t].e)
c5.pH=v}v=$.dQa().p(c8)
if(v==null)b2=c3
else{v=v.b[1]
b2=v==null?c3:v.toLowerCase()}if(b1.length===c7.length&&b2!=null){v=x.a
u=B.K(v)
for(v=B.bh(c7,0,v),r=J.an(v.a),v=v.b,h=new B.bP(r,v);h.q();){b3=h.c
b3=b3>=0?new B.b(v+b3,r.gE()):B.a4(B.aY())
s=b3.b
if(b1[b3.a]&&!s.e&&s.c.toLowerCase()===b2)u.B(0,s)}for(v=B.c3(u,u.r,u.$ti.c),r=v.$ti.c;v.q();){h=v.d
if(h==null)h=r.a(h)
h.e=!0
h.db=null}if(u.a!==0){c5.bV=c5.b_=c5.bk=""
return new E.L(c7,C.j,u)}}b4=B.aE(new B.k(c7,new A.c4h(),B.r(c7).i("k<1>")))
v=$.dRg().p(c8)
if(v==null)v=$.dQk().p(c8)
b5=v==null?c3:v.b[1]
b6=$.dQB().p(c8)
v=b4==null
if(!v&&b6!=null){u=b6.b
r=u[1]
r.toString
b7=c6.vI(r,"")
r=u[2]
r.toString
b8=c6.vI(r,"")
r=b7==null
if(!((!r||b8!=null)&&b7!=b8)){h=!1
if(r)if(b8==null){b3=u[1]
b3.toString
if(c6.f3(b3)){h=u[2]
h.toString
h=c6.f3(h)}}}else h=!0
if(h){o=Math.abs(b4.a)
b9=C.e.a7(o,2)
c0=b4.aZ()
c0.db=null
c0.bv(b9)
v=b8==null
if(v){h=u[2]
h.toString
h=A.lC(h)}else h=""
c0.c=h
if(v)c0.b=null
else c0.fH(b8)
b4.db=null
b4.db=b4.aZ()
b4.bv(o-b9)
if(r){b4.b=null
v=u[1]
v.toString
b4.c=A.lC(v)}else b4.fH(b7)
c5.bV=c5.b_=c5.bk=""
v=x.a
u=B.y(c7,v)
u.push(c0)
return new E.L(u,B.d([c0],c4),B.aM([b4],v))}}u=b5==null
if(u){r=$.dQ3().p(c8)
c1=r==null?c3:r.b[1]}else c1=b5
if(c1!=null)v=!u&&v
else v=!0
if(v)return c3
v=B.a2(c6.b2(C.j,"lunch 1 on "+c1,c9).b)
c2=v==null?c3:v.d
if(c2==null)return c3
if(!u){s=b4.aZ()
s.db=null
s.d=c2
c5.bV=c5.b_=c5.bk=""
c5.jX=c7.length
v=x.a
u=B.y(c7,v)
u.push(s)
return new E.L(u,B.d([s],c4),B.K(v))}c4=B.d([],c4)
for(v=c7.length,t=0;t<c7.length;c7.length===v||(0,B.p)(c7),++t){s=c7[t]
if(s.e){u=s.d
u=B.C(u)===B.C(c2)&&B.I(u)===B.I(c2)&&B.a9(u)===B.a9(c2)}else u=!1
if(u)c4.push(s)}for(v=c4.length,t=0;t<c4.length;c4.length===v||(0,B.p)(c4),++t){s=c4[t]
s.db=null
s.db=s.aZ()
s.e=!1}c5.bV=c5.b_=c5.bk=""
return new E.L(c7,C.j,B.bu(c4,x.a))},
ehH(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
d.bS=C.c.v(a1,B.c("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1,!1),new A.c49())
w=$.dQ8()
if(w.b.test(a1)){w=$.dc3()
w=!w.b.test(a1)}else w=!1
if(!w)if(a0.length===0){w=$.dQ7()
w=w.b.test(a1)}else w=!1
else w=!0
if(w)return new E.L(a0,C.j,B.K(x.a))
w=$.azl()
if(w.b.test(a1))return d.ea.length===0?f:new E.L(a0,C.j,B.K(x.a))
w=!1
if(C.a.u(a0,new A.c4a())){v=B.c("[$\xa3\u20ac]",!1,!1,!1)
if(!v.b.test(a1)){v=$.dQd()
if(v.b.test(a1)){w=B.c("\\bfloor\\W*$",!1,!1,!1)
w=w.b.test(a1)||!C.a.u(A.dh(A.d2(a1).a),new A.c4b())}}}if(w)return new E.L(a0,C.j,B.K(x.a))
u=A.ehA(d,e,a0,a1,a2)
if(u!=null)return u
a1=d.bS
t=d.pI
d.pI=""
if(t.length!==0){w=B.c("^\\W*[a-z]",!1,!1,!1)
w=w.b.test(a1)}else w=!1
if(w){d.bS="of that "+t+" "+a1
return f}s=$.dQn().p(a1)
if(s!=null){w=s.b
v=w[2]
v.toString
d.pI=v
w=w[1]
w.toString
d.bS=w
return f}if(A.ehF(d,e,a1))return new E.L(a0,C.j,B.K(x.a))
r=A.ehJ(d,e,a0,a1,a2)
if(r!=null)return r
q=d.l1
w=$.dQo()
d.l1=w.b.test(a1)
if(q){w=$.dQZ()
w=w.b.test(a1)}else w=!1
if(w)return new E.L(a0,C.j,B.K(x.a))
w=B.r(a0).i("k<1>")
p=B.y(new B.k(a0,new A.c4c(),w),w.i("w.E"))
o=B.aE(p)
n=d.mb
w=$.dQj()
d.mb=w.b.test(a1)
m=d.oG
w=$.dQ2().p(a1)
w=w==null?f:w.b[1]
d.oG=w==null?"":w
l=d.nG
d.nG=-1
k=$.dR3().p(a1)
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
d.bV=d.b_=d.bk=""
return new E.L(a0,C.j,B.aM([j],x.a))}w=o!=null
if(w){h=m.length===0?f:$.dQ1().p(a1)
if(h!=null)d.bS="no, "+B.e(h.b[1])+" "+m+" ago"
v=$.dRI()
if(!v.b.test(a1)){v=$.dRh()
v=v.b.test(a1)}else v=!0
if(v){d.bV=d.b_=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}v=$.dRH()
if(v.b.test(a1))d.bS="add a note"
g=n?$.dQi().p(a1):f
if(g!=null)d.bS="no, on the "+B.e(g.b[1])}v=A.ehE(d,e,a0,a1,a2)
if(v==null)v=A.ehB(d,e,a0,a1,a2)
if(v==null)v=A.ehz(d,e,a0,p,a1,a2)
if(v==null)v=A.ehC(d,e,a0,a1,a2)
if(v==null){if(w)w=o.x!=null&&o.w!=null
else w=!0
w=w?f:A.ehD(d,e,a0,o,a1,a2)}else w=v
return w},
ehB(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.ku
d.ku=null
w=d.lH
d.lH=""
v=$.dRe()
if(v.b.test(a1)){d.ku=D.ecQ
d.bV=d.b_=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}if(a0.length===0&&f==null)return g
v=f!=null
if(v){u=$.dRG()
u=u.b.test(a1)}else u=!1
if(u){d.ku=f
return new E.L(a0,C.j,B.K(x.a))}if(v){t=f.a
w=f.b
v=$.dbZ()
if(v.b.test(a1)){v=e.b2(C.j,w+" "+a1+" "+t,a2).b
if(v.length!==0){d.bV=d.b_=d.bk=""
u=x.a
s=B.y(a0,u)
C.a.A(s,v)
return new E.L(s,v,B.K(u))}return g}v=$.d1b().p(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d9a()
u=!0
if(!v.b.test("and "+r)){v=$.dc_()
if(!v.b.test(r)){v=B.c("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.ku=new B.b(t+" "+r,w)
return new E.L(a0,C.j,B.K(x.a))}v=$.dc4().p(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.c("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1,!1),"")
if(e.f3(q)){d.ku=new B.b(t,q)
return new E.L(a0,C.j,B.K(x.a))}return g}v=$.a47()
u=d.bk
if(v.b.test(u)){v=$.dbZ()
v=!v.b.test(a1)&&e.f3(a1)}else v=!1
if(v){d.ku=new B.b(C.c.F(d.bk,B.c("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1,!1),""),a1)
d.bV=d.b_=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}p=$.dQG().p(a1)
if(p!=null){v=p.b[1]
v.toString
d.ku=new B.b(v,"")
d.bV=d.b_=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}if(w.length!==0&&d.lI.length===a0.length){v=new A.c3S(a0,d)
o=$.dc_().p(a1)
if(o!=null){u=o.b[1]
u.toString
d.ku=new B.b(u,w)
d.bV=d.b_=d.bk=""
return new E.L(v.$0(),C.j,B.K(x.a))}u=$.d1b().p(a1)
n=u==null?g:u.b[1]
if(d.nF&&n!=null&&e.f3(n))d.e0=n
u=$.qa()
if(u.b.test(a1))u=d.nF||A.ehG(w,a0,a1)
else u=!1
if(u){u=e.b2(C.j,w+" "+a1,a2).b
if(u.length!==0){d.bV=d.b_=d.bk=""
s=x.a
v=B.y(v.$0(),s)
C.a.A(v,u)
return new E.L(v,u,B.K(s))}}}v=$.dbX().p(a1)
m=v==null?g:v.b[1]
v=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.f3(m)){v=$.azk()
v=!v.b.test(m)&&!C.a.u(a0,new A.c3T(m))}if(v){d.ku=new B.b("",m)
d.bV=d.b_=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}l=B.aE(new B.k(a0,new A.c3U(),B.r(a0).i("k<1>")))
if(l!=null)v=!(l.x!=null&&l.w!=null)
else v=!1
if(v){v=$.dQR().p(a1)
k=v==null?g:v.b[1]
v=$.dQq().p(a1)
j=v==null?g:v.b[1]
i=e.d3("present")
v=!1
if(k!=null)if(e.f3(k))if(!C.a.u(a0,new A.c3V(k))){v=$.azk()
v=!v.b.test(k)}if(v)f=new B.b("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dQw()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.b("","present for "+j):g}if(f!=null){d.ku=f
d.bV=d.b_=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}}h=$.dc4().p(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.f3(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.ku=new B.b("",v)
d.bV=d.b_=d.bk=""
return new E.L(a0,C.j,B.K(x.a))}return g},
ehG(d,e,f){var w,v,u,t=C.c.c_(d.toLowerCase(),B.c("[^a-z&]+",!1,!1,!1)),s=B.r(t).i("k<1>"),r=B.bu(new B.k(t,new A.c45(),s),s.i("w.E"))
t=r.pP(D.eZn)
if(!t.gcv(t)){t=B.c("[a-z] and [a-z]",!1,!1,!1)
s=C.c.F(d,B.c("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1,!1),"")
t=t.b.test(s)||C.a.u(e,new A.c46(r))}else t=!0
if(t)return!1
t=B.c("^\\W*[a-z]",!1,!1,!1)
if(t.b.test(f))return!0
t=A.d2(f).a
w=B.a2(new B.k(t,new A.c47(),B.r(t).i("k<1>")))
t=B.aE(new B.k(e,new A.c48(),B.r(e).i("k<1>")))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
dll(d){var w=B.c("[^a-z& ,-]",!1,!1,!1)
w=C.c.c_(B.D(d.toLowerCase(),w,""),B.c("\\s*(?:,|\\band\\b)\\s*",!1,!1,!1))
w=new B.am(w,new A.c42(),B.r(w).i("am<1,j>")).ng(0,new A.c43())
w=B.y(w,w.$ti.i("w.E"))
return w},
dlk(d,e){var w=A.dll(e)
return w.length>1&&C.a.aS(w,new A.c41(d))},
ehz(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.mX
d.mX=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.c("^all (?:three|four)$",!1,!1,!1),"all of them"),B.c("^all\\b(?! of)",!1,!1,!1),"everything"),B.c("\\b(?:but|apart from|besides)\\b",!1,!1,!1),"except")
v=$.dbY()
if(v.b.test(h)){d.bV=d.b_=d.bk=""
return e.b2(f,"delete "+w,i)}u=C.c.F(h,$.dQE(),"were ")
v=$.dQ0()
if(v.b.test(u)){v=$.dc0()
v=!v.b.test(p)}else v=!1
if(v){d.bV=d.b_=d.bk=""
v=B.c("^\\W*(?:was|were|are|is)\\b",!1,!1,!1)
return e.b2(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a4x()
if(v.b.test(h)&&A.dlk(g,p))d.bS=p+" "+h}if(g.length>1&&A.dlk(g,h)){d.mX=C.c.X(h)
return new E.L(f,C.j,B.K(x.a))}if(g.length<2)t=q
else{v=$.dRm()
s=$.d1b().p(h)
s=s==null?q:s.b[1]
t=v.p(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.dc0().p(h)
if(r!=null){d.mX="the "+B.e(r.b[1])
return q}if(!v){v=$.dRB()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.mX=v
return new E.L(f,C.j,B.K(x.a))},
ehE(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=null,n=$.dQN().p(g)
if(n!=null){w=n.b[2]
d.iO=B.d([w==null?"":w,"","",""],x.s)
w=B.d([],x.R)
for(v=f.length,u=0;u<f.length;f.length===v||(0,B.p)(f),++u)w.push(f[u].aZ())
d.l0=w
return o}t=d.iO
if(t.length===0)return o
d.iO=C.p
s=$.dRk().p(g)
r=B.c("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1,!1).p(g)
w=s==null
v=!1
if(w)if(r!=null)if(t[0].length!==0){v=r.b
v=e.rk("move 1 to "+B.e(v[1]))!=null&&e.rk("move 1 to "+B.e(v[2]))!=null}if(v){w=t[0]
v=r.b
q=v[1]
q.toString
v=v[2]
v.toString
d.iO=B.d([w,q,v,"fixed"],x.s)
return A.d63(d,e,f,h)}v=!1
if(w)if(t[2].length===0){v=$.a4x()
v=!v.b.test(g)&&e.rk("move 1 to "+g)!=null}if(v){p=t[1].length===0?1:2
w=B.y(t,x.N)
w[p]=C.c.X(g)
w[3]="fixed"
d.iO=w
if(p===1||t[0].length===0)return new E.L(f,C.j,B.K(x.a))
return A.d63(d,e,f,h)}if(!w){w=s.b
v=w[3]
w=v!=null&&e.rk("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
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
d.iO=v
if(v[3].length===0||v[0].length===0)return o
if(v[1].length===0&&v[2].length===0)return o
return A.d63(d,e,f,h)},
d63(d,e,f,g){var w,v,u,t=d.iO,s=B.d([],x.R)
for(w=d.l0,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aZ())
w=B.d(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.b2(s,C.a.ac(w," "),g).b
if(s.length===0)return null
d.bV=d.b_=d.bk=""
w=x.a
v=B.y(B.b0(f,0,B.cD(d.l0.length,"count",x.S),B.r(f).c),w)
C.a.A(v,s)
return new E.L(v,s,B.K(w))},
ehC(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l=d.nE
d.nE=null
w=Date.now()
w=new A.c3X(new B.Z(w,0,!1))
if(l!=null&&l.a<f.length){v=f[l.a]
u=$.d9d().p(C.c.F(g,B.c(" (?:installments?|instalments?|payments)\\W*$",!1,!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iY(s)}if(t>1&&t<=60){w.$3(v,l.b,t)
d.nE=l
d.bV=d.b_=d.bk=""
return new E.L(f,C.j,B.aM([v],x.a))}s=$.d0l()
if(s.b.test(g)){v.bv(l.b)
v.z=null
d.bV=d.b_=d.bk=""
return new E.L(f,C.j,B.aM([v],x.a))}}r=$.dRd().p(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iY(s)}if(t<2||t>60)return null
p=C.c.X(C.c.dk(g,r.b.index,r.gbp(),""))
s=B.c("[a-z0-9]",!1,!1,!1)
o=s.b.test(p)?d.NN(e,f,p,h):new E.L(f,C.j,B.K(x.a))
s=o.b
q=o.a
n=s.length!==0?C.a.bn(q,C.a.gG(s)):C.a.im(q,new A.c3W())
if(n<0)return null
v=q[n]
m=Math.abs(v.a)
if(v.z!=null)w.$3(v,m*t,t)
else{w.$3(v,m,t)
d.nE=new B.b(n,m)}d.bV=d.b_=d.bk=""
w=B.bu(o.c,x.a)
if(!C.a.j(s,v))w.B(0,v)
return new E.L(q,s,w)},
ehD(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c4_(a7,a4,a6),a3=a4.mY
a4.mY=!1
if(a3){w=$.dQD().p(a8)
w=w==null?a1:w.b[1]
v=A.iY(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bk.length===0&&a7.c.length!==0){w=$.dQO().p(a8)
w=w==null?a1:w.b[1]
u=A.iY(w==null?"":w)
if(u>1&&a7===C.a.gG(a6))return a2.$1(u)
a2=$.dR8()
if(a2.b.test(a8)){a4.mY=!0
return new E.L(a6,C.j,B.K(x.a))}if(a4.l2===0){a2=$.dQp()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new E.L(a6,C.j,B.K(x.a))}t=$.dRr().p(a8)
if(t!=null){a4.bS=B.e(t.b[1])+" percent off"
return a1}s=$.dRs().p(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.c("['\u2019]",!1,!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.f3(a2)}}if(a2)s=a1
p=a4.l2
a4.l2=0
a2=$.dbO().p(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&C.a.u(a6,new A.c3Y(o))){a4.bS="delete "+o
return a1}n=$.dQI().p(a8)
if(n==null)n=s
m=$.dR9().p(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.d1c().p(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.l2=!a2?-1:1
a4.bV=a4.b_=a4.bk=""
return new E.L(a6,C.j,B.K(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.d2(w).a
j=B.a2(new B.k(w,new A.c3Z(),B.r(w).i("k<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a6(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aZ()
a7.bv(k?i+h:i-h)
w=a4.bV=a4.b_=a4.bk=""
r=C.a.bn(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.l_=new B.ay(r,i,q+" "+B.e(g)+a2)
return new E.L(a6,C.j,B.aM([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dQH().p(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iY(w)
a2=a2[2]
a2.toString
a2=C.c.ae(a2,"y")?12:1
e=u.c
a7.z=new B.fc(u.a,u.b,e,B.aj(B.C(e),B.I(e)+w*a2,B.a9(e)-1,0,0,0,0),u.e)
a4.bV=a4.b_=a4.bk=""
return new E.L(a6,C.j,B.aM([a7],x.a))}a2=$.dQX().p(a8)
a2=a2==null?a1:a2.b[1]
d=B.b2(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aB&&d>0&&d<32){w=Date.now()
e=A.d7N(new B.Z(w,0,!1),d)
a7.z=new B.fc(u.a,u.b,e,a2,!0)
a4.bV=a4.b_=a4.bk=""
return new E.L(a6,C.j,B.aM([a7],x.a))}a0=$.dRc().p(a8)
if(a0!=null)a4.bS="until "+B.e(a0.b[1])
return a1},
Fc(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.d6f){w=$.dSb()
if(!w.b.test(d)){w=$.azN()
if(!(!w.b.test(d)&&B.c(m,!1,!1,!1).bb(0,d).gC(0)<2)){k=$.dc8()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dSc().p(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.Fc(C.c.a9(d,v.length))
return u==null?n:v+u}k=B.c("\\b(?:black friday|cyber monday)\\b",!1,!1,!1)
k=B.D(d.toLowerCase(),k,"")
w=B.c("\\ba tenner\\b",!1,!1,!1)
k=B.D(k,w,"10")
w=B.c("\\ba fiver\\b",!1,!1,!1)
t=B.D(k,w,"5")
s=$.dSg().p(t)
r=$.dSf().p(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.dlF(q)){k=$.azN()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.Fc(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.dlF(q)){k=$.azN()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.Fc(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dSd()
t=C.c.v(t,k,new A.cdW())
p=$.dS9().p(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.p(d)
if(o!=null&&B.c(m,!1,!1,!1).bb(0,d).gC(0)===1){l=o.b
return C.c.dk(d,l.index,o.gbp(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.aq(t,$.dSi(),new A.cdX(l),n)+" "
u=new A.ccX(k,k).aLV()
return u==null?n:u+l.a},
eik(d,e){var w,v=$.dc8()
if(!v.b.test(e)){v=B.c("\\d",!1,!1,!1)
v=!v.b.test(d)||A.Fc(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dS6()
if(v.b.test(e)){v=$.dSh()
return v.b.test(d)}v=$.dSa()
w=!1
if(v.b.test(d))if(A.Fc(d)==null)if(A.Fc(e)==null){v=$.dS8()
v=!v.b.test(e)&&A.dh(A.d2(e).a).length===0}else v=w
else v=w
else v=w
return v},
dlF(d){var w=$.azN()
if(!w.b.test(d)){w=B.c("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1,!1)
w=!w.b.test(d)&&A.dh(A.d2(d).a).length!==0}else w=!1
return w},
a99(){var w=x.s,v=x.R
return new A.Q1(B.d([],w),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],x.t),C.p,B.d([],v),B.d([],v),C.q6,B.d([],w),B.d([],v),B.d([],v),C.j,F.q9,C.j,C.p,C.p)},
e9b(d){return C.a.aS(d,new A.aKu())},
d2W(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lr()
if(h.b.test(e))return C.p
w=A.d2(e).a
v=A.dh(w)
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
h.push(new B.am(q,new A.aKF(),B.r(q).i("am<1,j>")).ac(0," "))}r=B.K(x.T)
for(q=B.bh(h,0,x.N),p=J.an(q.a),q=q.b,m=new B.bP(p,q);m.q();){l=m.c
l=l>=0?new B.b(q+l,p.gE()):B.a4(B.aY())
k=d.d3(l.b)
r.B(0,k==null?B.a2(v[l.a].e.a):k)}j=new B.k(v,new A.aKG(),B.r(v).i("k<1>")).gC(0)
i=w.length>C.a.ca(v,0,new A.aKH(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
dfF(d){var w=A.d2(d).a,v=A.Hc(A.dh(w),w)
return $.e9c.j(0,v==null?null:B.a2(v.e.a))},
e9d(d,e,f){var w,v,u,t=null,s=$.dsN().p(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.f3(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.rk(v)!=null)return t
w=w[1]
w.toString
u=B.aE(d.b2(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
Q2(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
BJ(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc3()
v=e.z
if(w==(v==null?u:v.gc3())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.C(w)===B.C(v))if(B.I(w)===B.I(v))if(B.a9(w)===B.a9(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e9e(d,e){var w,v=B.aE(e)
if(v==null||A.cIA(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
dfE(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=w.length,u=0,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d9e()
q=!q.b.test(p)&&A.dh(A.d2(r.c).a).length!==0}}if(q){t=0.25
continue}if(r.b==null||r.f)u+=r.c.length===0?3:1}u+=t
if(g.length===0)return u
v=$.dsb().p(g)
v=v==null?null:v.b[1]
o=B.b2(v==null?"":v,null)
n=(g+" "+f).toLowerCase()
for(v=B.bh(w,0,x.a),q=J.an(v.a),v=v.b,p=new B.bP(q,v),m=o!=null;p.q();){l=p.c
l=l>=0?new B.b(v+l,q.gE()):B.a4(B.aY())
k=l.a
r=l.b
if(!r.e)continue
if(m){l=$.lr()
l=l.b.test(f)&&Math.abs(r.a)===o*100}else l=!1
if(l)u+=1.5
j=r.c.toLowerCase()
l=!1
if(k>0)if(j.length>1){l=w[k-1]
l=l.e&&l.c.toLowerCase()===j&&l.a!==r.a&&C.c.bb(j,n).gC(0)===1}if(l)u+=3}if(e.b.length===0){w=e.c
w=w.gan(w)&&C.a.u(A.d2(f).a,new A.aKt())}else w=!1
if(w)++u
return A.cIA(g)?u+1:u},
eqT(d){var w=A.d2(d)
A.a3N(w,new B.Z(Date.now(),0,!1),!1)
if(!C.a.u(w.a,new A.cIK()))return!0
return A.cIA(d)},
cIA(d){var w=B.c("[\\s.,!?]+$",!0,!1,!1),v=C.c.X(B.D(d.toLowerCase(),w,""))
w=B.c("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1,!1)
return w.b.test(v)},
eqO(d){var w=B.c("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1,!1)
return w.b.test(d)},
eqS(d){var w=B.c("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1,!1).p(d)
return w==null?null:w.b[1]},
eqP(d){var w=$.d98()
return w.b.test(d)},
eqR(d){var w=$.qa(),v=!0
if(!w.b.test(d)){w=$.d9f().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
eqQ(d){var w=$.d95()
if(!w.b.test(d)){w=$.d96()
w=w.b.test(d)}else w=!0
if(!w){w=B.c("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1,!1)
w=w.b.test(d)}else w=!0
return w},
bYa:function bYa(){},
bYb:function bYb(){},
bYc:function bYc(){},
bYn:function bYn(){},
bYy:function bYy(){},
bYJ:function bYJ(){},
bYU:function bYU(){},
bYV:function bYV(){},
bYW:function bYW(){},
bYX:function bYX(){},
bYY:function bYY(){},
bYd:function bYd(){},
bYe:function bYe(){},
bYf:function bYf(){},
bYg:function bYg(){},
bYh:function bYh(){},
bYi:function bYi(){},
bYj:function bYj(){},
bYk:function bYk(){},
bYl:function bYl(){},
bYm:function bYm(){},
bYo:function bYo(){},
bYp:function bYp(){},
bYq:function bYq(){},
bYr:function bYr(){},
bYs:function bYs(){},
bYt:function bYt(){},
bYu:function bYu(){},
bYv:function bYv(){},
bYw:function bYw(){},
bYx:function bYx(){},
bYz:function bYz(){},
bYA:function bYA(){},
bYB:function bYB(){},
bYC:function bYC(){},
bYD:function bYD(){},
bYE:function bYE(){},
bYF:function bYF(){},
bYG:function bYG(){},
bYH:function bYH(){},
bYI:function bYI(){},
bYK:function bYK(){},
bYL:function bYL(){},
bYM:function bYM(){},
bYN:function bYN(){},
bYO:function bYO(){},
bYP:function bYP(){},
bYQ:function bYQ(){},
bYR:function bYR(){},
bYS:function bYS(){},
bYT:function bYT(){},
bY8:function bY8(d){this.a=d},
bY9:function bY9(){},
bY4:function bY4(){},
bYZ:function bYZ(d){this.a=d},
bZ_:function bZ_(){},
bY5:function bY5(){},
bY6:function bY6(){},
c_m:function c_m(){},
c2w:function c2w(d){this.a=d},
c2e:function c2e(d){this.a=d},
c3r:function c3r(){},
c3q:function c3q(d){this.a=d},
c3p:function c3p(){},
c2x:function c2x(){},
c2y:function c2y(){},
c2z:function c2z(){},
c2A:function c2A(){},
c2B:function c2B(){},
c2C:function c2C(){},
c2D:function c2D(){},
c2O:function c2O(){},
c2Z:function c2Z(){},
c39:function c39(){},
c3k:function c3k(){},
c3l:function c3l(){},
c3m:function c3m(){},
c3n:function c3n(){},
c3o:function c3o(){},
c2E:function c2E(){},
c2F:function c2F(){},
c2G:function c2G(){},
c2H:function c2H(){},
c2I:function c2I(){},
c2J:function c2J(){},
c2K:function c2K(){},
c2L:function c2L(){},
c2M:function c2M(){},
c2N:function c2N(){},
c2P:function c2P(){},
c2Q:function c2Q(){},
c2R:function c2R(){},
c2S:function c2S(){},
c2T:function c2T(){},
c2U:function c2U(){},
c2V:function c2V(){},
c2W:function c2W(){},
c2X:function c2X(){},
c2Y:function c2Y(){},
c3_:function c3_(){},
c30:function c30(){},
c31:function c31(){},
c32:function c32(){},
c33:function c33(){},
c34:function c34(){},
c35:function c35(){},
c36:function c36(){},
c37:function c37(){},
c38:function c38(){},
c3a:function c3a(){},
c3b:function c3b(){},
c3c:function c3c(){},
c3d:function c3d(){},
c3e:function c3e(){},
c3f:function c3f(){},
c3g:function c3g(){},
c3h:function c3h(){},
c3i:function c3i(){},
c3j:function c3j(){},
c2v:function c2v(){},
c2u:function c2u(d){this.a=d},
c2f:function c2f(){},
c2t:function c2t(d,e){this.a=d
this.b=e},
c2g:function c2g(){},
c2h:function c2h(d){this.a=d},
c2j:function c2j(){},
c2k:function c2k(d){this.a=d},
c2l:function c2l(d){this.a=d},
c2m:function c2m(d){this.a=d},
c2r:function c2r(d){this.a=d},
c2s:function c2s(d){this.a=d},
c2n:function c2n(d){this.a=d},
c2o:function c2o(){},
c2p:function c2p(){},
c2q:function c2q(d){this.a=d},
c2i:function c2i(){},
c44:function c44(d){this.a=d},
c4d:function c4d(d){this.a=d},
c4e:function c4e(){},
c4f:function c4f(){},
c3u:function c3u(){},
c3Q:function c3Q(){},
c3x:function c3x(){},
c3y:function c3y(d){this.a=d},
c3z:function c3z(){},
c3I:function c3I(d){this.a=d},
c3v:function c3v(d){this.a=d},
c3w:function c3w(d,e){this.a=d
this.b=e},
c3J:function c3J(d){this.a=d},
c3K:function c3K(){},
c3L:function c3L(d){this.a=d},
c3M:function c3M(){},
c3N:function c3N(){},
c3O:function c3O(d){this.a=d},
c3R:function c3R(){},
c3P:function c3P(d,e){this.a=d
this.b=e},
c3A:function c3A(){},
c3B:function c3B(d){this.a=d},
c3C:function c3C(d){this.a=d},
c3D:function c3D(){},
c3E:function c3E(){},
c3F:function c3F(d){this.a=d},
c3G:function c3G(d){this.a=d},
c3H:function c3H(d){this.a=d},
c4i:function c4i(d){this.a=d},
c4j:function c4j(d){this.a=d},
c4g:function c4g(d){this.a=d},
c4h:function c4h(){},
c49:function c49(){},
c4a:function c4a(){},
c4b:function c4b(){},
c4c:function c4c(){},
c3S:function c3S(d,e){this.a=d
this.b=e},
c3T:function c3T(d){this.a=d},
c3U:function c3U(){},
c3V:function c3V(d){this.a=d},
c45:function c45(){},
c46:function c46(d){this.a=d},
c47:function c47(){},
c48:function c48(){},
c42:function c42(){},
c43:function c43(){},
c41:function c41(d){this.a=d},
c40:function c40(d){this.a=d},
c3X:function c3X(d){this.a=d},
c3W:function c3W(){},
c4_:function c4_(d,e,f){this.a=d
this.b=e
this.c=f},
c3Y:function c3Y(d){this.a=d},
c3Z:function c3Z(){},
ccX:function ccX(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
cdW:function cdW(){},
cdX:function cdX(d){this.a=d},
ccZ:function ccZ(d){this.a=d},
cd_:function cd_(d){this.a=d},
cd0:function cd0(d){this.a=d},
cdb:function cdb(d){this.a=d},
cdm:function cdm(d){this.a=d},
cdx:function cdx(d){this.a=d},
cdI:function cdI(d){this.a=d},
cdR:function cdR(d){this.a=d},
cdS:function cdS(d){this.a=d},
cdT:function cdT(d){this.a=d},
cdU:function cdU(d){this.a=d},
cd1:function cd1(){},
cd2:function cd2(d){this.a=d},
cd3:function cd3(d){this.a=d},
cd4:function cd4(d){this.a=d},
cd5:function cd5(d){this.a=d},
cd6:function cd6(d){this.a=d},
cd7:function cd7(d){this.a=d},
cd8:function cd8(d){this.a=d},
cd9:function cd9(d){this.a=d},
cda:function cda(d){this.a=d},
cdc:function cdc(d){this.a=d},
cdd:function cdd(d){this.a=d},
cde:function cde(d){this.a=d},
cdf:function cdf(d){this.a=d},
cdg:function cdg(d){this.a=d},
cdh:function cdh(d,e){this.a=d
this.b=e},
cdi:function cdi(){},
cdj:function cdj(d){this.a=d},
cdk:function cdk(d){this.a=d},
cdl:function cdl(d){this.a=d},
cdn:function cdn(d){this.a=d},
cdo:function cdo(){},
cdp:function cdp(){},
cdq:function cdq(){},
cdr:function cdr(d){this.a=d},
cds:function cds(){},
cdt:function cdt(d){this.a=d},
cdu:function cdu(d){this.a=d},
cdv:function cdv(d){this.a=d},
cdw:function cdw(d){this.a=d},
cdy:function cdy(d){this.a=d},
cdz:function cdz(d){this.a=d},
cdA:function cdA(d){this.a=d},
cdB:function cdB(d){this.a=d},
cdC:function cdC(d){this.a=d},
cdD:function cdD(d){this.a=d},
ccY:function ccY(){},
cdE:function cdE(d){this.a=d},
cdF:function cdF(d){this.a=d},
cdG:function cdG(d){this.a=d},
cdH:function cdH(d){this.a=d},
cdJ:function cdJ(d){this.a=d},
cdK:function cdK(d){this.a=d},
cdL:function cdL(d){this.a=d},
cdM:function cdM(d){this.a=d},
cdN:function cdN(d){this.a=d},
cdO:function cdO(d){this.a=d},
cdP:function cdP(){},
cdQ:function cdQ(){},
cdV:function cdV(d){this.a=d},
Q1:function Q1(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.fE=_.bk=""
_.i6=null
_.ft=!1
_.ea=d
_.eI=""
_.fC=!1
_.i7=null
_.cu=0
_.d7=_.e7=!1
_.b_=""
_.ds=e
_.dH=f
_.bV=""
_.f6=g
_.es=_.hg=_.ex=""
_.iN=h
_.jV=null
_.nD=""
_.jW=i
_.kt=_.l_=_.mW=null
_.i8=j
_.ma=!1
_.ku=null
_.mX=""
_.iO=k
_.l0=l
_.nE=null
_.mY=!1
_.lH=""
_.lI=m
_.nF=!1
_.e0=""
_.l1=!1
_.l2=0
_.mb=!1
_.oG=""
_.nG=-1
_.pH=n
_.pI=""
_.jX=-1
_.nH=null
_.nI=!1
_.jY=0
_.jb=""
_.dW=-1
_.bw=!1
_.kv=_.iw=_.e1=""
_.fj=!1
_.vW=_.bS=""
_.r2=!1
_.pJ=null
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
_.aU=""
_.bi=!1
_.ag=_.H=""
_.aa=0
_.aA=""
_.al=!1
_.aJ=0
_.au=_.aE=_.aD=null
_.aC=!1
_.aO=null
_.cU=_.cI=_.b1=""
_.cM=!1
_.cJ=_.b0=_.bd=_.cE=""
_.dv=!1
_.dM=_.dU=_.eo=_.dm=_.aV=_.cG=""
_.P=!1
_.O=_.dX=""
_.bx=_.a_=_.ad=!1
_.cS=_.cF=_.by=""
_.ep=null
_.fK=""
_.fS=!1
_.dd=_.dj=""
_.f7=null
_.hT=""
_.hh=!1
_.hH=""
_.eR=null
_.kw=""
_.cP=u
_.ix=v
_.jZ=""},
aKu:function aKu(){},
aKF:function aKF(){},
aKG:function aKG(){},
aKH:function aKH(){},
aLr:function aLr(){},
aLs:function aLs(){},
aLt:function aLt(d){this.a=d},
aL3:function aL3(){},
aL4:function aL4(d){this.a=d},
aL6:function aL6(d){this.a=d},
aL7:function aL7(d){this.a=d},
aL5:function aL5(d){this.a=d},
aL8:function aL8(d){this.a=d},
aKI:function aKI(d){this.a=d},
aKJ:function aKJ(d){this.a=d},
aKK:function aKK(){},
aKL:function aKL(){},
aKM:function aKM(){},
aLa:function aLa(d,e){this.a=d
this.b=e},
aLn:function aLn(d,e){this.a=d
this.b=e},
aLb:function aLb(){},
aLc:function aLc(){},
aLo:function aLo(){},
aLp:function aLp(){},
aLq:function aLq(){},
aLf:function aLf(d){this.a=d},
aLg:function aLg(d){this.a=d},
aLh:function aLh(){},
aLi:function aLi(d){this.a=d},
aLj:function aLj(){},
aL9:function aL9(d){this.a=d},
aLk:function aLk(){},
aLl:function aLl(){},
aLm:function aLm(d){this.a=d},
aLd:function aLd(d){this.a=d},
aLe:function aLe(d){this.a=d},
aKv:function aKv(d){this.a=d},
aKw:function aKw(d){this.a=d},
aKx:function aKx(d){this.a=d},
aKy:function aKy(){},
aKz:function aKz(){},
aKA:function aKA(){},
aKB:function aKB(){},
aKC:function aKC(){},
aKD:function aKD(d){this.a=d},
aKE:function aKE(d){this.a=d},
aKt:function aKt(){},
aKO:function aKO(){},
aKP:function aKP(){},
aKQ:function aKQ(){},
aKW:function aKW(){},
aKX:function aKX(){},
aKY:function aKY(){},
aKZ:function aKZ(){},
aL_:function aL_(){},
aKN:function aKN(d){this.a=d},
aL0:function aL0(){},
aL1:function aL1(){},
aL2:function aL2(d){this.a=d},
aKR:function aKR(){},
aKS:function aKS(){},
aKT:function aKT(){},
aKU:function aKU(){},
aKV:function aKV(){},
cIK:function cIK(){},
p8(d,e){return new A.bB(D.an,d,e,0,null,!1,!1,0,null,!1,null,!1)},
eog(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cEK(j,d)
j.b=!1
v=new A.cEJ(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.al([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fJ.af(u)||D.A1.af(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.al([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fJ.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fJ.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.al([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.c("^(?:oh|o|zero)$",!0,!1,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fJ.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fJ.h(0,d[j.a+1])
u.toString
return new B.al([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fJ.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fJ.h(0,d[p]))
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
a2=A.dph(B.D(a3,a2,"'"))
w=B.c("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=B.D(a2,w,"'")
w=B.c('[\u201c\u201d"\u2013\u2014()]',!0,!1,!1)
a2=B.D(a2,w," ")
w=B.c("\\be\\.on\\b",!1,!1,!1)
v=B.D(a2,w,"eon")
a1.a=v
a2=B.c("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1,!1)
a2=B.D(v,a2," ")
w=B.c("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1,!1)
v=a1.a=B.D(a2,w," ")
u=C.c.F(v,B.c("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1,!1)," ")
if(u!==v){a2=B.c("\\d",!0,!1,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.e4X().aQ(0,new A.cIO(a1))
t=B.d([],x.U)
for(a2=$.e02().bb(0,a1.a),a2=new B.dB(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.q();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.X(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.p8("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.p8(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.c("^\\d{1,3}(?:,\\d{3})+",!0,!1,!1)
k=q.b.test(p)
if(k)j=B.D(p,",","")
else{q=B.c("[,:]",!0,!1,!1)
j=B.D(p,q,".")}i=B.cH(j)
if(m==="k")t.push(new A.bB(D.a4,o,"",C.h.a6(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bB(D.a4,o,"",C.h.a6(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.ev(j,".",0)||k)t.push(new A.bB(D.a4,o,"",C.h.a6(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.p8(o,"long_number"))
else{h=B.ar(j,a0)
t.push(new A.bB(D.a4,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.c("^[.,;:!?]$",!0,!1,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bB(D.c2,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.d(g.split("-"),w)
if(f.length>1&&C.a.aS(f,new A.cIP()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.p8(d,d))}else t.push(A.p8(o,g))}return new A.qr(A.epa(A.epg(t)))},
epg(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.d([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.an){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aE(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cFZ(u).$1(t))
continue}s=B.c("^(?:grand|thousand|hundred|k)$",!0,!1,!1)
if(s.b.test(t)){s=B.aE(e)
s=s==null?f:s.a===D.a4
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bB(D.a4,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.d([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.an))break
q.push(d[p].c);++p}o=A.eog(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a4B()
if(!t.b.test(j)){t=$.d1i()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.d([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.a.ac(t," ")
e.push(l==null?new A.bB(D.a4,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bB(D.a4,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
epa(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.d([],x.U),a0=new A.cFK(a2),a1=new A.cFT(a2)
for(w=B.r(a2),v=w.c,w=w.i("ci<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.an
q=!1
if(r){p=$.a4B()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aE(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bB(D.a4,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a4B()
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
d.push(new A.bB(D.a4,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a4){d.push(t)
continue}else{s=$.a4B()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.aA9(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.ev(t.b,"\xa3",0)){s=u+3
r=new B.ci(a2,s,e,w)
r.eg(a2,s,e,v)
r=r.u(0,new A.cFJ())
s=r}if(s){u=n
continue}t=new A.bB(D.a4,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.d1i()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bB(D.a4,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.c("^(?:and|um|uh|er|erm|like)$",!0,!1,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.d1i()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.c("^\\d\\d$",!0,!1,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.emM(a2,u)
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
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a4B()
o=a0.$1(n)
if(!p.b.test(o)){p=B.c("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.eou(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.an){p=$.jf().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bB(D.a4,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
eou(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.c2))break
if(d[v].a===D.a4)return!0;++v}return!1},
emM(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a4||u===D.c2)return!1
if(u===D.an){v=$.jf().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
tA:function tA(d,e){this.a=d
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
qr:function qr(d){this.a=d},
aI0:function aI0(){},
aHZ:function aHZ(d){this.a=d},
aI_:function aI_(){},
cEK:function cEK(d,e){this.a=d
this.b=e},
cEJ:function cEJ(d,e,f){this.a=d
this.b=e
this.c=f},
cIO:function cIO(d){this.a=d},
cIP:function cIP(){},
cFZ:function cFZ(d){this.a=d},
cFK:function cFK(d){this.a=d},
cFT:function cFT(d){this.a=d},
cFJ:function cFJ(){},
p9:function p9(d,e,f){this.a=d
this.b=e
this.c=f},
cIM:function cIM(){},
cIN:function cIN(d){this.a=d},
cIL:function cIL(d){this.a=d},
cIE:function cIE(){},
eup(d){return $.dpg=d},
eqU(d){return d instanceof A.Q1&&d.bk.length!==0}},D,E,F,G,I,H,K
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
A.EI.prototype={}
A.aJ4.prototype={
gEA(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.E(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.D(r.toLowerCase(),"&","and")
q=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
r=C.c.c_(C.c.X(B.D(r,q," ")),B.c("\\s+",!0,!1,!1))
w.l(0,s.a,new B.am(r,A.dpi(),B.r(r).i("am<1,j>")).ac(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
guT(){var w=this.a
return new B.k(w,new A.aJ5(),B.r(w).i("k<1>"))},
nQ(d){var w,v,u,t,s,r,q,p=this,o=A.y4(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gEA().h(0,t.a)===o)return t}if(n>=4)for(n=p.guT(),w=J.an(n.a),n=new B.cq(w,n.b),v=x.s;n.q();){s=w.gE()
r=B.d(p.gEA().h(0,s.a).split(" "),v)
if(r.length>1&&C.a.j(r,o)&&!$.jf().j(0,o))return s}for(n=$.AU(),n=new B.cC(n,B.J(n).i("cC<1,2>")).ga1(0);n.q();){q=n.d
if(q.b.b.u(0,new A.aJh(o))){t=p.wh(q.a)
if(t!=null)return t}}return null},
wh(d){var w,v,u,t,s,r=this,q=$.AU().h(0,d)
q.toString
for(w=r.guT(),v=J.an(w.a),w=new B.cq(v,w.b),u=q.b;w.q();){t=v.gE()
s=r.gEA().h(0,t.a)
s.toString
if(u.u(0,new A.aJi(s)))return t}for(w=r.guT(),v=J.an(w.a),w=new B.cq(v,w.b);w.q();){t=v.gE()
if(u.u(0,new A.aJj(" "+B.e(r.gEA().h(0,t.a))+" ")))return t}for(w=r.guT(),v=J.an(w.a),w=new B.cq(v,w.b),q=q.c;w.q();){u=v.gE()
if(q.j(0,u.c))return u}return null},
I1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.d2Q(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.w,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.D(n.toLowerCase(),"&","and")
k=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
l=C.c.X(B.D(l,k," "))
l=B.ev(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a2E(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guT(),a5=B.a2(new B.k(a4,new A.aJ8(a1,a6),a4.$ti.i("k<w.E>")))
if(a5!=null)return new B.b(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.wh(s)
t=r!=null
if(t&&s==="pets"){q=$.d1l().h(0,s)
q.toString
p=new A.aJ9(a6)
o=new B.k(q,p,B.r(q).i("k<1>"))
for(q=C.a.ga1(q),p=new B.cq(q,p);p.q();){n=q.gE()
for(m=a1.guT(),l=J.an(m.a),m=new B.cq(l,m.b),n=n.b;m.q();){k=l.gE()
j=k.b
j=B.D(j.toLowerCase(),"&","and")
i=B.c(a3,!0,!1,!1)
j=C.c.X(B.D(j,i," "))
if(n.b.test(j))return new B.b(k,a2)}}q=$.d1l().h(0,s)
q.toString
if(C.a.u(q,new A.aJa(r))&&!o.gan(0)){h=o.ga1(0)
if(!h.q())B.a4(B.aY())
return new B.b(r,h.gE().a)}}if(t)return new B.b(r,s==="fuel"&&C.a.gD(a4)!=="fuel"?"Car":a2)
g=$.d1l().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.guT(),p=J.an(q.a),q=new B.cq(p,q.b),n=d.c.b,m=d.b;q.q();){l=p.gE()
k=l.b
k=B.D(k.toLowerCase(),"&","and")
j=B.c(a3,!0,!1,!1)
k=C.c.X(B.D(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.b(l,a2)
if(f==null)f=new B.b(l,d)}}if(f!=null){a0=B.a2(new B.k(g,new A.aJb(a6),B.r(g).i("k<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.b(a4,w==null?$.AU().h(0,s).a:w)}}if(t===0||!F.a3v.j(0,C.a.gD(a4)))for(a4=a1.guT(),w=J.an(a4.a),a4=new B.cq(w,a4.b);a4.q();){v=w.gE()
t=B.c("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1,!1)
q=v.b
q=B.D(q.toLowerCase(),"&","and")
p=B.c(a3,!0,!1,!1)
q=C.c.X(B.D(q,p," "))
if(t.b.test(q))return new B.b(v,a2)}return F.rh}}
A.aJk.prototype={
Rt(d,e){var w,v,u,t,s,r,q,p,o=B.K(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.B(0,w[u].b)
for(v=e.length,t=B.r(w),s=t.i("k<1>"),t=t.i("er<1,j>"),u=0;u<e.length;e.length===v||(0,B.p)(e),++u){r=e[u]
if(r.at||r.a===0)continue
if(C.a.u(d,new A.aJp(r)))continue
if(this.aG7(Math.abs(r.a)))continue
q=o.a===1?o.gZ(0):B.a2(new B.er(new B.k(w,new A.aJq(r),s),new A.aJr(),t))
if(q!=null){p=E.xm(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aG7(d){var w=!1
if(C.e.S(d,100)===0)if(!C.a.u(this.b,new A.aJm(d))){w=B.c("(?<!\\d)"+C.e.a7(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1,!1)
w=w.b.test(this.a)}return w}}
A.asQ.prototype={
grt(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.aj(B.C(w),B.I(w),B.a9(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gjD(){var w=B.y(this.b,x.a)
C.a.A(w,this.f)
return w},
b2p(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=new A.cb6(i),g=new A.cb4(i),f=new A.cb7(),e=new A.cb_(i,new A.cb0(i)),d=i.c,a0=$.dS1().p(d)
if(a0==null)a0=$.dRZ().p(d)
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
return new E.L(s,d,v.c)}a0=$.dRN().p(d)
w=i.b
r=B.aE(new B.k(w,new A.caY(),B.r(w).i("k<1>")))
if(a0!=null&&r!=null){d=a0.b[1]
d.toString
w=i.f
e.$3(r,d,w)
return new E.L(i.gjD(),w,B.K(x.a))}q=new A.cb2()
a0=$.dRV().p(d)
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
return h.$1(C.c.X(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}a0=$.dRX().p(d)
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
return h.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(f.$1(n-g.$1(d))))}a0=$.dRQ().p(d)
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
return h.$1(B.e(w)+" "+B.e(f.$1(s-g.$1(p)))+", "+B.e(d[3])+" "+B.e(d[4]))}a0=$.dRS().p(d)
if(a0!=null){w=a0.b
s=w[1]
s.toString
s=g.$1(s)
w=w[3]
w.toString
w=s>g.$1(w)}else w=!1
if(w){d=a0.b
v=h.$1(B.e(d[2])+" "+B.e(d[1]))
m=A.Af(i.a,v.a,B.e(d[3])+" "+B.e(d[4]),i.d).j2()
d=B.y(v.b,x.a)
C.a.A(d,m.b)
return new E.L(m.a,d,v.c)}a0=$.dRW().p(d)
if(a0!=null){d=a0.b[3]
d.toString
return h.$1(d)}a0=$.dRP().p(d)
if(a0!=null){d=a0.b[1]
d.toString
v=h.$1(d)
l=i.a.gjf().wh("gifts")
d=v.b
w=d.length
if(w>1&&l!=null)for(s=l.a,k=0;k<w;++k){u=d[k]
if(!(u.x!=null&&u.w!=null)&&u.y==null){u.b=s
u.y=null
u.f=u.Q=!1
u.as=null}}return v}a0=B.c("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1,!1).p(d)
if(a0!=null){d=new A.cb3(i)
w=a0.b
s=w[1]
s.toString
j=d.$1(s)
s=w[2]
s.toString
m=d.$1(s)
d=J.bG(j)
if(d.gC(j)>1&&J.bg(m)>=d.gC(j)&&B.bh(j,0,x.N).aS(0,new A.caZ(m))){d=w[2]
d.toString
return h.$1(d)}}return null},
bbv(){var w,v,u,t,s,r,q,p,o,n=this,m=n.b2p()
if(m!=null)return m
w=n.c
v=$.dS_().p(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.Af(w,n.b,t,s).j2()
q=A.Af(w,r.a,"make it "+B.e(u[2]),s).j2()
s=r.b
u=x.a
w=B.y(s,u)
C.a.A(w,q.b)
u=B.bu(r.c,u)
u.A(0,q.c)
return new E.L(q.a,w,u.dq(B.em(s,B.r(s).c)))}p=$.dRT().p(w)
if(p==null)return null
w=new A.cbT(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.Af(n.a,n.b,B.e(u[1])+C.h.av(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).j2()},
bat(){var w,v,u,t,s=this,r=B.c("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1,!1),q=B.y(s.gjD(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.r(m).i("k<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aE(new B.k(m,new A.cbI(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.c("^\\W*and\\b",!0,!1,!1)
v=!v.b.test(o)}if(v)continue
if(!C.a.V(m,w)){w.e=!1
s.r.B(0,w)}return}},
bbn(){var w,v,u,t,s,r,q,p,o,n=this,m=n.c,l=$.dS0().p(m)
if(l==null)return null
w=l.b
v=C.c.R(m,0,w.index)
w=w[1]
w.toString
w=A.d2(w).a
u=B.a2(new B.k(w,new A.cbJ(),B.r(w).i("k<1>")))
if(u!=null){m=B.c("\\d.*\\d",!0,!1,!1)
m=!m.b.test(v)}else m=!0
if(m)return null
t=n.fp(u,D.cu)
s=new A.cbN()
m=n.a
w=B.d([],x.R)
for(r=n.b,q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)w.push(r[p].aZ())
q=n.d
o=A.Af(m,w,v,q).j2()
w=o.b
if(w.length>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(o.a),t)
else w=!0
if(w)return null
return A.Af(m,r,v,q).j2()},
aTb(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dRY().p(j)
if(i==null||!C.c.j(C.c.R(j,0,i.b.index),B.c("[a-zA-Z]",!0,!1,!1)))return null
w=C.c.v(C.c.v(C.c.F(C.c.a9(j,i.gbp()),B.c("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1,!1),"or "),B.c("\\b(them|those|the) two\\b",!1,!1,!1),new A.c9N()),B.c("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1,!1),new A.c9O())
v=B.c("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1,!1).p(w)
j=B.d([C.c.R(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbp()
j.push(C.c.a9(w,u==null?0:u))
s=k.b
u=x.R
r=B.d([],u)
t=x.a
q=B.K(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.asQ(o,s,j[m],n,B.d([],u),B.K(t)).j2()
s=l.a
C.a.A(r,l.b)
q.A(0,l.c)}return new E.L(s,r,q.dq(B.em(r,t)))},
j2(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.bbv(),k=l==null?m.bbn():l
if(k==null)k=m.aTb()
if(k!=null)return k
l=m.c
w=C.c.F(l,B.c("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1,!1),"")
v=B.c("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1,!1).p(w)
if(v!=null)if(!C.a.u(m.b,new A.cbW())){u=B.c("\\d|\\b(?:note|memo)\\s*:",!0,!1,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.X(t)
s=B.c("[.,;!?\\s]+$",!0,!1,!1)
m.w=A.lC(B.D(t,s,""))
w=C.c.R(w,0,u.index)}r=A.d2(C.c.v(C.c.F(B.aq(w,B.c("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1,!1),new A.cbX(),null),B.c("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1,!1),", split in half"),B.c("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1,!1),new A.cbY()))
if(A.egB(m,r))return new E.L(m.gjD(),m.f,m.r)
A.egE(m,r)
m.aVC(r)
if(!m.aGw(r))m.aad(r.a)
if(m.w!=null){u=m.f
q=B.aE(u)
if(q==null){t=m.b
q=B.aE(new B.k(t,new A.cbZ(),B.r(t).i("k<1>")))}if(q!=null){if(!C.a.j(u,q))m.r.B(0,q)
u=m.w
u.toString
q.c=u}}for(u=m.b,t=u.length,s=m.f,p=m.r,o=0;o<u.length;u.length===t||(0,B.p)(u),++o){q=u[o]
if(q.e&&q.at&&q.y!=null&&C.a.u(s,new A.cc_(q))){q.e=!1
p.B(0,q)}}for(t=s.length,o=0;n=s.length,o<n;s.length===t||(0,B.p)(s),++o){q=s[o]
q.k1=l
q.QA()}if(n!==0){m.bat()
for(l=u.length,o=0;o<l;++o)u[o].dy=!1}return new E.L(m.gjD(),s,p)},
aGw(d){var w,v,u,t,s,r,q,p,o,n=this.b,m=B.r(n).i("k<1>"),l=B.y(new B.k(n,new A.c8E(),m),m.i("w.E"))
n=d.a
m=B.r(n).i("k<1>")
w=B.y(new B.k(n,new A.c8F(),m),m.i("w.E"))
n=l.length
m=!0
if(n>=2)if(w.length===n){n=B.c("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1,!1)
m=d.gc3()
n=!n.b.test(m)}else n=m
else n=m
if(n)return!1
for(n=this.r,m=x.U,v=0;v<l.length;++v){u=l[v]
t=u.aZ()
t.db=null
u.db=t
t=w[v]
s=B.d([],m)
for(r=u.c.toLowerCase().split(" "),q=r.length,p=0;p<q;++p){o=r[p]
if(o.length!==0)s.push(A.p8(o,o))}t=Math.abs(this.fp(t,s))
u.a=u.a<0?-t:t
n.B(0,u)}return!0},
aVC(d){var w,v,u,t,s,r,q,p=this
d.bY(B.c("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1,!1),new A.c9X())
d.bY(B.c("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1,!1),new A.c9Y())
d.bY(B.c("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1,!1),new A.c9Z())
d.bY(B.c("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1,!1),new A.ca0(d))
A.a3N(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a4){s=u[w+1]
if(s.a===D.an){t=$.jf().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.r(u)
r=s.c
s=s.i("ci<1>")
q=new B.ci(u,0,t,s)
q.eg(u,0,t,r)
q=B.y(q,v)
q.push(D.GU)
s=new B.ci(u,t,null,s)
s.eg(u,t,null,r)
C.a.A(q,s)
d.a=q}}d.bY(B.c("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.ca1())
if(A.dh(d.a).length===0)d.bY(B.c("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1,!1),new A.ca2())
d.bY(B.c("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1,!1),new A.ca3(d))
p.b1h(d)
p.aWM(d)
p.a.Id(d)
p.aX5(d)
p.aNf(d)},
aX5(d){var w,v,u,t,s=B.K(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(t.e)s.A(0,A.ML(t))}for(w=A.vj(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.B(0,w[u].c)
d.bY(B.c("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1,!1),new A.cau(this,s,d))},
b1h(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bY(B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1,!1),new A.caT(this))
d.bY(B.c("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1,!1),new A.caU())
d.bY(B.c("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1,!1),new A.caV(this))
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
k=C.a.u(C.a.b6(w,r,Math.min(m,u+4)),new A.caW())||C.a.u(A.dh(C.a.b6(w,r,m)),new A.caX())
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
i=s}h=A.ei5(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.B(0,u)}if(v.a===0)return
s=B.d([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aWM(d){var w,v=this.b,u=B.aE(new B.k(v,new A.caf(),B.r(v).i("k<1>")))
if(u!=null&&u.at&&u.y!=null)d.bY(B.c("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1,!1),new A.cag())
if(!C.c.j(d.gc3(),"categor"))return
d.bY(B.c("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1,!1),new A.cah())
v=new A.cao()
w=new A.cad(d,new A.cab(),v)
w.$2(B.c("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1,!1),1)
w.$2(B.c("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
w.$2(B.c("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1,!1),1)
w.$2(B.c("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
w.$2(B.c("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),1)
d.bY(B.c("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),new A.cai(v))
d.bY(B.c("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1,!1),new A.caj())
d.bY(B.c("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1,!1),new A.cak())},
aNf(d){d.bY(B.c("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1,!1),new A.c9F())
d.bY(B.c("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1,!1),new A.c9G())
d.bY(B.c("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1,!1),new A.c9H())
d.bY(B.c("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1,!1),new A.c9I())},
aad(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aM([0],x.S),a9=B.K(x.N)
for(w=a6.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(t.e)a9.A(0,A.ML(t))}for(v=a9.$ti,s=v.i("ii<1>"),v=v.c,r=B.r(b0),q=r.c,r=r.i("ci<1>"),p=0;p<b0.length;++p){o=b0[p]
n=o.a
if(n===D.fC)a8.B(0,p)
if(n===D.c2&&p+1<b0.length)a8.B(0,p)
m=p>0
if(m){l=o.c
l=l==="and"||l==="then"||l==="but"}else l=!1
if(l){k=C.a.b6(b0,a8.e2(0,I.hQ),p)
j=A.vj(k)
if(!(C.a.u(j,new A.c8W(a9))&&C.a.aS(k,new A.c8X())&&C.a.aS(j,new A.c8Y(a9))))a8.B(0,p)}l=!1
if(m)if(n!==D.an)if(n===D.a4){m=p+1
if(m<b0.length){l=B.c("^(?:of|more|less|extra)$",!0,!1,!1)
m=b0[m]
m=l.b.test(m.c)}else m=l}else m=l
else m=!0
else m=l
if(m){m=new B.ci(b0,p,a7,r)
m.eg(b0,p,a7,q)
m=m.hX(0,9)
i=new B.am(m,new A.c98(),m.$ti.i("am<aN.E,j>")).ac(0," ")+" "
m=$.dRU()
l=!1
if(m.b.test(i)){m=p-1
h=b0[m].a
if(h!==D.fC){g=!1
if(h===D.a4)if(o.c==="of"){h=B.c("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1,!1)
h=!h.b.test(i)}else h=g
else h=g
if(!h){l=B.c("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1,!1)
m=b0[m]
m=!l.b.test(m.c)}else m=l}else m=l}else m=l
if(m)a8.B(0,p)
for(m=new B.ii(a9,a9.r,s),m.c=a9.e,l=p-1;m.q();){h=m.d
h=B.c("^(?:the |my )?"+B.f8(h==null?v.a(h):h)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1,!1)
if(h.b.test(i)){f=b0[l].c
h=B.c("^(?:except|but|of|not)$",!0,!1,!1)
if(!h.b.test(f))h=f!=="and"||a8.j(0,l)
else h=!1
if(h)a8.B(0,p)}}}if(n===D.an){n=$.jf().j(0,o.c)
n=!n}else n=!1
if(n)a9.B(0,o.c)}e=B.y(a8,a8.$ti.c)
C.a.h8(e)
a9=x.U
d=B.d([],a9)
for(v=x.F,s=a6.f,r=x.a,q=a6.r,n=C.a.gbf(w),a0=0;m=e.length,a0<m;){l=e[a0];++a0
a1=C.a.b6(b0,l,a0<m?e[a0]:b0.length)
m=B.a2(a1)
a2=(m==null?a7:m.a)===D.fC?C.a.gD(a1).c:""
m=B.d([],a9)
for(l=a1.length,u=0;u<a1.length;a1.length===l||(0,B.p)(a1),++u){o=a1[u]
if(o.a!==D.fC)m.push(o)}a3=a6.b_L(d)
l=a2==="!!"
if(l&&a3.length!==0){if(C.a.aS(a3,new A.c99())&&!C.a.u(m,new A.c9a())){a4=a6.acm(d)
if(a4.length===0)a5=a7
else{l=B.y(w,r)
C.a.A(l,s)
l=B.y(l,r)
C.a.A(l,a4)
a5=new A.zV(a6,l,m,a2,!0).j2()}if(a5!=null){m=B.y(a4,r)
C.a.A(m,a5.b)
C.a.A(s,m)
d=B.d([],a9)
continue}}if(A.dh(a3).length===0){l=B.y(w,r)
C.a.A(l,s)
if(l.length===0)a5=a7
else{l=B.y(w,r)
C.a.A(l,s)
a5=new A.zV(a6,l,m,a2,a6.y).j2()}if(a5!=null){C.a.A(s,a5.b)
m=a5.a
q.A(0,new B.k(m,n,B.J(m).i("k<1>")))
d=B.d([],a9)
a6.y=!0
continue}}if(A.vj(m).length!==0||C.a.u(m,new A.c9b())){l=B.r(a3).i("k<1>")
h=B.y(C.a.b6(d,0,d.length-a3.length),v)
C.a.A(h,B.JN(new B.k(a3,new A.c9c(),l),1,l.i("w.E")))
C.a.A(h,new B.k(a3,new A.c9d(m),l))
C.a.A(h,m)
d=h}else{l=B.y(d,v)
C.a.A(l,m)
d=l}continue}if(a3.length===0||l){a4=a6.acm(d)
l=B.y(w,r)
C.a.A(l,s)
l=B.y(l,r)
C.a.A(l,a4)
if(l.length!==0){a5=new A.zV(a6,l,m,a2,a6.y).j2()
if(a5!=null){C.a.A(s,a4)
C.a.A(s,a5.b)
m=a5.a
q.A(0,new B.k(m,n,B.J(m).i("k<1>")))
d=B.d([],a9)
a6.y=!0
continue}}}a6.y=!1
l=B.y(d,v)
if(a2.length!==0)l.push(D.GU)
C.a.A(l,m)
d=l}C.a.A(s,a6.acn(d,!0))
C.a.cK(s,new A.c9e())},
b_L(d){var w,v,u,t=C.a.im(d,new A.caF())
if(t<0){w=A.vj(d)
return!new B.k(w,new A.caG(),B.r(w).i("k<1>")).ga1(0).q()&&!C.a.u(d,new A.caH())?D.cu:d}v=C.a.k5(d,new A.caI(),t)
if(v<0)return D.cu
u=C.a.dK(d,v)
return A.vj(u).length===0?D.cu:u},
acn(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this
if(d.length===0)return B.d([],x.R)
w=B.d([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.e2&&t.Q)w.push(t)}s=B.d([],x.R)
v=B.r(d).i("k<1>")
r=B.y(new B.k(d,new A.c8I(w),v),v.i("w.E"))
v=B.d([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a4)v.push(q)
if(v.length===0)for(v=C.a.ga1(r),p=new B.cq(v,new A.c8J()),o=h.b;p.q();){n=v.gE()
if(o.length===0||e)w.push(n)}else{m=h.b4m(r,v)
h.x=null
p=B.r(r).i("mt<1>")
l=B.a2(new B.k(new B.mt(r,new A.c8K(),p),new A.c8M(),p.i("k<w.E>")))
if(l!=null&&m.length>1)h.x=l.w
for(k=null,q=0;q<m.length;++q){j=h.aMd(m[q],r[v[q]],k)
if(j==null)continue
p=!1
if(k!=null)if(j.c==="Tip")p=!(j.x!=null&&j.w!=null)
if(p){p=k.a
o=Math.abs(Math.abs(p)+Math.abs(j.a))
k.a=p<0?-o:o
k.go=Math.abs(j.a)
continue}s.push(j)
k=j}if(s.length!==0){p=B.c("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1,!1)
v=new A.qr(C.a.dK(r,C.a.gG(v))).gc3()
v=p.b.test(v)}else v=!1
if(v)s.push(C.a.gG(s).aZ())
h.b5j(r,s)}for(v=w.length,p=h.d,o=h.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){i=w[u]
if(i.b.length!==0&&C.a.u(o.gjf().a,new A.c8N(i)))continue
s.push(E.bdN(A.d6b(i),p))}return s},
acm(d){return this.acn(d,!1)},
b5j(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qr(d).gc3()
v=B.c("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1,!1)
if(!v.b.test(w))return
v=B.r(d).i("k<1>")
u=B.aE(new B.k(d,new A.cbk(),v))
t=B.aE(new B.k(d,new A.cbl(),v))
s=t==null?null:t.z
v=B.aE(new B.k(d,new A.cbm(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.WC(r,0)}if(q){l=u.w
m.d=l===0?o:B.aj(B.C(o),B.I(o),B.a9(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b4m(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.d([a1],x.g)
w=new A.cbb()
v=new A.cb8(new A.cb9(A.dh(a1)))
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
VE(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.Hc(A.dh(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c8U(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fp(d,e){return this.VE(d,e,null)},
aMd(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qr(a9).gc3(),a7=B.c(" ?[.,]",!0,!1,!1),a8=B.D(a6,a7,"")
a7=B.r(a9)
w=a7.i("k<1>")
v=B.y(new B.k(a9,new A.c9n(),w),w.i("w.E"))
u=B.a2(new B.k(a9,new A.c9o(),w))
a7=a7.i("er<1,fc>")
t=new B.er(new B.k(a9,new A.c9p(),w),new A.c9u(),a7)
s=B.a2(new B.k(t,new A.c9v(),a7.i("k<w.E>")))
if(s==null)s=B.a2(t)
r=B.a2(new B.k(a9,new A.c9w(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.WC(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.c("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1,!1)
n=C.c.X(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.aLU(a9,b0,a8)
if(m!=null){a7=new E.aQ(a4.VE(b0,D.cu,300),a5,"",q,a4.WB(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.c("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pA(v)
k=l.a
j=l.b
i=l.c
h=A.dh(v)
g=A.Hc(h,v)
n=B.c("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aTV(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a2(g.e.a),"income")){n=B.c("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1,!1)
if(n.b.test(a8))n=4000
else{n=B.c("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1,!1)
if(n.b.test(a8))n=1500
else{n=B.c("\\btax\\b",!0,!1,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bv){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.VE(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.c("\\b(?:got|was|been) paid\\b(?! back)",!0,!1,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gjf().wh("income"):k
d=B.c("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1,!1).p(a8)
if(d!=null){o=o.a
a0=B.a2(new B.k(o,new A.c9x(d),B.r(o).i("k<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aQ(o,a1,j,q,a4.WB(a9),a5,a5,a5,!1,!1,a4.b_J(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.a.u(a9,new A.c9y()))a2.z=null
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
a2.c=b1.c}if(r!=null)a4.a_Q(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
WC(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.aj(B.C(w),B.I(w),B.a9(w)-e,12,0,0,0)}return w},
WB(d){var w=B.r(d)
w=new B.er(new B.k(d,new A.cbq(),w.i("k<1>")),new A.cbr(),w.i("er<1,j>")).ac(0," ")
return B.D(w,"_"," ")},
a_Q(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gjf().nQ(w)
if(v!=null)d.fH(v.a)
else{d.b=null
d.y=A.d6b(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aTV(d,e){var w,v,u,t=$.e4Y()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a2(e.e.a),"income")){t=B.c("\\bspent\\b",!0,!1,!1)
return!t.b.test(d)}w=B.c("\\b(?:fine|ticket|bill|charged)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.c("\\b(?:refund|sold|back|reimburse)",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.e4V()
v=B.c("\\$?(\\d+)",!0,!1,!1)
v=B.D(d,v,"1")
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
w=A.N3(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.c("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.c("^(?:plus|\\+) \\$?\\d+",!0,!1,!1)
return t.b.test(d)&&this.b.length===0&&this.f.length===0},
b_J(d,e,f){var w=B.aE(new B.k(d,new A.caD(),B.r(d).i("k<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
aLU(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.d([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga3K().a
v=a3.gbdt()
r=v==null?d:v.a
v=new A.cbE(a6,w,new A.cbD(a6))
t=new A.cbG(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.r(a4).i("k<1>")
v=B.y(new B.k(a4,new A.cbs(),v),v.i("w.E"))
o=A.Hc(A.dh(v),a4)
n=!1
if(o!=null)if(!D.eZK.j(0,B.a2(o.e.a))){v=B.c("^(?:security )?deposit$|^atm",!0,!1,!1)
m=o.c
if(!v.b.test(m)){v=B.c("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dRR()
l=!0
if(!v.b.test(a6)){v=$.dc7()
if(!v.b.test(a6)){v=$.dc6()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.b(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.b(q,C.a.iY(w,new A.cbt(q)).a)
if(a2.a!=null)return new B.b(C.a.iY(w,new A.cbu(a2)).a,a2.a)
return new B.b(w[0].a,w[1].a)}k=$.dS2()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.c("atm|withdr|cash",!0,!1,!1)
a3=!a3.b.test(a6)}if(a3)return new B.b(q,s)
if(v){a3=B.a2(new B.k(w,new A.cbv(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.b(j,r)}if(n)return d
k=$.dc6().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a2(new B.k(w,new A.cbw(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.b(r,s)
if(i!=null)return new B.b(s,i)}h=$.dc7()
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
return d}w=$.dRO()
if(w.b.test(a6)&&A.vj(a4).length<3){i=a3.gTX()
if(i!=null&&i.a!==s)return new B.b(s,i.a)}if(!l){a3=B.c("\\bfrom\\b.*\\bto\\b",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.b(f,e)}return d}}
A.kL.prototype={}
A.zV.prototype={
gwk(){var w,v,u,t=this,s=t.f
if(s===$){w=t.b
v=B.r(w).i("k<1>")
u=B.y(new B.k(w,new A.bIO(),v),v.i("w.E"))
t.f!==$&&B.aC()
t.f=u
s=u}return s},
tb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gwk()
if(e.length===0)return f
w=B.c("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1,!1).p(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.y(e,x.a)
C.a.cc(t,new A.bIb())
A:{if("first"===u){t=C.a.gD(e)
break A}if("second"===u){t=B.qB(e,1)
break A}if("third"===u){t=B.qB(e,2)
break A}if("fourth"===u){t=B.qB(e,3)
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
q=u==="first"?B.b0(e,0,B.cD(2,"count",x.S),t).dJ(0):B.b0(e,e.length-2,f,t).dJ(0)}return new B.b(q,C.c.X(C.c.dk(d,v.index,w.gbp()," ref")))}}v=$.azK()
p=B.c(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1,!1).p(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aE(new B.k(e,new A.bIc(B.ar(t,f)),B.r(e).i("k<1>")))
if(o!=null)return new B.b(B.d([o],x.R),C.c.X(C.c.dk(d,v.index,p.gbp()," ref")))}v=B.c("(?:^| )the transfer(?= |$)",!0,!1,!1)
if(v.b.test(d)){o=B.aE(new B.k(e,new A.bId(),B.r(e).i("k<1>")))
if(o!=null)return new B.b(B.d([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.d([],x.A)
for(v=B.r(e).i("d7<1>"),e=new B.d7(e,v),e=new B.b5(e,e.gC(0),v.i("b5<aN.E>")),t=this.a.a.a,s=B.r(t).i("k<1>"),v=v.i("aN.E"),m=d;e.q();){r=e.d
if(r==null)r=v.a(r)
l=A.ML(r)
k=B.y(l,B.J(l).c)
C.a.cc(k,new A.bIe())
j=B.a2(new B.k(t,new A.bIf(r),s))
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
g=C.c.bmC(" ref ",3)
o=B.fJ(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.a.cc(n,new A.bIg())
e=B.d([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.c("\\s+",!0,!1,!1)
return new B.b(e,C.c.X(B.D(m,v," ")))},
pn(d){var w,v,u,t,s,r
for(w=J.cP(d),v=w.ga1(d);v.q();){u=v.gE()
t=u.aZ()
t.db=null
u.db=t}for(v=this.b,u=v.length,t=this.c,s=0;s<v.length;v.length===u||(0,B.p)(v),++s){r=v[s]
r.dx=w.j(d,r)?new A.qr(t).gc3():null}},
j2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.a.u(b8,new A.bIs()))return b6
w=new A.qr(b8).gc3()
v=B.c("(?<![^ ])[.,](?![^ ])",!0,!1,!1)
w=B.D(w,v,b7)
v=B.c("\\s+",!0,!1,!1)
u=C.c.F(C.c.F(C.c.X(B.D(w,v,b7)),B.c("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1,!1),""),B.c("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1,!1),"it was")
if(u.length===0)return b6
w=b5.gwk()
v=B.r(w).i("k<1>")
t=B.aE(new B.k(w,new A.bIt(),v))
if(t==null)t=B.aE(w)
s=B.c("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1,!1)
if(s.b.test(u)){b8=b5.b
w=B.r(b8).i("k<1>")
r=B.y(new B.k(b8,new A.bIu(),w),w.i("w.E"))
b8=r.length
if(b8===0)return C.c.ae(u,"undo")&&t!=null?b5.uU(B.d([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.aco(p,w)}return new A.kL(B.em(r,B.r(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.c("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1,!1).p(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.jf().j(0,n)){s=$.azK()
s=!s.b.test(u)&&b5.EB(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.pn(B.d([t],x.R))
w=B.r(b8).i("k<1>")
k=B.y(new B.k(b8,new A.bIF(),w),w.i("w.E"))
b8=B.b0(k,k.length-l,b6,B.r(k).c)
j=new A.bB(D.e2,new B.am(b8,new A.bIG(),b8.$ti.i("am<aN.E,j>")).ac(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.d6b(j)
t.Q=!1}else b5.a.a_Q(t,j)
return new A.kL(B.aM([t],x.a),C.j)}}i=b5.a_t(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.c("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1,!1)
s=s.b.test(u)}else s=!1
if(s){b5.pn(B.d([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kL(B.aM([t],x.a),C.j)}s=$.dLu()
g=s.p(u)
f=b5.tb(u)
e=B.aE(new B.k(w,new A.bIH(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.a.u(b8,new A.bII())){m=B.c("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.r(m).i("k<1>")
a0=B.y(new B.k(m,new A.bIJ(e),d),d.i("w.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.k(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.pn(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kL(B.em(a0,B.r(a0).c),C.j)}}a5=B.c("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1,!1).p(u)
a6=B.c("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1,!1).p(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.tb(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.y(new B.k(w,new A.bIK(a7),v),v.i("w.E"))
w=$.azK()
if(w.b.test(u))return b5.uU(a0)
return b5.a9R(a0,C.c.X(C.c.F(C.c.R(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.c("\\d",!0,!1,!1)
a2=!a2.b.test(u)}if(a2){b8=B.y(new B.k(w,new A.bIL(f),v),v.i("w.E"))
return b5.uU(b8)}v=$.azK()
if(v.b.test(u)){a2=B.c("\\d",!0,!1,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.c("\\bstart over\\b",!0,!1,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uU(w)
if(d)return b5.uU(f.a)
return b5.EB(C.c.F(u,v,b7)).length===0?b5.uU(B.d([t],x.R)):b6}v=B.c("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1,!1)
if(v.b.test(u))return b5.uU(w)
if(g!=null&&m)return b5.a9R(w,C.c.X(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
b0=B.aE(new B.k(w,new A.bIM(),B.r(w).i("k<1>")))
v=b5.d
if(v==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.aco(b0,b8)
b8=B.aM([b0],x.a)
b8.A(0,b5.uU(a0).a)
return new A.kL(b8,C.j)}b1=C.c.ae(a9,"ref")||C.c.j(a9," ref")
s=B.c("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1,!1)
s=!s.b.test(a9)
b2=!0
if(s)if(v.length===0){if(!b5.e){v=B.c("^(?:the |)(?:first|second|third|last)",!0,!1,!1)
v=v.b.test(u)}else v=b2
b2=v}b3=new B.k(b8,new A.bIv(),B.r(b8).i("k<1>")).gC(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.c("\\b(?:another|again|also got)\\b",!0,!1,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.c("\\bref\\b",!0,!1,!1)
b8=B.D(a9,b8,b7)
v=B.c("\\s+",!0,!1,!1)
b8=C.c.X(B.D(b8,v,b7))
b4=b5.aHH(a0,b8,!s||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.EB(B.D(a9,"ref",b7)).length===0&&w.length>1
else b8=!1
if(b8){for(b8=w.length,q=0;q<b8;++q)w[q].dy=!1
C.a.gG(a0).dy=!0
return new A.kL(B.K(x.a),C.j)}return b6}return b5.aHG(B.d([t],x.R),u,!1)},
aco(d,e){d.a=e.a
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
uU(d){var w,v,u
this.pn(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kL(B.em(d,B.r(d).c),C.j)},
EB(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.c("^[a-z\xe0-\xff]",!0,!1,!1)
if(s.b.test(t))r.push(A.p8(t,t))}r=A.vj(r)
w=B.r(r).i("k<1>")
r=B.y(new B.k(r,new A.bIa(),w),w.i("w.E"))
return r},
VG(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.c("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.c("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.r(t).i("k<1>")
r=s.i("w.E")
q=B.y(new B.k(t,new A.bHP(),s),r)
p=B.aE(new B.k(t,new A.bHQ(),s))
o=B.y(new B.k(t,new A.bHR(),s),r)
if(o.length>1){r=B.c("\\bnot (?:\\w+ )?@.*@",!0,!1,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a2(o)
n=r==null?e1:r.z}m=C.a.gG(e3).z!=null&&!C.a.u(t,new A.bI0())?A.eqV(e4,e0.a.grt()):e1
l=B.aE(new B.k(t,new A.bI1(),s))
k=B.a2(new B.k(t,new A.bI2(),s))
s=m==null
r=s?e4:C.c.F(e4,B.c("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1,!1),e2)
r=B.D(r,w,e2)
j=B.c("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1,!1)
i=B.D(r,j,e2)
h=C.a.gG(e3)
g=B.c("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1,!1).p(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.c("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.a.u(e3,new A.bI3())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dRU.h(0,f)
if(r==null)r=B.b2(f==null?"":f,e1)
if(r==null){r=B.a2(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.pn(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a6(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kL(B.em(e3,B.r(e3).c),C.j)}}r=B.c("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.EB(i).length===0){a1=C.a.gG(e3).aZ()
a1.db=null
if(p!=null)a1.pa(p.w,e0.a.d)
return new A.kL(B.K(x.a),B.d([a1],x.R))}a2=e0.EB(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.a.gG(q)
j=q.length
if(j===2){j=B.c("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1,!1)
if(j.b.test(e4))e=C.a.gD(q)
else{j=B.c("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.pn(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fp(q[a6],e0.mE(t)))
t.a=t.a<0?-s:s}return new A.kL(B.em(e3,B.r(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fp(e,e0.mE(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.c("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1,!1)
j=j.b.test(e4)}if(j)return new A.kL(B.K(x.a),C.j)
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
if(a9)if(a2.length===1)if(C.a.gZ(a2).c.length>3)if(e4===C.a.gZ(a2).c)if(q.length===0)if(A.dh(a2).length===0)if(e0.a.a.gjf().nQ(e4)==null){b1=B.c("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.pn(B.d([h],x.R))
h.c=A.lC(C.a.gZ(a2).b)
h.as=h.y=h.b=null
return new A.kL(B.aM([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.d([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.an)b1.push(b5)}b6=A.dh(b1)
b1=e0.a.a
b4=b1.gjf()
b7=B.r(a2).i("am<1,j>")
b8=b4.nQ(new B.am(a2,new A.bI4(),b7).ac(0,e2))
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
if(b5.a===D.an){b0=$.d18()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pA(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.a.u(b6,new A.bI5()))b2=b8
else if(b6.length!==0||b4.I1(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.pn(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.am(a2,new A.bI6(),b7).ac(0,e2)
return new A.kL(B.em(e3,B.r(e3).c),C.j)}else{v=B.c("\\b(?:for|at|from|with) [a-z]",!0,!1,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.c("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1).p(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.At(v)
c7=v}}v=B.c("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1,!1)
c9=v.b.test(e4)&&u
v=B.c("\\b(?:an? expense|money out|i spent that)\\b",!0,!1,!1)
d0=v.b.test(e4)&&u
v=B.c("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.pn(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.c("\\btip\\b",!0,!1,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.fc(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.RT(B.aj(2024,1,c7,0,0,0,0),d2.grt())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.er(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.aj(B.C(d3),B.I(d3),B.a9(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.RT(d7,d2.grt())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.WC(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.c("\\b(?:from|out of) @",!0,!1,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.a_Q(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dh(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kL(B.em(e3,B.r(e3).c),C.j)},
a9R(d,e,f,g){return this.VG(d,e,f,g,!1)},
aHH(d,e,f,g){return this.VG(d,e,f,!1,g)},
aHG(d,e,f){return this.VG(d,e,f,!1,!1)},
mE(d){var w,v,u,t=B.d([],x.U),s=d.z
if((s==null?null:s.a)!==C.bv)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.p8(u,u))}return t},
a_t(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.c("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1,!1).p(d)==null){w=B.c("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.r(w).i("k<1>")
u=B.a2(new B.k(w,new A.bIo(),v))
if(u==null||new B.k(w,new A.bIp(),v).gC(0)>1)return j
v=B.d([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.an)v.push(r)}w=this.a
q=w.fp(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.c("\\btips?\\b",!0,!1,!1)
if(t.b.test(d)){e.go=q
return new A.kL(B.aM([e],x.a),C.j)}p=w.a.pA(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.pn(B.d([e],m))
e.bv(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aQ(l,t,n,e.d,w.WB(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kL(B.aM([e],x.a),B.d([k],m))}}
A.Hi.prototype={
gjf(){var w=this.ch
return w===$?this.ch=new A.aJ4(this.a):w},
b2(d,e,f){return A.Af(this,d,e,f==null?new B.Z(Date.now(),0,!1):f).j2()},
Gy(d,e){return this.b2(d,e,null)},
CD(d,e){var w,v,u
if(d.length===0)return!1
w=B.d([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aZ())
w=this.Gy(w,e).c
return w.gcv(w)},
f3(d){var w=A.d2(d).a
if(C.a.u(w,new A.aKj())||new B.k(w,new A.aKk(),B.r(w).i("k<1>")).gC(0)>=9)return!1
return A.dh(w).length!==0||this.k7(d).a!=null},
d3(d){return this.k7(d).a},
k7(d){var w=this.pA(A.d2(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.b(t,u.length===0?null:u.toLowerCase())},
vI(d,e){var w=this.gjf().nQ(d)
w=w==null?null:w.a
return w==null?this.k7(d+" "+e).a:w},
rk(d){var w,v=A.d2(d)
this.Id(v)
w=v.a
w=B.a2(new B.k(w,new A.aKq(),B.r(w).i("k<1>")))
return w==null?null:w.z.a},
gZm(){var w,v=this,u=v.CW
if(u===$){w=new A.aKd(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga3K(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.r(u).i("k<1>")
v=B.a2(new B.k(u,new A.aKl(),w))
w=v==null?B.a2(new B.k(u,new A.aKm(),w)):v
u=w==null?C.a.gD(u):w}return u},
gbdt(){var w=B.a2(J.uV(this.gZm(),new A.aKf()))
return w==null?null:w.b},
gTX(){var w=B.a2(J.uV(this.gZm(),new A.aKr()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a2(new B.k(w,new A.aKs(),B.r(w).i("k<1>")))}return w},
Id(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.an(this.gZm());w.q();){v={}
u=w.gE()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f8(t)
u=B.c("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1,!1)
r=u.b.test(t)||C.a.u(q,new A.aKo(v))?B.c("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1,!1):B.c("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1,!1)
d.bY(r,new A.aKp(v,d))}},
pA(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.r(d),h=new B.er(new B.k(d,new A.aKg(),i.i("k<1>")),new A.aKh(),i.i("er<1,j>")).ac(0," "),g=A.Hc(A.dh(d),d),f=A.vj(d),e=A.e98(f)
i=this.gjf()
w=i.I1(h)
if(w!=null)return new B.ay(w,g==null?e:A.d2V(g,w),j)
for(v=f.length,u=this.a,t=B.r(u).i("k<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a2(new B.k(u,new A.aKi(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.ay(o,!r||f.length===1?"":A.d2V(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.r)if(B.ev(m," ",0))n=B.ev(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.ev(m,i,0)}else i=!0
l=i?"":g.d
i=B.D(l,"_"," ")
return new B.ay(o,i.length===0?i:i[0].toUpperCase()+C.c.a9(i,1),j)}}if(s)return new B.ay(j,e,j)
k=i.a2E(g)
o=k.a
return new B.ay(o,A.d2V(g,o),k.b)}}
A.ccX.prototype={
dE(d,e){var w,v,u=this,t=$.dlE.h(0,d)
if(t==null){t=B.c(d,!1,!1,!1)
$.dlE.l(0,d,t)}w=t.p(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.dk(u.b,w.b.index,w.gbp()," , ")
v=B.c("\\s+",!1,!1,!1)
u.b=B.D(t,v," ");++u.ch
return!0},
aLV(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dE("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccZ(e))
if(e.c==null)e.dE("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.cd_(e))
e.dE("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.cd0(e))
w=B.c("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dE("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cdb(e))
e.dE("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.cdm(e))
e.dE("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.cdx(e))
e.dE("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.cdI(e))
e.dE("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.cdR(e))
e.dE("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.cdS(e))
e.dE("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.cdT(e))
w=B.c("\\d.*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dE("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.cdU(e))
e.dE("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.cd1())
if(!e.dE("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.cd2(e)))if(!e.dE("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.cd3(e)))e.dE("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.cd4(e))
e.dE("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cd5(e))
e.dE("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.cd6(e))
if(e.f==null)e.dE("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cd7(e))
if(e.f!=null)if(!(e.dE("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.cd8(e))||e.dE("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.cd9(e))))return d
w=B.c("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dE("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cda(e))
w=B.c("^[^\\d]*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dE("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.cdc(e))
e.dE("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.cdd(e))
e.dE("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.cde(e))
e.dE("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.cdf(e))
e.dE("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.cdg(e))
u=B.c("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1,!1).p(e.b)
if(u!=null){e.dE("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.cdh(e,u))
if(e.ax)e.dE("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.cdi())}e.dE("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cdj(e))
e.dE("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.cdk(e))
w=B.c("^[^\\d]*\\d.*\\bsold\\b",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dE("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cdl(e))
for(t=0;t<3;++t)if(!e.dE("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.cdn(e)))break
e.dE("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.cdo())
e.dE("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.cdp())
e.dE("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.cdq())
w=B.c(a0,!1,!1,!1)
v=e.b
if(w.b.test(v))if(e.dE("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.cdr(e)))e.dE(a0,new A.cds())
e.dE("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cdt(e))
if(!e.dE("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cdu(e)))if(!e.dE("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.cdv(e)))if(!e.dE("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.cdw(e)))e.dE("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.cdy(e))
if(e.d==null){w=B.c("\\b(?:dutch|split|own)\\b",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dE("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.cdz(e))
if(e.d==null)e.dE("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.cdA(e))
e.dE(a1,new A.cdB(e))
e.dE("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.cdC(e))
e.dE("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.cdD(e))
e.dE("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.cdE(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dE(w[s],new A.cdF(e)))break
e.dE("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.cdG(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dE("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.cdH(e))
if(e.Q){e.dE("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.cdJ(e))
if(!e.dE("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.cdK(e)))if(!e.dE("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.cdL(e)))if(!e.dE(a1,new A.cdM(e)))if(!e.dE("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.cdN(e)))e.dE("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.cdO(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dSe()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dE("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.cdP())
w=B.c(a2,!1,!1,!1).bb(0,e.b)
r=B.y(w,B.J(w).i("w.E"))
if(r.length<=1){w=B.c("\\d ?(?:percent|%)",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.c(a2,!1,!1,!1)
w=B.D(w,v," ")
v=$.dS7()
w=B.D(w,v," ")
v=B.c("[^a-z&\\x27\u2019 -]",!1,!1,!1)
w=B.D(w,v," ")
v=B.c("\\s+",!1,!1,!1)
q=C.c.X(B.D(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dh(A.d2(q).a)
if(p.length===0||new B.k(p,new A.cdQ(),B.r(p).i("k<1>")).gC(0)>1)return d
if(e.at){w=B.c("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.d([],x.s)
for(v=[C.c.R(e.b,0,C.a.gZ(r).b.index),C.c.a9(e.b,C.a.gZ(r).gbp())],n=v.length,s=0;s<n;++s){m=B.a2(A.dh(A.d2(v[s]).a))
m=m==null?d:B.a2(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.cdV(q)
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.c(a2,!1,!1,!1).bb(0,e.a).gC(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.c("^(?:pair )?boots$",!1,!1,!1),"pair of boots"):q
return f+" "+C.h.av(h,2)}}
A.Q1.prototype={
b36(d,e,f,g){var w,v,u,t,s,r=null,q=B.aE(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dsy().p(f)
p=!0
if(w!=null)if(A.dfF(q.c)){p=w.b[2]
p.toString
p=A.dfF(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.b2(e,v,g)
v=u.a
t=B.aE(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.MJ(d,v,p,g)
p=B.bu(u.c,x.a)
p.A(0,s.c)
return new E.L(s.a,s.b,p)},
b9c(d,e,f){var w,v,u,t,s,r,q=this
if(q.ds.length===0){w=$.lr()
v=q.b_
w=w.b.test(v)||e.b.length!==1}else w=!0
if(w)return!1
w=B.c("^\\W*[a-z]",!1,!1,!1)
if(!w.b.test(f))return!1
u=A.d2(q.b_).a
t=A.d2(f).a
w=!0
if(C.a.u(A.dh(u),new A.aLr()))if(C.a.u(A.dh(t),new A.aLs())){w=B.y(u,x.F)
C.a.A(w,t)
w=C.a.u(A.dh(w),new A.aLt(u))}if(w)return!1
s=d.f3(q.b_)?d.d3(q.b_):null
r=C.a.gZ(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eW(){var w=this,v=A.a99()
v.Lc(w)
v.ex=w.ex
v.iN=w.iN
v.jV=w.jV
v.nD=w.nD
v.jW=w.jW
v.mW=w.mW
return v},
Lc(d){var w,v,u,t,s=this
s.bk=d.bk
s.fE=d.fE
s.vW=d.vW
s.i6=d.i6
s.ft=d.ft
s.e7=d.e7
s.l_=d.l_
s.kt=d.kt
w=B.y(d.i8,x.S)
s.i8=w
s.ma=d.ma
s.ku=d.ku
s.mX=d.mX
s.iO=d.iO
s.l0=d.l0
s.nE=d.nE
s.mY=d.mY
s.lH=d.lH
s.lI=d.lI
s.nF=d.nF
s.l1=d.l1
s.l2=d.l2
s.fj=d.fj
s.iw=d.iw
s.kv=d.kv
s.dW=d.dW
s.bw=d.bw
s.e1=d.e1
s.nH=d.nH
s.nI=d.nI
s.jb=d.jb
s.jX=d.jX
s.pI=d.pI
s.pH=d.pH
s.oG=d.oG
s.nG=d.nG
s.mb=d.mb
s.bV=d.bV
w=B.d([],x.R)
for(v=d.f6,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aZ())
s.f6=w
w=B.y(d.ea,x.N)
s.ea=w
s.eI=d.eI
s.fC=d.fC
s.i7=d.i7
s.cu=d.cu
s.d7=d.d7
s.r2=d.r2
s.pJ=d.pJ
s.b_=d.b_
s.ds=d.ds
s.dH=d.dH
s.es=d.es
s.hg=d.hg
s.jY=d.jY},
amj(d){var w,v,u,t=this
if(t.mW==null||t.nD.length===0||t.ex.length===0)return!1
w=t.nD+" "+t.ex
if(w.length+d.length>160)return!1
if(A.c3s(w,d))return!0
v=$.lr()
u=t.nD
v=v.b
if(v.test(u)){u=t.ex
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.d64(w,d,t.jW.length===0)},
dQ(d,e,f,g){var w,v,u,t,s=this.aWX(d,e,f,g),r=C.c.X(this.vW+" "+f),q=B.d([],x.R)
for(w=s.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(t.e&&t.fr.length===0)q.push(t)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.gan(q)}else q=!1
this.vW=q?r:""
return s},
Iq(d,e,f){return this.dQ(d,e,f,null)},
aWX(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=$.dsO().p(a2)
if(d==null)w=e
else{d=d.b[1]
w=d==null?e:d.toLowerCase()}if(w!=null){d=B.K(x.a)
for(v=a1.length,u=0;u<a1.length;a1.length===v||(0,B.p)(a1),++u){t=a1[u]
s=!1
if(t.e)if(t.y==null){s=t.as
s=(s==null?e:s.toLowerCase())===w}if(s)d.B(0,t)}if(d.a!==0){for(v=B.c3(d,d.r,d.$ti.c),s=v.$ti.c;v.q();){r=v.d
if(r==null)r=s.a(r)
r.y=r.as
r.b=r.as=null
r.f=!1}return new E.L(a1,C.j,d)}}q=A.e8Y(a2)
d=x.R
v=B.d([],d)
for(s=a1.length,u=0;u<a1.length;a1.length===s||(0,B.p)(a1),++u){t=a1[u]
if(t.e&&t.a!==0)v.push(t)}if(q!=null&&v.length!==0){p=q.a?v:B.d([C.a.gG(v)],d)
for(d=p.length,v=q.b,u=0;u<p.length;p.length===d||(0,B.p)(p),++u){t=p[u]
o=E.xm(v)
s=t.ch=o.a
if(!o.b)t.f=!0
n=Math.abs(t.a)
if(n<1e4)if(!C.eo.af(s)){s=C.bo.h(0,s)
s=C.bT.j(0,s==null?"":s)}else s=!0
else s=!1
if(s){s=Math.abs(n*100)
t.a=t.a<0?-s:s}}return new E.L(a1,C.j,B.bu(p,x.a))}if(f.fE.length!==0){v=$.azl()
if(v.b.test(a2))return new E.L(a1,C.j,B.K(x.a))
m=A.ehc(f.fE,a2)
f.fE=""
if(m!=null){v=$.lr()
if(!v.b.test(m)){f.fE=m
return new E.L(a1,C.j,B.K(x.a))}a2=m}}if(A.ehd(a2,B.aE(a1))){f.fE=a2
return new E.L(a1,C.j,B.K(x.a))}l=A.e8Z(a2)
d=B.d([],d)
for(v=a1.length,u=0;u<a1.length;a1.length===v||(0,B.p)(a1),++u)d.push(a1[u].aZ())
v=l==null
k=v?e:l.a
if(k==null)k=a2
j=$.dM7().p(k)
s=!1
if(a1.length!==0)if(j!=null){r=j.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){s=r[2]
r=s
r.toString
s=C.c.j(r," ")&&$.FZ().af(s.toLowerCase())}}if(s)k="then "+B.e(j.b[2])
if(a1.length!==0){s=$.dM6()
s=s.b.test(k)}else s=!1
if(s)return new E.L(a1,C.j,B.K(x.a))
i=B.aE(a1)
$.d5Z=A.dl3(i)
$.dl5=i!=null&&i.e&&i.a>0
h=A.ehe(k)
if(h!=null&&f.aYy(a0,a1,k,h,a3))k="make it "+h
g=f.ajY(a0,a1,k,a3)
if(g==null)g=f.EC(a0,a1,k,a3)
if(!v)l.Rt(d,g.a)
A.e8X(d,g)
return g},
aYy(d,e,f,g,h){var w,v,u,t,s,r,q,p,o=this,n=B.aE(e),m=!0
if(n!=null)if(n.e)if(!(n.x!=null&&n.w!=null))if(!o.ma){m=$.lr()
w=o.ex
if(!m.b.test(w)){m=o.ex
w=B.c("\\d",!1,!1,!1)
m=!(!w.b.test(m)&&A.dl7(m))}else m=!1}if(m)return!1
v=A.bv(g)*100
u=Math.abs(n.a)
if(v*3<u||v>u*3)return!1
t=C.a.ca(e,0,new A.aL3(),x.S)
if(e.length>1&&Math.abs(v-t)<t*0.03)return!1
s=o.eW()
m=B.d([],x.R)
for(w=e.length,r=0;r<e.length;e.length===w||(0,B.p)(e),++r)m.push(e[r].aZ())
q=s.ajY(d,m,f,h)
if(q==null)q=s.EC(d,m,f,h)
w=q.b
if(w.length===0){p=q.c
p=p.gC(p)===1}else p=!1
if(p){w=q.c
return w.gZ(0)===C.a.gG(m)&&Math.abs(w.gZ(0).a)===C.h.a6(v)&&w.gZ(0).c!==n.c&&q.a.length===e.length}return w.length===1&&q.c.aS(0,new A.aL4(m))&&q.a.length===e.length+1},
ajY(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=!0
if(d instanceof A.Hi)if(e.length!==0)if(C.a.gG(e).e)if(!h.ma)if(h.i8.length===0)if(!(C.a.gG(e).c.length===0&&C.a.gG(e).b==null))if(!C.a.gG(e).Q)if(!C.a.u($.dbS(),new A.aL6(a0))){w=$.dbN()
if(!w.b.test(a0)){w=$.dbP()
if(!w.b.test(a0)){w=$.dbV()
if(!w.b.test(a0)){w=$.dbT()
if(!w.b.test(a0)){w=$.dsD()
if(!w.b.test(a0)){w=$.d99()
w=!w.b.test(a0)}else w=!1
if(!w){w=$.lr()
v=h.ex
w=w.b
u=!1
if(!w.test(v)){v=$.dsv()
t=h.ex
if(!v.b.test(t)){v=$.dsw()
u=h.ex
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.d64(h.ex,a0,h.iN.length===0))if(!h.amj(a0)){if(!w.test(a0)){w=$.d0j()
w=!w.b.test(a0)}else w=!1
if(!w){f=$.dsF()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.ET(a0),$.dsf(),""),$.dsi(),""),$.dsQ(),""),$.d0i(),"bill "),$.dsm(),""),$.dsP()," "),$.dsn(),""),$.dsk(),"")
f=f.b.test(w)}}}}}}}}if(f)return g
f=h.eW()
w=x.R
v=B.d([],w)
for(u=e.length,s=0;s<e.length;e.length===u||(0,B.p)(e),++s)v.push(e[s].aZ())
r=f.EC(d,v,a0,a1)
q=C.a.aS(e,new A.aL7(r))
p=C.c.X(A.ET(a0))!==C.c.X(a0)
o=r.a.length-e.length
f=!1
if(q)if(o>0)f=!(p&&o>1)
if(f)return g
n=A.a99()
m=n.EC(d,C.j,C.c.F(a0,$.d97(),""),a1).a
if(m.length!==1)return g
l=C.a.gZ(m)
k=B.em(B.d(l.c.toLowerCase().split(" "),x.s),x.N)
f=$.d99()
j=f.b.test(a0)
f=!1
if(q)if(o===0){f=$.lr()
f=!f.b.test(a0)||A.dh(A.d2(a0).a).length===0}if(f)return g
if(l.a>0){f=$.dsR()
i=f.b.test(a0)}else i=!1
f=l.c
if(f.length===0){if(!i)v=(j||p)&&l.b!=null
else v=!0
v=!v}else v=!1
u=!0
if(!v){v=l.a
if(v!==0)if(!(l.x!=null&&l.w!=null))if(!l.at){u=!1
if(l.b==null)if(v<0){v=$.d9e()
if(v.b.test(f)){f=$.d0i()
f=!f.b.test(a0)}else f=!1
if(!f)if(A.dh(A.d2(a0).a).length===0){f=$.d0i()
if(!f.b.test(a0)){f=$.ds6()
f=!f.b.test(a0)}else f=u}else f=u
else f=!0}else f=u
else f=u
f=f||C.a.u(e,new A.aL8(k))}else f=u
else f=u
else f=u}else f=u
if(f)return g
h.Lc(n)
h.ex=a0
h.jV=null
f=B.y(e,x.a)
f.push(l)
return new E.L(f,B.d([l],w),F.aR)},
EC(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.ex
v=d.jV
u=v!=null
t=!1
if(u)if(A.d64(w,a4,d.iN.length===0)){if(d.mW!=null){s=d.nD
s=s.length!==0&&A.c3s(s+" "+w,a4)&&!A.c3s(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.amj(a4)
else u=!1
if(u){r=d.iN
if(!t){w=d.nD+" "+w
u=d.mW
u.toString
r=d.jW
v=u}d.mW=null
u=x.R
s=B.d([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aZ())
d.Lc(v)
d.jV=null
o=d.EC(a2,s,w+" "+A.dlj(a3,a1.a),a5)
s=B.d([],u)
for(q=o.a,n=q.length,m=B.r(a3).i("k<1>"),p=0;p<q.length;q.length===n||(0,B.p)(q),++p){l=q[p]
k=B.a2(new B.k(a3,new A.aKI(l),m))
s.push(k==null?l:k)}u=B.d([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){l=s[p]
if(!C.a.j(a3,l))u.push(l)}return new E.L(s,u,F.aR)}d.mW=d.jV
d.nD=w
d.jW=d.iN
u=A.a99()
u.Lc(d)
d.jV=u
d.es=w
d.ex=a4
u=x.R
s=B.d([],u)
for(q=a3.length,p=0;n=a3.length,p<n;a3.length===q||(0,B.p)(a3),++p)s.push(a3[p].aZ())
d.iN=s
if(n!==0){s=$.dR5()
q=a1.a
s=s.b.test(q)}else s=!1
q=!0
if(!s)if(!C.a.u($.dbS(),new A.aKJ(a1)))s=a3.length!==0&&A.ehv(a3,a1.a)
else s=q
else s=q
if(s)return new E.L(a3,C.j,B.K(x.a))
s=$.dsI()
if(s.b.test(w)){s=$.dsj()
q=a1.a
s=s.b.test(q)}else s=!1
if(s)return new E.L(a3,C.j,B.K(x.a))
a1.a=C.c.v(a1.a,$.d9f(),new A.aKK())
s=!1
if(a3.length!==0){q=$.dbQ()
n=C.a.gG(a3).c
if(!q.b.test(n)){s=$.dss()
q=a1.a
s=s.b.test(q)}}if(s)a1.a="and "+a1.a
a4=C.c.v(C.c.v(C.c.F(C.c.F(C.c.F(a1.a,$.dRa(),""),$.dQW(),""),$.dRx(),"two times "),$.dRp(),new A.aKL()),$.dQ4(),new A.aKM())
a1.a=a4
s=$.dbT().p(a4)
j=s==null?a0:s.b[1]
s=B.aE(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bv(j)*200>i&&A.bv(j)*100<i)a1.a="make it "+j
a4=A.dlj(a3,A.ET(a1.a))
a1.a=a4
h=C.c.F(a4,$.dc1(),"")
if(h.length===0&&a3.length!==0)return new E.L(a3,C.j,B.K(x.a))
s=$.lr()
if(s.b.test(h))a1.a=h
if(a3.length===0){s=$.dMb().p(a1.a)
s=s==null?a0:s.b[1]
d.hg=s==null?d.hg:s}else{s=$.dMQ()
q=a1.a
if(s.b.test(q))d.hg=""}s=a1.a
g=$.dO5().p(s)
l=B.aE(a3)
s=!1
if(g!=null)if(l!=null)if(l.e){s=g.b
q=s[1]
q.toString
q=A.dlg(q)
s=s[2]
s.toString
s=C.h.a6((q-A.bv(s))*100)===Math.abs(l.a)}if(s)return new E.L(a3,C.j,B.K(x.a))
f=d.jY
o=A.ehH(d,a2,a3,a1.a,a5)
if(o==null){u=B.d([],u)
for(s=a3.length,p=0;p<a3.length;a3.length===s||(0,B.p)(a3),++p)u.push(a3[p].aZ())
o=d.NN(a2,a3,d.bS,a5)
A.ehI(d,a2,u,o,d.bS)}if(d.jY===f)d.jY=0
u=d.hg
if(u.length!==0&&o.b.length!==0){u=B.a2(a2.b2(C.j,"lunch 1 on "+u,a5).b)
e=u==null?a0:u.d
for(u=o.b,s=u.length,q=e!=null,p=0;p<s;++p){l=u[p]
if(q&&l.z==null)l.d=e}}return o},
NN(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=b9.length,b7=b5.l_
b5.l_=null
if(b7!=null&&b7.a>=b6)b7=null
w=b5.kt
if(w!=null)w=w>=b6||C.a.u(b5.i8,new A.aLa(b6,b9))
else w=!1
if(w){b5.kt=null
b5.i8=B.d([],x.t)
b5.ma=!1}v=new A.aLn(b5,b9)
if(b6>1){w=$.dsz()
w=w.b.test(c0)}else w=!1
if(w){u=b8.b2(b9,"put them together",c1)
b5.b_=""
return u}t=$.dsg().p(c0)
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
return v.$1(B.aM([s],x.a))}q=$.ds7().p(c0)
r=!1
if(q!=null){p=$.d0k()
o=b5.bV
if(!p.b.test(o)){p=q.b[2]
if(!C.c.ae(p.toLowerCase(),"and")){r=p
r.toString
r=!C.a.u(A.dh(A.d2(r).a),new A.aLb())&&C.a.u(b9,new A.aLc())}}}if(r){w=q.b
n=b5.NN(b8,b9,B.e(w[1])+" of that was "+B.e(w[2]),c1)
if(b5.kt!=null){m=b5.NN(b8,n.a,"the rest was "+B.e(w[3]),c1)
w=B.bu(n.c,x.a)
w.A(0,m.c)
return new E.L(m.a,n.b,w)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b9[l]
w=$.d0l()
if(w.b.test(c0)){s.bv(k)
s.go=0
return v.$1(B.aM([s],x.a))}i=$.d9d().p(c0)
h=B.c("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1,!1).p(j)
if(i!=null&&h!=null){g=new A.aLo()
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
e=C.c.dk(j,w.index,p,r)
for(w=b9.length,d=0;d<w;++d){a0=b9[d]
a0.dy=a0===s}u=b8.b2(b9,e,c1)
for(w=b9.length,d=0;d<w;++d)b9[d].dy=!1
if(u.b.length===0){w=u.c
w=w.gC(w)===1}else w=!1
if(w){b5.l_=new B.ay(l,k,e)
return v.$1(B.aM([s],x.a))}}}}f=b5.kt
w=f!=null
if(w){s=b9[f]
if(b5.i8.length!==0){r=$.d0l()
r=r.b.test(c0)}else r=!1
if(r){t=b9[C.a.nX(b5.i8)]
s.bv(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aZ()
t.e=!1
return v.$1(B.aM([s,t],x.a))}a1=$.dsG().p(c0)
if(a1!=null){w=a1.b
r=w[1]
r.toString
a2=b8.k7(r)
a3=a2.a
a4=a2.b
r=a3!=null
if(r&&a3===s.b)return v.$1(B.K(x.a))
s.db=null
s.db=s.aZ()
s.as=s.y=null
if(a4==null){w=w[1]
w.toString}else w=a4
s.c=A.lC(w)
if(r)s.fH(a3)
else s.b=null
return v.$1(B.aM([s],x.a))}a5=$.dst().p(c0)
if(a5!=null){r=b5.i8
a0=B.a2(new B.am(r,new A.aLf(b9),B.r(r).i("am<1,aQ>")).ng(0,new A.aLg(a5)))
if(a0!=null){a0.db=null
a0.db=a0.aZ()
a0.e=!1
return v.$1(B.aM([a0],x.a))}}r=$.d9b()
if(r.b.test(c0)&&b5.i8.length!==0){r=A.d2(c0).a
p=B.r(r).i("k<1>")
a6=B.y(new B.k(r,new A.aLh(),p),p.i("w.E"))
if(a6.length!==1)a7=0
else{r=b5.i8
if(C.a.gZ(a6).f)p=C.a.gZ(a6).d
else{p=C.a.gZ(a6).e
p=(p==null?0:p)*100}a7=C.a.ca(r,p,new A.aLi(b9),x.S)}if(a7>0){s.db=null
s.db=s.aZ()
s.bv(a7)
return v.$1(B.aM([s],x.a))}}r=$.d0k()
if(r.b.test(c0)){r=$.lr()
r=r.b.test(c0)}else r=!1
if(r)for(r=b9.length,d=0;d<r;++d){a0=b9[d]
a0.dy=a0===s}}a8=C.a.im(b9,new A.aLj())
if(a8>=0){r=$.dsJ()
r=r.b.test(c0)}else r=!1
if(r){b5.kt=a8
b5.i8=B.d([],x.t)
b5.ma=!0
return v.$1(B.K(x.a))}r=x.t
p=B.d([],r)
for(o=b9.length,d=0;d<b9.length;b9.length===o||(0,B.p)(b9),++d)p.push(Math.abs(b9[d].a))
u=b5.aSh(b8,b9,c0,c1)
a9=new A.aL9(u)
o=B.d([],r)
b0=u.a
l=0
for(;;){if(!(l<b6&&l<b0.length))break
if(!J.q(a9.$1(l),p[l]))o.push(l);++l}b1=B.d([],r)
for(b2=u.b,l=0;l<b0.length;++l)if(C.a.j(b2,b0[l]))b1.push(l)
b3=C.a.u(A.d2(c0).a,new A.aLk())
if(b5.ma&&w){b4=!1
if(b1.length===1)if(C.a.gZ(b1)>=b6)if(o.length===0){b4=b0[C.a.gZ(b1)]
b4=!(b4.x!=null&&b4.w!=null)&&a9.$1(C.a.gZ(b1))<a9.$1(f)&&!C.a.u(A.dh(A.d2(c0).a),new A.aLl())}if(b4){b0[f].bv(a9.$1(f)-a9.$1(C.a.gZ(b1)))
C.a.B(b5.i8,C.a.gZ(b1))
w=B.bu(u.c,x.a)
w.B(0,b0[f])
return new E.L(b0,b2,w)}if(b3&&b1.length!==0)b5.ma=!1}if(w&&b1.length===0&&o.length===1){l=C.a.gZ(o)
if(C.a.j(b5.i8,l)&&b0[l].e){a7=a9.$1(f)+p[l]-a9.$1(l)
if(a7>0)b0[f].bv(a7)
w=B.bu(u.c,x.a)
w.B(0,b0[f])
return new E.L(b0,b2,w)}if(l===f){w=$.d9b()
w=w.b.test(c0)}else w=!1
if(w){a7=C.a.ca(b5.i8,a9.$1(l),new A.aLm(a9),x.S)
if(a7>0)b0[l].bv(a7)
return u}}w=$.d0k()
if(w.b.test(c0)&&b1.length!==0)if(o.length===1&&p[C.a.gZ(o)]-a9.$1(C.a.gZ(o))===C.a.ca(b1,0,new A.aLd(a9),x.S)){if(b5.kt!==C.a.gZ(o))b5.i8=B.d([],r)
b5.kt=C.a.gZ(o)
w=B.y(b5.i8,x.S)
C.a.A(w,b1)
b5.i8=w}else if(o.length===0&&b1.length>1){b5.kt=C.a.gD(b1)
w=x.S
r=b5.i8=B.b0(b1,1,null,w).dJ(0)
a7=B.b0(r,1,null,B.r(r).c).ca(0,a9.$1(C.a.gD(b1)),new A.aLe(a9),w)
w=$.dsx()
if(w.b.test(c0)&&a7>0)b0[C.a.gD(b1)].bv(a7)}w=!b3
if(w){r=B.c("\\bhalf\\b",!1,!1,!1)
r=r.b.test(c0)}else r=!0
b2=!1
if(r)if(b1.length===0)if(o.length===1)if(b0[C.a.gZ(o)].e){r=$.ds8()
w=r.b.test(c0)||w}else w=b2
else w=b2
else w=b2
else w=b2
if(w)b5.l_=new B.ay(C.a.gZ(o),p[C.a.gZ(o)],c0)
return u},
aSh(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d98()
if(!a0.b.test(a3)){a0=!1
if(a2.length!==0){w=$.lr()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.dsa()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new E.L(a2,C.j,B.K(x.a))
a0=x.R
w=B.d([],a0)
for(v=a2.length,u=0;t=a2.length,u<t;a2.length===v||(0,B.p)(a2),++u)w.push(a2[u].aZ())
if(d.bV.length!==0&&t!==0&&d.dH.length!==t&&d.f6.length===t&&B.bh(a2,0,x.a).aS(0,new A.aKv(d))){d.b_=d.bV
d.dH=d.ds=w}s=$.dsB().p(a3)
v=!1
if(s!=null)if(C.c.X(d.bV).toLowerCase()===s.b[2].toLowerCase()){v=d.f6.length
t=a2.length
v=v===t&&t>1}if(v){for(a0=B.bh(a2,0,x.a),w=J.an(a0.a),a0=a0.b,v=new B.bP(w,a0);v.q();){t=v.c
t=t>=0?new B.b(a0+t,w.gE()):B.a4(B.aY())
t.b.d=d.f6[t.a].d}d.b_=d.bV=""
a0=s.b
return d.MJ(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}v=$.dsE()
if(v.b.test(a3)){v=B.c("\\d\\W*$",!0,!1,!1)
t=d.bV
v=v.b.test(t)}else v=!1
if(v){r=d.bV+" "+a3
w=B.d([],a0)
for(v=d.f6,t=v.length,u=0;u<v.length;v.length===t||(0,B.p)(v),++u)w.push(v[u].aZ())
q=a1.b2(w,r,a4)
w=B.d([],a0)
for(v=q.a,t=v.length,p=B.r(a2).i("k<1>"),u=0;u<v.length;v.length===t||(0,B.p)(v),++u){o=v[u]
n=B.a2(new B.k(a2,new A.aKw(o),p))
w.push(n==null?o:n)}d.bV=r
d.b_=""
a0=B.d([],a0)
for(v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){o=w[u]
if(!C.a.j(a2,o))a0.push(o)}return new E.L(w,a0,B.K(x.a))}d.bV=a3
d.f6=w
m=d.b_.length!==0&&d.dH.length===a2.length&&B.bh(a2,0,x.a).aS(0,new A.aKx(d))
l=!0
if(!d.d7)if(!d.r2){if(d.pJ==null){v=$.lr()
if(!(v.b.test(a3)&&C.a.u(a2,new A.aKy())))if(d.i6==null)if(d.ea.length===0)if(d.eI.length===0)if(!d.fC)if(!d.e7)if(!d.ft){v=$.a47()
t=d.bk
v=v.b.test(t)||C.c.ae(d.bk,"add ")||C.a.u(a2,new A.aKz())}else v=l
else v=l
else v=l
else v=l
else v=l
else v=l
else v=l}else v=l
l=v}q=d.MJ(a1,a2,a3,a4)
v=!1
if(m)if(!l)if(!d.b9c(a1,q,a3))if(!(d.i8.length!==0&&C.a.u(q.b,new A.aKA())))if(d.ea.length===0)if(d.eI.length===0)if(!d.fC)if(!C.a.u(a2,new A.aKB())){if(a2.length!==0){t=$.a47()
t=t.b.test(a3)}else t=!1
if(!t){t=d.b_
if(t.length+a3.length<300){p=B.c("\\d\\W*$",!0,!1,!1)
if(p.b.test(t)){t=B.c("^\\W*\\d",!0,!1,!1)
t=t.b.test(a3)}else t=!1
if(!t){v=B.c("^\\W*(?:(?:no|nope|sorry|wait|actually|oops|scratch|delete|remove|undo)\\b|the (?:first|last) (?:two|three|2|3|one)\\b)",!1,!1,!1)
v=!v.b.test(a3)}}}}if(v){v=B.d([],a0)
for(t=d.ds,p=t.length,u=0;u<t.length;t.length===p||(0,B.p)(t),++u)v.push(t[u].aZ())
k=a1.b2(v,d.b_+" "+a3,a4)
j=A.e9e(d.b_,w)
i=A.dfE(w,q,a3,d.b_,j)
h=A.dfE(d.ds,k,d.b_+" "+a3,"",!1)
v=q.b
if(v.length===0){t=q.c
g=t.gcv(t)&&C.a.u(A.d2(a3).a,new A.aKC())}else g=!1
if(!j){f=!1
if(!g){t=$.dsp()
t=t.b.test(a3)}else t=!1
if(!t){t=$.lr()
if(!t.b.test(a3))if(v.length===0){v=q.c
if(!v.gan(v)){v=C.a.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.azk()
v=!v.b.test(a3)&&!C.a.u(w,new A.aKD(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bk=""
d.b_=d.b_+" "+a3
v=B.d([],a0)
for(t=k.a,p=t.length,u=0;u<t.length;t.length===p||(0,B.p)(t),++u)v.push(t[u].aZ())
d.dH=v
v=B.d([],a0)
for(p=t.length,n=x.i,u=0;u<t.length;t.length===p||(0,B.p)(t),++u){o=t[u]
e=B.a2(new B.k(w,new A.aKE(o),n))
v.push(e==null?o:e)}a0=B.d([],a0)
for(t=v.length,u=0;u<v.length;v.length===t||(0,B.p)(v),++u){o=v[u]
if(!C.a.j(w,o))a0.push(o)}return new E.L(v,a0,B.K(x.a))}}if(m){v=q.c
v=v.gcv(v)&&q.b.length===0}else v=!0
if(v){d.b_=w.length===0?a3:""
d.ds=w}else if(d.b_.length===0||q.b.length!==0){d.b_=a3
d.ds=w}else{w=q.c
v=!1
if(w.gan(w))if(A.cIA(a3)||a3.split(" ").length<4){w=$.azl()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.b_=d.b_+" "+a3}a0=B.d([],a0)
for(w=q.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)a0.push(w[u].aZ())
d.dH=a0
return q},
MJ(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b36(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.cu
v=$.dsH()
if(v.b.test(d4))v=2
else{v=$.dse()
v=v.b.test(d4)?1:0}c9.cu=v
if(c9.ea.length!==0){u=A.d2(d4).a
v=x.s
t=B.d([],v)
for(s=$.dsL().bb(0,d4),s=new B.dB(s.a,s.b,s.c),r=x.d;s.q();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.k(u,new A.aKO(),B.r(u).i("k<1>")).gC(0)
o=t.length===c9.ea.length
if((s===1||o)&&C.a.aS(u,new A.aKP())){n=o?t:B.d([d4],v)
m=B.d([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.b2(l,C.a.e3(c9.ea,0)+" "+j,d5)
l=i.a
C.a.A(m,i.b)}c9.cu=0
return new E.L(l,m,B.K(x.a))}if(!A.e9b(u))c9.ea=B.d([],v)}h=A.d2W(d2,d4)
if(h.length>1){c9.ea=h
return new E.L(d3,C.j,B.K(x.a))}v=c9.eI
if(v.length!==0){o=v+" "+d4
v=B.c("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1,!1)
if(v.b.test(o)){c9.eI=o
return new E.L(d3,C.j,B.K(x.a))}c9.eI=""
return d2.b2(d3,o,d5)}if(C.a.u(d3,new A.aKQ())){v=B.c("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1,!1)
v=v.b.test(d4)}else v=!1
if(v){c9.eI=d4
return new E.L(d3,C.j,B.K(x.a))}v=B.r(d3).i("k<1>")
g=B.aE(new B.k(d3,new A.aKW(),v))
if(g!=null&&g.Q){q=B.c("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1,!1).p(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.a.aS(A.dh(A.d2(t).a),new A.aKX())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.b2(d3,t,d5)
v=v[2]
v.toString
e=d2.b2(f.a,v,d5)
v=B.bu(f.c,x.a)
v.A(0,e.c)
return new E.L(e.a,e.b,v)}}if(c9.fC){c9.fC=!1
return d2.b2(d3,"make that two, "+d4,d5)}if(C.a.u(d3,new A.aKY())){t=$.dsq()
t=t.b.test(d4)}else t=!1
if(t){c9.fC=!0
return new E.L(d3,C.j,B.K(x.a))}d=B.aE(new B.k(d3,new A.aKZ(),v))
a0=c9.i7
if(a0!=null&&d!=null){t=$.dsr()
if(t.b.test(d4))return new E.L(d3,C.j,B.K(x.a))
c9.i7=null
t=$.dsc()
if(t.b.test(d4)){v=a0.a
i=d2.b2(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dsl().p(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.i7=new B.b(t,d.c)}a2=B.aE(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!C.a.u(d3,new A.aL_()))if(C.e.S(a2.a,100)===0){t=B.c("^\\W*\\d\\d\\W*$",!0,!1,!1)
t=t.b.test(d4)}if(t){t=B.c("\\d+",!0,!1,!1).p(d4).b[0]
t.toString
a3=B.ar(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bv(f+a3)
return new E.L(d3,C.j,B.aM([a2],x.a))}}a4=c9.i6
a5=c9.ft
a6=c9.e7
c9.i6=null
c9.e7=c9.ft=!1
if(d3.length!==0){t=$.dsA()
t=t.b.test(d4)}else t=!1
if(t){v=B.d([],x.u)
for(t=d3.length,k=0;k<d3.length;d3.length===t||(0,B.p)(d3),++k)v.push(d3[k].e)
i=d2.b2(d3,d4,d5)
c9.i6=v
return i}t=!1
if(a4!=null)if(a4.length===d3.length){s=$.lr()
if(!s.b.test(d4)){t=$.dsh()
t=!t.b.test(d4)}}if(t){a7=new A.aKN(a4)
t=B.d([],x.R)
for(s=d3.length,k=0;k<d3.length;d3.length===s||(0,B.p)(d3),++k)t.push(d3[k].aZ())
s="delete "+d4
i=d2.b2(a7.$1(t),s,d5)
t=i.c
if(t.gcv(t)&&i.b.length===0)return d2.b2(a7.$1(d3),s,d5)}if(a6){t=$.d9c()
t=t.b.test(d4)}else t=!1
if(t)return new E.L(d3,C.j,B.K(x.a))
if(d3.length!==0){t=$.dsK()
t=t.b.test(d4)}else t=!1
c9.e7=t
if(a5||C.a.u(d3,new A.aL0())){t=$.qa()
t=t.b.test(d4)}else t=!1
if(t)return d2.b2(d3,"no, "+d4,d5)
a8=c9.r2
c9.r2=!1
a9=c9.pJ
c9.pJ=null
if(C.a.u(d3,new A.aL1())){t=$.dsu()
if(t.b.test(d4)){c9.r2=!0
return new E.L(d3,C.j,B.K(x.a))}if(a8){t=$.ds9()
t=t.b.test(d4)}else t=!1
if(t)return new E.L(d3,C.j,B.K(x.a))
b0=$.dsC().p(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.pJ=new B.b(t,v)
return new E.L(d3,C.j,B.K(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aE(new B.k(d3,new A.aL2(a9),v))
v=!1
if(f!==e)if(b3!=null){v=$.lr()
v=!v.b.test(d4)}if(v){if(A.Q2(b3,b1))return new E.L(d3,C.j,B.K(x.a))
b4=d2.k7(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aZ()
b3.c=A.lC(b6==null?b1:b6)
if(b5!=null)b3.fH(b5)
return new E.L(d3,C.j,B.aM([b3],x.a))}}}if(d3.length!==0){v=$.a47()
v=v.b.test(d4)}else v=!1
if(v){c9.bk=d4
return new E.L(d3,C.j,B.K(x.a))}b7=c9.bk
c9.bk=""
v=b7.length!==0
if(v){t=$.azl()
t=t.b.test(d4)}else t=!1
if(t){c9.bk=b7
return new E.L(d3,C.j,B.K(x.a))}t=$.a47()
if(t.b.test(b7)){t=$.qa()
t=t.b.test(d4)&&C.a.gG(d3).c.length!==0}else t=!1
if(t){i=d2.b2(C.j,C.a.gG(d3).c+" "+d4+" "+C.c.F(b7,B.c("and|then",!0,!1,!1),""),d5)
v=x.a
t=B.y(d3,v)
s=i.b
C.a.A(t,s)
return new E.L(t,s,B.K(v))}b8=c9.d7
t=B.c("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1,!1)
c9.d7=t.b.test(d4)&&d3.length!==0
b9=A.d2(d4)
if(b8){t=$.qa()
t=t.b.test(d4)}else t=!1
if(t)return d2.b2(d3,"no, "+d4,d5)
if(b8&&!C.a.u(b9.a,new A.aKR())&&d2.f3(d4)){c9.ft=!0
return d2.b2(d3,"no, "+d4,d5)}c0=$.dsd().p(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.b2(d3,t,d5)
v=v[2]
v.toString
c9.bk=v
return i}t=$.d9a()
if(t.b.test(b7)){t=B.c("^\\W*[$\xa3\u20ac]?\\d",!0,!1,!1)
t=t.b.test(d4)}else t=!1
if(t){i=d2.b2(d3,b7+" "+d4,d5)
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
b3.d=new B.Z(r,0,!1)}}return i}if(v)if(!C.a.u(d3,new A.aKS())){v=$.qa()
t=!0
if(!v.b.test(d4)){v=$.dsM()
if(!v.b.test(d4))v=C.a.u(b9.a,new A.aKT())&&C.a.aS(b9.a,new A.aKU())
else v=t}else v=t}else v=!1
else v=!1
if(v)return d2.b2(d3,b7+" "+d4,d5)
if(d3.length!==0){q=$.dso().p(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.b2(d3,"no, "+C.c.X(v),d5)}}c5=B.aE(d3)
v=c5!=null
t=!1
if(v)if(c5.e){s=c5.db
if(s!=null)if(s.a!==c5.a){s=$.qa()
if(s.b.test(d4)){t=E.pf(d2.b2(C.j,d4,d5).b)
t=t==null?d0:Math.abs(t.a)
t=t===Math.abs(c5.a)}}}if(t)return new E.L(d3,C.j,B.K(x.a))
t=!1
if(v)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){v=$.qa()
if(v.b.test(d4)){v=B.c("^\\W*(?:and|for)\\b",!1,!1,!1)
v=!v.b.test(d4)}else v=t}else v=t
else v=t
else v=t
else v=t
if(v){c6=E.pf(d2.b2(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.b2(d3,"no, "+d4,d5)}c7=$.dsS().p(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.MJ(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.b2(f.a,v,d5)
v=B.bu(f.c,x.a)
v.A(0,e.c)
return new E.L(e.a,f.b,v)}c8=A.e9d(d2,d4,d5)
i=d2.b2(d3,d4,d5)
if(c8!=null){c9.bk=". "+c8
return i}if(b8){v=i.c
v=v.gcv(v)&&!C.a.u(b9.a,new A.aKV())}else v=!1
if(v)c9.ft=!0
v=!1
if(d3.length!==0)if(i.b.length===0){t=i.c
if(t.gan(t)){v=B.c("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1,!1)
v=v.b.test(d4)}}if(v)c9.bk="add a tip of"
else{if(i.b.length===0){v=i.c
v=v.gan(v)&&d2.f3(d4)}else v=!1
if(v)c9.bk=d3.length===0?d4:". "+d4}return i}}
A.tA.prototype={
a2(){return"K."+this.b}}
A.bB.prototype={
glW(){var w,v=this,u=v.a
A:{if(D.an===u||D.c2===u||D.fC===u){w=v.c
break A}if(D.a4===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.e1===u){w="^"
break A}if(D.j9===u){w="%"
break A}if(D.yV===u){w="@"
break A}if(D.e2===u){w="*"
break A}w=null}return w}}
A.qr.prototype={
gc3(){var w=this.a
return new B.am(w,new A.aI0(),B.r(w).i("am<1,j>")).ac(0," ")},
bY(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.d([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glW()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a2(d.tn(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.a.dz(s,new A.aHZ(k))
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
t=j<s.length?s[j]+J.xw(h,0,new A.aI_(),u):l}}}
A.p9.prototype={}
var z=a.updateTypes(["t(bB)","A<bB>(cK,A<bB>)","A<bB>?(cK,A<bB>)","t(qt)","j(bB)","t(EI)","j(e1)","A<bB>(m,A<bB>)","t(A<bB>)","A<bB>?(m,m,A<bB>[m?])","A<bB>(ea,m,A<bB>{start:Z?})","A<bB>?(j,A<bB>[m])","m(bB,bB)","A<bB>?(bB,Z)","p9?()","bB?(cK,A<bB>,j?{own!t})","u(A<bB>,A<bB>)","u(A<bB>)","u(A<bB>,m,m)","fc(bB)","A<bB>?(t(aQ))","bB(bB,m)","m(bB)","j?(j)","eu(eu,qt)","u(bB)","m(m,bB)","bB(m)","bR<j,p9>()","p9()","j(j)","t(j)"])
A.cI7.prototype={
$1(d){var w=this.a
return C.e.a7(B.el(B.C(w),B.I(w),B.a9(w),0,0,0,0,0).dq(B.el(B.C(d),B.I(d),B.a9(d),0,0,0,0,0)).a,864e8)},
$S:91}
A.cIy.prototype={
$2(d,e){return B.d([new A.bB(D.e1,new B.am(e,new A.cIz(),B.r(e).i("am<1,j>")).ac(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cIz.prototype={
$1(d){return d.b},
$S:z+4}
A.cI8.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cI9.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cIa.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cIl.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.b2(t,null)
w=t==null?D.XP.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.ae(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.ry(B.C(u),B.I(u)-w,B.a9(u))),e)}u=u
u.toString
u=C.c.ae(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cIo.prototype={
$2(d,e){var w,v,u=d.b,t=D.kT.h(0,u[2])
t.toString
w=C.e.S(B.dE(this.a)-t,7)
u=u[1]
u.toString
v=B.ar(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cIp.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.At(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.ry(B.C(v),B.I(v)-1,w)),e)}return v},
$S:z+2}
A.cIq.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kT.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dE(this.b)-w+7,e)},
$S:z+1}
A.cIr.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cIs.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cIt.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cIu.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kT.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dE(this.b)-w-7,e)},
$S:z+1}
A.cIb.prototype={
$2(d,e){var w,v=D.kT.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dE(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cIc.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cId.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cIe.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cIx.prototype={
$1(d){var w=this.a,v=C.a.bn(w.a,C.a.gD(d))
return v<1||!D.f1G.j(0,w.a[v-1].c)},
$S:z+8}
A.cIf.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.ry(B.C(w),B.I(w)-1,B.a9(w))),e)}else w=null
return w},
$S:z+2}
A.cIg.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.hp.h(0,q[2])
p.toString
w=r.a
v=p>B.I(w)?1:0
u=B.C(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.aj(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.aj(u,p+1,0,0,0,0,0)
break A}q=B.aj(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cIh.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.b2(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.ae(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cIi.prototype={
$2(d,e){var w,v=D.kT.h(0,d.b[1])
v.toString
w=C.e.S(B.dE(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cIv.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cIw(w)
u=g==null
t=A.ry(u?B.C(r.b):g,e,d)
if(u){u=r.b
s=A.ry(B.C(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.ry(B.C(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cIw.prototype={
$1(d){return J.a4F(this.a.$1(d))},
$S:91}
A.cIj.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.At(u)
if(w==null)v=null
else{u=D.hp.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b2(v==null?"":v,null))}return v},
$S:z+2}
A.cIk.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.At(u)
if(w==null)v=null
else{u=D.hp.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b2(v==null?"":v,null))}return v},
$S:z+2}
A.cIm.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.ar(v,null)
w=D.hp.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cIn.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.At(u)
if(w==null)return null
u=this.a
v=A.ry(B.C(u),B.I(u),w)
if(v.dI(u))v=A.ry(B.C(u),B.I(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cCD.prototype={
$4$start(d,e,f,g){var w=new B.am(f,new A.cCI(),B.r(f).i("am<1,j>")).ac(0," "),v=g==null,u=v?this.a:g
return B.d([new A.bB(D.j9,w,"",0,null,!1,!1,0,new B.fc(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cCI.prototype={
$1(d){return d.b},
$S:z+4}
A.cCN.prototype={
$1(d){var w=this.a,v=D.kT.h(0,C.c.F(d,B.c("s$",!0,!1,!1),""))
v.toString
return w.fn(B.ck(C.e.S(v-B.dE(w),7),0,0,0,0,0).a)},
$S:154}
A.cCT.prototype={
$2(d,e){var w=this.a,v=A.ry(B.C(w),d,e)
return v.dB(w)?A.ry(B.C(w)+1,d,e):v},
$S:499}
A.cAZ.prototype={
$2(d,e){return B.d([new A.bB(D.j9,new B.am(e,new A.cAM(),B.r(e).i("am<1,j>")).ac(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cAM.prototype={
$1(d){return d.b},
$S:z+4}
A.cCu.prototype={
$3(d,e,f){var w=A.At(d)
return w==null?null:this.a.$4$start(C.aB,f,e,A.d7N(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cB_.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cB0.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cBb.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cBm.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cBx.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ar(w,null))},
$S:z+2}
A.cBI.prototype={
$2(d,e){var w=d.b,v=D.hp.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.At(w)
if(w==null)w=1}return this.a.$4$start(C.bv,1,e,this.b.$2(v,w))},
$S:z+1}
A.cBT.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hp.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.At(v)
if(v==null)v=1
return this.a.$4$start(C.bv,1,e,this.b.$2(u,v))},
$S:z+1}
A.cC3.prototype={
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
A.cCe.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aQ,1,e,this.b.$1(w))},
$S:z+1}
A.cCM.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.eb
break
case"w":w=C.aQ
break
case"m":w=C.aB
break
default:w=C.bv
break}return w},
$S:1335}
A.cCo.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.b2(w,null)
if(w==null){v=D.XP.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cB1.prototype={
$2(d,e){this.a.bY(B.c("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1,!1),new A.cAL(this.c,e))},
$S:156}
A.cAL.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cB2.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.At(t)
v=C.a.gD(e).x
if(w==null||v==null||v.e)return u
return B.d([new A.bB(D.j9,C.a.gD(e).b,"",0,u,!1,!1,0,new B.fc(v.a,v.b,A.d7N(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cB3.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.d([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.d([C.a.gD(e)],t)
C.a.cc(s,new A.cAK())
return B.d([C.a.gD(s)],t)},
$S:z+1}
A.cAK.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cCp.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.d([new A.bB(D.j9,d.b,"",0,null,!1,!1,0,new B.fc(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.cB4.prototype={
$2(d,e){var w,v=d.b,u=D.hp.h(0,v[1])
u.toString
v=v[2]
w=B.b2(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.I(v)?B.C(v)+1:B.C(v)}return this.b.$2(C.a.gD(e),B.aj(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cB5.prototype={
$2(d,e){var w=C.a.gD(e),v=d.b[1]
v.toString
return this.a.$2(w,B.aj(B.ar(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cB6.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ar(t,null)
t=C.a.gD(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.a.gD(e)
switch(u[2]){case"weeks":u=v.fn(B.ck(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.aj(B.C(v)+w,B.I(v),B.a9(v)-1,0,0,0,0)
break
default:u=B.aj(B.C(v),B.I(v)+w,B.a9(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cIB.prototype={
$1(d){return d.a!==D.an},
$S:z+0}
A.cIC.prototype={
$1(d){return d.c},
$S:z+4}
A.cID.prototype={
$1(d){return d.b},
$S:z+4}
A.cvQ.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dYu(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.do_(q,u))return r.b}return null},
$S:z+14}
A.aJ5.prototype={
$1(d){return!d.r},
$S:6}
A.aJh.prototype={
$1(d){return A.y4(d)===this.a},
$S:3}
A.aJi.prototype={
$1(d){return A.y4(d)===this.a},
$S:3}
A.aJj.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.y4(d)+" ")},
$S:3}
A.aJ8.prototype={
$1(d){return this.a.gEA().h(0,d.a)===A.y4(this.b.c)},
$S:6}
A.aJ9.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aJa.prototype={
$1(d){var w=A.d2Q(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aJb.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aJc.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aJd.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJf.prototype={
$1(d){return J.q(B.a2(d.e.a),"eat")},
$S:z+3}
A.aJg.prototype={
$1(d){return J.q(B.a2(d.e.a),"food")},
$S:z+3}
A.aJe.prototype={
$1(d){return d.a===D.an&&$.e4U().j(0,d.c)},
$S:z+0}
A.aJ6.prototype={
$1(d){return J.q(B.a2(d.e.a),"gifts")},
$S:z+3}
A.aJ7.prototype={
$1(d){var w=d.c
return!D.f1r.j(0,w)&&!D.f0a.j(0,w)},
$S:z+3}
A.cIF.prototype={
$1(d){var w,v=B.d([],x.t)
for(w=1;w<=d.ga6f();++w)v.push(w)
return new B.i6(d.a6g(v),x.X).h4(0)},
$S:0}
A.cIG.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cIH.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cII.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cIJ.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aJl.prototype={
$2(d,e){return e.length-d.length},
$S:61}
A.aJs.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.azi().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.FK(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.dfA(d.h(0,3))
u=d.h(0,5)==null?0:A.dfA(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qP.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bN(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aJt.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aJz.prototype={
$3(d,e,f){var w,v,u=$.azj().h(0,f.toLowerCase())
u.toString
w=A.dfy(e)
this.a.push(new B.b(w,u))
v=$.ds1()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.dfz(w,u)
return u},
$S:1337}
A.aJu.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aJv.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aJw.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.d2S(t)
s.toString
if(!E.FK(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.ae(t,"pound")){w=$.ds2()
v=C.c.a9(this.a.a,d.gbp())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.dfy(w)
v=d.h(0,3)
v=B.b2(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.b(u,s))
if($.azi().af(t)||d.h(0,3)!=null)s=A.dfz(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aJx.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.b(B.ar(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aJy.prototype={
$1(d){var w=E.xm(d.b),v=$.o5
if(v.length===0)v=$.hq
return w.a===v},
$S:107}
A.aJp.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aJq.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:107}
A.aJr.prototype={
$1(d){return d.b},
$S:1338}
A.aJm.prototype={
$1(d){return d.a===this.a},
$S:107}
A.aJn.prototype={
$1(d){return d.ch==null},
$S:2}
A.aJo.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.cb6.prototype={
$1(d){var w=this.a
return A.Af(w.a,w.b,d,w.d).j2()},
$S:1339}
A.cb4.prototype={
$1(d){return this.a.fp(C.a.iY(A.d2(d).a,new A.cb5()),D.cu)},
$S:75}
A.cb5.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cb7.prototype={
$1(d){return C.h.av(d/100,2)},
$S:39}
A.cb0.prototype={
$1(d){var w,v=A.d2(d)
A.a3N(v,this.a.d,!1)
w=v.a
w=B.a2(new B.k(w,new A.cb1(),B.r(w).i("k<1>")))
return w==null?null:w.w},
$S:278}
A.cb1.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.cb_.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.grt()
u=d.d
t=C.e.a7(v.dq(B.aj(B.C(u),B.I(u),B.a9(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aZ()
v.db=null
v.pa(s,w.d)
f.push(v)},
$S:1340}
A.caY.prototype={
$1(d){return d.e},
$S:2}
A.cb2.prototype={
$1(d){return A.dh(A.d2(d).a).length!==0},
$S:3}
A.cb3.prototype={
$1(d){var w,v,u,t=B.d([],x.s)
for(w=this.a,w=A.Af(w.a,B.d([],x.R),d,w.d).j2().b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.push(w[u].c)
return t},
$S:262}
A.caZ.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:107}
A.cbT.prototype={
$1(d){return this.a.fp(C.a.iY(A.d2(d).a,new A.cbU()),D.cu)},
$S:75}
A.cbU.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cbI.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.cbJ.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cbN.prototype={
$1(d){return new B.k(d,new A.cbP(),B.r(d).i("k<1>")).ca(0,0,new A.cbQ(),x.S)},
$S:118}
A.cbP.prototype={
$1(d){return d.e},
$S:2}
A.cbQ.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c9N.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c9O.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.cbW.prototype={
$1(d){return d.e},
$S:2}
A.cbX.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cbY.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.cbZ.prototype={
$1(d){return d.e},
$S:2}
A.cc_.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c8E.prototype={
$1(d){return d.e},
$S:2}
A.c8F.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9X.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c9Y.prototype={
$2(d,e){return B.d([C.a.mg(e,new A.c9V())],x.U)},
$S:z+1}
A.c9V.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9Z.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.ca0.prototype={
$2(d,e){var w=B.c("\\b(?:between|by|into|among)$",!0,!1,!1),v=C.c.X(C.c.R(this.a.gc3(),0,d.b.index))
return w.b.test(v)?null:B.d([],x.U)},
$S:z+2}
A.ca1.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.ca2.prototype={
$2(d,e){var w
if(!C.a.gG(e).f){w=d.b[1]
w.toString
w=B.ar(w,null)>12}else w=!0
return w?null:B.d([],x.U)},
$S:z+2}
A.ca3.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.k(r,new A.c9Q(),B.r(r).i("k<1>")).gC(0)<=1||C.a.gG(e).f||C.a.gG(e).a!==D.a4)return t
r=s.a
if(!B.b0(r,C.a.bn(r,C.a.gG(e))+1,t,B.r(r).c).u(0,new A.c9R())){r=C.a.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.a.gD(e).c==="bus"||C.a.gD(e).c==="flight"){r=s.a
r=B.b0(r,C.a.bn(r,C.a.gG(e))+1,t,B.r(r).c).a7A(0,new A.c9S())
w=B.y(r,r.$ti.i("w.E"))
if(C.a.u(w,new A.c9T())||A.dh(w).length!==0)return t
v=C.a.bn(s.a,C.a.gD(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a4||s===D.c2||u.c==="and"}else s=!1
if(s)return t}s=new B.am(e,new A.c9U(),B.r(e).i("am<1,j>")).ac(0," ")
if(A.N3(C.a.gD(e).c)!=null||C.a.gD(e).c==="iphone"||C.a.gD(e).c==="ps"||C.a.gD(e).c==="galaxy"||C.a.gD(e).c==="ipad")r=C.a.gD(e).c==="ps"?"playstation":C.a.gD(e).c
else r="number_name"
return B.d([A.p8(s,r)],x.U)},
$S:z+2}
A.c9Q.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9R.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9S.prototype={
$1(d){return d.a!==D.a4},
$S:z+0}
A.c9T.prototype={
$1(d){return d.a===D.c2||d.c==="and"},
$S:z+0}
A.c9U.prototype={
$1(d){return d.b},
$S:z+4}
A.cau.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.jf().j(0,t)||!this.b.j(0,t))return null
if(!(C.a.u(this.a.b,new A.cas(t))||A.N3(t)!=null))return null
t=this.c
w=C.c.X(C.c.a9(t.gc3(),d.gbp()))
v=C.c.X(C.c.R(t.gc3(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.d([],x.U)
if(!u)t.push(D.aqo)
return t},
$S:z+2}
A.cas.prototype={
$1(d){return d.e&&A.ML(d).j(0,this.a)},
$S:2}
A.caT.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.ar(p,q)
v=C.a.mg(e,new A.caR())
if(w<2||w>30)return q
p=B.r(e).i("k<1>")
p=B.y(new B.k(e,new A.caS(),p),p.i("w.E"))
p=B.d([new A.bB(D.a4,v.b,"",this.a.fp(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.an){r=B.c("^(?:at|for|each|apiece)$",!0,!1,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.caR.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.caS.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.caU.prototype={
$2(d,e){return B.d([C.a.gD(e)],x.U)},
$S:z+1}
A.caV.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.ar(t,u)
v=C.a.mg(e,new A.caQ())
return B.d([new A.bB(D.a4,v.b,"",this.a.fp(v,D.cu)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.caQ.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.caW.prototype={
$1(d){var w,v
if(d.a===D.an){w=d.c
v=$.jf().j(0,w)
w=!v&&C.c.bJ(w,"s")}else w=!1
return w},
$S:z+0}
A.caX.prototype={
$1(d){return J.q(B.a2(d.e.a),"eat")},
$S:z+3}
A.caf.prototype={
$1(d){return d.e},
$S:2}
A.cag.prototype={
$2(d,e){var w=null,v=d.b,u=B.b0(e,e.length-v[1].split(" ").length,w,B.r(e).c),t=new B.am(u,new A.ca8(),u.$ti.i("am<aN.E,j>")).ac(0," ")
if($.jf().j(0,v[1])||C.a.u(e,new A.ca9()))v=w
else{v=v[1]
v.toString
v=B.d([new A.bB(D.e2,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.ca8.prototype={
$1(d){return d.b},
$S:z+4}
A.ca9.prototype={
$1(d){return d.a!==D.an},
$S:z+0}
A.cah.prototype={
$2(d,e){return B.d([D.aql],x.U)},
$S:z+1}
A.cao.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.X(f==null?"":f),B.c("^(?:a|an|the|my|our|new) ",!0,!1,!1),""),s=B.c("^(?:a|an|the|my|this|that|one)$",!0,!1,!1)
if(s.b.test(t))return u
w=new B.am(e,new A.caq(),B.r(e).i("am<1,j>")).ac(0," ")
s=t.length
if(s!==0){v=C.c.nO(w.toLowerCase(),t)
if(v>=0)t=C.c.R(w,v,v+s)}return new A.bB(D.e2,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.caq.prototype={
$1(d){return d.b},
$S:z+4}
A.cab.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.p0(C.c.R(e,0,t.index)),r=C.c.a9(e,d.gbp()),q=B.c("\\d",!0,!1,!1),p=q.b.test(s)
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
$S:501}
A.cad.prototype={
$2(d,e){var w=this.a
return w.bY(d,new A.cae(w,e,this.b,this.c))},
$S:1342}
A.cae.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc3(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.d(C.c.X(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbp()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.p0(q)
p.toString
if(C.c.bJ(q,C.c.X(p)))if(A.N3(n[1])!=null){q=B.c("\\d",!0,!1,!1)
u=C.c.R(r,0,u)
if(q.b.test(u)){q=B.c("^ ?\\$?\\d",!0,!1,!1)
w=C.c.a9(r,d.gbp())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.d([new A.bB(D.e2,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.a.gG(e)],x.U)
q=B.d([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.cai.prototype={
$2(d,e){var w=B.d([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.caj.prototype={
$2(d,e){return B.d([new A.bB(D.e2,C.a.gD(e).b,C.a.gD(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.cak.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c9F.prototype={
$2(d,e){return C.a.b6(e,0,e.length-1)},
$S:z+1}
A.c9G.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.c("^(?:it|was|that)$",!0,!1,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.r(e).c
v=B.b0(e,0,B.cD(t,"count",x.S),w)
v=B.d([new A.bB(D.fC,new B.am(v,new A.c9E(),v.$ti.i("am<aN.E,j>")).ac(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.a.A(v,B.b0(e,t,u,w))
return v},
$S:z+2}
A.c9E.prototype={
$1(d){return d.b},
$S:z+4}
A.c9H.prototype={
$2(d,e){return B.d([new A.bB(D.fC,new B.am(e,new A.c9D(),B.r(e).i("am<1,j>")).ac(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c9D.prototype={
$1(d){return d.b},
$S:z+4}
A.c9I.prototype={
$2(d,e){return B.d([new A.bB(D.fC,"",C.a.u(e,new A.c9C())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c9C.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c8W.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.c("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c8X.prototype={
$1(d){var w=d.a
return w===D.an||w===D.fC},
$S:z+0}
A.c8Y.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.c("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c98.prototype={
$1(d){return d.glW()},
$S:z+4}
A.c99.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e2)if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c9a.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9b.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c9d.prototype={
$1(d){var w=d.a
if(w!==D.e1)w=w===D.yV&&!C.a.u(this.a,new A.c8V())
else w=!0
return w},
$S:z+0}
A.c8V.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c9c.prototype={
$1(d){return d.a===D.c2},
$S:z+0}
A.c9e.prototype={
$1(d){return!d.e},
$S:2}
A.caF.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.caG.prototype={
$1(d){var w=$.d18()
return!w.b.test(d.c)},
$S:z+0}
A.caH.prototype={
$1(d){return d.z!=null||d.a===D.e2},
$S:z+0}
A.caI.prototype={
$1(d){var w
if(d.a!==D.c2){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c8I.prototype={
$1(d){return!C.a.j(this.a,d)},
$S:z+0}
A.c8J.prototype={
$1(d){return d.a===D.e2},
$S:z+0}
A.c8K.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e1)if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c8M.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.c8N.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c9P.prototype={
$1(d){return d==="and"||d==="&"?d:A.lC(d)},
$S:21}
A.cbk.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.cbl.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.cbm.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cb9.prototype={
$1(d){return C.a.u(this.a,new A.cba(d))},
$S:17}
A.cba.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.cbb.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.cbi(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.a.u(d,new A.cbc())||C.a.u(e,new A.cbd())?2.5:4)
else w=0
v=A.dh(d)
u=A.dh(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a4y()
s=C.a.gD(e)
r=t.b.test(s.c)}else r=!1
t=C.a.u(v,new A.cbe())
s=C.a.u(u,new A.cbf())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a4y()
s=C.a.gD(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.a.i0(t[q],new A.cbg()).gC(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.c2){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.a.b6(p,0,o))>0&&k.$1(C.a.dK(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aE(new B.k(d,new A.cbh(),B.r(d).i("k<1>")))
if(l!=null){t=$.d1f()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.cbi.prototype={
$1(d){var w=A.vj(d).length
return w+(J.nY(d,new A.cbj())?1:0)},
$S:z+17}
A.cbj.prototype={
$1(d){return d.z!=null||d.a===D.e2},
$S:z+0}
A.cbc.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.cbd.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.cbe.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cbf.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cbg.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cbh.prototype={
$1(d){return d.a!==D.c2},
$S:z+0}
A.cb8.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.c2){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.e2)w=(q==null?null:q.a)!==D.c2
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
if(f===0)if(d.length!==0){v=$.a4y()
u=C.a.gD(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a4y()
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
if(p)if(r){w=$.a4y()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.e1&&q.a!==D.c2)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.d1f()
w=C.a.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.d1f()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c8U.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:197}
A.c9n.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.c9o.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.c9p.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c9u.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c9v.prototype={
$1(d){return d.e},
$S:502}
A.c9w.prototype={
$1(d){return d.a===D.e2},
$S:z+0}
A.c9x.prototype={
$1(d){var w,v
if(!d.r){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.X(v)
w=v}else w=!1
return w},
$S:6}
A.c9y.prototype={
$1(d){return d.y},
$S:z+0}
A.cbq.prototype={
$1(d){return d.a!==D.c2},
$S:z+0}
A.cbr.prototype={
$1(d){return d.b},
$S:z+4}
A.caD.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.cbD.prototype={
$1(d){return C.c.bb("@",C.c.R(this.a,0,d)).gC(0)},
$S:26}
A.cbE.prototype={
$1(d){var w=B.c("(?:^| )(?:"+d+") @",!0,!1,!1).p(this.a)
return w==null?null:this.b[this.c.$1(w.gbp()-1)].a},
$S:78}
A.cbG.prototype={
$1(d){var w,v=B.c("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1,!1).p(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lC(w)}return w},
$S:78}
A.cbs.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.cbt.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.cbu.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.cbv.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.cbw.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bIO.prototype={
$1(d){return d.e},
$S:2}
A.bIb.prototype={
$2(d,e){return C.e.bh(Math.abs(d.a),Math.abs(e.a))},
$S:171}
A.bIc.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a7(w,100)===v},
$S:2}
A.bId.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bIe.prototype={
$2(d,e){return C.e.bh(e.length,d.length)},
$S:61}
A.bIf.prototype={
$1(d){return d.a===this.a.b&&!d.r},
$S:6}
A.bIg.prototype={
$2(d,e){return C.e.bh(d.a,e.a)},
$S:1344}
A.bIs.prototype={
$1(d){return d.Q},
$S:z+0}
A.bIt.prototype={
$1(d){return d.dy},
$S:2}
A.bIu.prototype={
$1(d){return d.db!=null},
$S:2}
A.bIF.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bIG.prototype={
$1(d){return d.b},
$S:z+4}
A.bIH.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bII.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bIJ.prototype={
$1(d){return d!==this.a},
$S:2}
A.bIK.prototype={
$1(d){return!C.a.j(this.a,d)},
$S:2}
A.bIL.prototype={
$1(d){return!C.a.j(this.a.a,d)},
$S:2}
A.bIM.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bIv.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bIa.prototype={
$1(d){var w=$.d18()
return!w.b.test(d.c)},
$S:z+0}
A.bHP.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bHQ.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.bHR.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bI0.prototype={
$1(d){return d.a===D.j9},
$S:z+0}
A.bI1.prototype={
$1(d){return d.a===D.j9},
$S:z+0}
A.bI2.prototype={
$1(d){return d.a===D.e2},
$S:z+0}
A.bI3.prototype={
$1(d){return d.at},
$S:2}
A.bI4.prototype={
$1(d){return d.c},
$S:z+4}
A.bI5.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bI6.prototype={
$1(d){return A.lC(d.c)},
$S:z+4}
A.bIo.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bIp.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLd.prototype={
$2(d,e){var w,v=B.d([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.p8(w,w))}return v},
$S:z+1}
A.bLe.prototype={
$1(d){return!d.e&&A.ML(d).j(0,this.a.b[1])},
$S:2}
A.bLf.prototype={
$1(d){return d.e},
$S:2}
A.bLq.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLy.prototype={
$1(d){return d.dy},
$S:2}
A.bLG.prototype={
$1(d){var w=this.a.tb(d)
return w==null?null:B.aE(w.a)},
$S:159}
A.bLI.prototype={
$1(d){var w=B.c("^(?:that|it|this|them|those)?$",!0,!1,!1),v=C.c.X(d)
return w.b.test(v)},
$S:3}
A.bLF.prototype={
$2(d,e){this.a.pn(d)
J.rM(d,e)
this.b.r.A(0,d)
return!0},
$S:1345}
A.bLz.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bLA.prototype={
$1(d){return d.bv(this.a)},
$S:9}
A.bLH.prototype={
$1(d){return this.a.fp(this.b,this.c.mE(d))},
$S:1346}
A.bLB.prototype={
$1(d){return d.bv(this.a.$1(d))},
$S:9}
A.bLC.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bv(w.b)},
$S:9}
A.bLD.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a)},
$S:9}
A.bLE.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a)},
$S:9}
A.bLg.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bLh.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a)},
$S:9}
A.bLi.prototype={
$1(d){return d.bv(Math.abs(d.a)+this.a)},
$S:9}
A.bLj.prototype={
$1(d){return d.bv(this.a.$1(d))},
$S:9}
A.bLk.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bv(Math.abs(w)*v)},
$S:9}
A.bLl.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a.fp(this.b,D.cu))},
$S:9}
A.bLm.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a6(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bv(w+(u?v:-v))},
$S:9}
A.bLn.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bLo.prototype={
$1(d){return d.bv(Math.abs(d.a)*this.a)},
$S:9}
A.bLp.prototype={
$1(d){return d.bv(this.a.$1(d))},
$S:9}
A.bLr.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bv(w)},
$S:9}
A.bLs.prototype={
$1(d){return d.bv(Math.abs(d.a)-this.a)},
$S:9}
A.bLt.prototype={
$1(d){return Math.abs(d.a)===this.a.fp(this.b[0],this.c.mE(d))},
$S:2}
A.bLu.prototype={
$1(d){return d.bv(this.a.fp(this.b[1],this.c.mE(d)))},
$S:9}
A.bLv.prototype={
$1(d){return C.e.a7(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bLw.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bv(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bLx.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bv(this.a.fp(w,this.c.mE(d)))},
$S:9}
A.bM9.prototype={
$1(d){var w,v=C.a.im(this.a,d)
if(v<0||v>3)return null
w=D.PR[v]
return B.d([D.vq,A.p8(w,w),D.GW],x.U)},
$S:z+20}
A.bM1.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.d2(u)
u=this.a
A.a3N(w,u.d,!1)
t=w.a
t=B.a2(new B.k(t,new A.bM_(),B.r(t).i("k<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bM0(u,v))},
$S:z+2}
A.bM_.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.bM0.prototype={
$1(d){var w=this.a.grt(),v=d.d
return C.e.a7(w.dq(B.aj(B.C(v),B.I(v),B.a9(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bM2.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.rk(v)
return w==null?null:this.b.$1(new A.bLZ(w))},
$S:z+2}
A.bLZ.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bM3.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bM4.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bM5.prototype={
$2(d,e){return this.a.length===2?D.dme:D.cOe},
$S:z+1}
A.bM6.prototype={
$2(d,e){return B.d([e[0],e[1],D.GV],x.U)},
$S:z+1}
A.bM7.prototype={
$2(d,e){var w=this.a,v=C.a.im(w,new A.bLY(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.PR[u]
return B.d([D.vq,A.p8(w,w),D.GW],x.U)},
$S:z+2}
A.bLY.prototype={
$1(d){return A.ML(d).j(0,this.a.b[2])},
$S:2}
A.bM8.prototype={
$2(d,e){var w=C.a.im(e,new A.bLX()),v=B.d([C.a.gD(e)],x.U)
C.a.A(v,C.a.dK(e,w))
v.push(D.GX)
C.a.A(v,C.a.b6(e,2,w))
return v},
$S:z+1}
A.bLX.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bLc.prototype={
$1(d){var w,v=d==null?null:this.a.tb(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.a.gZ(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.a.gZ(v.a):null},
$S:1347}
A.bKW.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKX.prototype={
$1(d){return d.bv(C.h.er(Math.abs(d.a)/100)*100)},
$S:9}
A.bKY.prototype={
$1(d){return d.e=!1},
$S:9}
A.bL4.prototype={
$1(d){return d.bv(d===this.a?this.b:this.c)},
$S:9}
A.bL5.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fp(this.b[0],this.c.mE(d))
else w=!1
return w},
$S:2}
A.bL6.prototype={
$1(d){return d.bv(this.a.fp(this.b[1],this.c.mE(d)))},
$S:9}
A.bL7.prototype={
$1(d){return d.bv(this.a.fp(this.b,this.c.mE(d)))},
$S:9}
A.bL8.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bL9.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.bLa.prototype={
$1(d){return d.bv(this.a)},
$S:9}
A.bLb.prototype={
$1(d){return d.bv(Math.abs(d.a)*this.a)},
$S:9}
A.bKZ.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bL_.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bv(Math.abs(w)+v)},
$S:9}
A.bL0.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)/this.a))},
$S:9}
A.bL1.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)/this.a))},
$S:9}
A.bL2.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bv(w)},
$S:9}
A.bL3.prototype={
$1(d){var w,v=this,u=B.c("\\btip\\b",!0,!1,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bv(Math.abs(u)+w)},
$S:9}
A.bLJ.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bLK.prototype={
$1(d){d.fH(this.a.a)
d.y=null
return d},
$S:9}
A.bLL.prototype={
$1(d){var w=B.c("^(?:at|for|on|with)$",!0,!1,!1)
return w.b.test(d.c)},
$S:z+0}
A.bLP.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.bLQ.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLR.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bLS.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLT.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLU.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLV.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bLW.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bLM.prototype={
$2(d,e){return d+e.a},
$S:36}
A.bLN.prototype={
$1(d){var w
if(d!==C.a.gD(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lC(w)}},
$S:9}
A.bLO.prototype={
$1(d){return d.bv(d===this.a?this.b:this.c)},
$S:9}
A.bMr.prototype={
$2(d,e){return new A.bB(D.a4,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bMs.prototype={
$1(d){var w=this.b.a,v=B.r(w).i("k<1>")
w=B.y(new B.k(w,new A.bMt(),v),v.i("w.E"))
return this.a.fp(d,w)},
$S:z+22}
A.bMt.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bMf.prototype={
$2(d,e){return B.d([C.a.gD(e)],x.U)},
$S:z+1}
A.bMg.prototype={
$2(d,e){return B.d([C.a.gD(e)],x.U)},
$S:z+1}
A.bMh.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1&&!C.a.gG(e).f?B.d([this.a.$2(C.a.gD(e),this.b.$1(C.a.gD(e))*w)],x.U):null},
$S:z+2}
A.bMj.prototype={
$2(d,e){var w,v=this.a.$1(C.a.gD(e)),u=d.b,t=u[3]
t.toString
w=B.ar(t,null)
t=C.a.gD(e)
return B.d([this.b.$2(t,C.h.a6(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bMk.prototype={
$2(d,e){var w=B.r(e).i("k<1>"),v=B.y(new B.k(e,new A.bMe(),w),w.i("w.E")),u=this.a.$1(C.a.gD(v))-this.b.fp(C.a.gG(v),D.cu)
return u>0?B.d([this.c.$2(C.a.gD(v),u)],x.U):null},
$S:z+2}
A.bMe.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bMl.prototype={
$2(d,e){var w,v=B.r(e).i("k<1>"),u=B.y(new B.k(e,new A.bMd(),v),v.i("w.E"))
v=d.b[2]
v.toString
w=B.ar(v,null)
return w>1?B.d([this.a.$2(C.a.gD(u),this.b.$1(C.a.gD(u))*w)],x.U):null},
$S:z+2}
A.bMd.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bMm.prototype={
$2(d,e){var w=C.a.mg(e,new A.bMc()),v=C.a.gD(e),u=this.b.fp(C.a.gD(e),D.cu),t=d.b[3]
t.toString
t=B.d([this.a.$2(v,u*B.ar(t,null))],x.U)
if(w===C.a.gD(e))t.push(w)
return t},
$S:z+1}
A.bMc.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bMn.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.ar(p,null)
p=!0
if(w>=2)if(!C.a.gD(e).f){p=B.c("s ",!0,!1,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.a.mg(e,new A.bMb())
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
A.bMb.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bMo.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bMp.prototype={
$2(d,e){var w=B.c("\\bback\\b|\\bowes? me\\b",!0,!1,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.a.mg(e,new A.bMa())
return B.d([],x.U)},
$S:z+2}
A.bMa.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bMq.prototype={
$2(d,e){var w=this,v=w.a.$1(C.a.gD(e))-w.b.fp(w.c,D.cu)
return v>0?B.d([w.d.$2(C.a.gD(e),v)],x.U):null},
$S:z+2}
A.bMi.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.aKj.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKk.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.aKq.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aKd.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.d([],x.o),j=new A.aKe(B.K(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.c.X(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bJ(s," account"))j.$2(C.c.R(s,0,s.length-8),t)
r=C.a.gD(s.split(" "))
if(B.ev(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.ev(s," ",0)&&s.length>6)j.$2(C.c.R(s,0,3)+" "+C.c.a9(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cER[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.c.c_(t.b.toLowerCase(),B.c("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1,!1))
if(n&&t.c===p||C.a.u(l,new A.aKb(q))){for(o=J.an(v.c);o.q();)j.$2(o.gE(),t)
break}}}C.a.cc(k,new A.aKc())
return k},
$S:503}
A.aKe.prototype={
$2(d,e){if(d.length>1&&this.a.B(0,d))this.b.push(new B.b(d,e))},
$S:284}
A.aKb.prototype={
$1(d){return J.nY(this.a.a,new A.aKa(d))},
$S:3}
A.aKa.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.ae(w,d)},
$S:3}
A.aKc.prototype={
$2(d,e){return C.e.bh(e.a.length,d.a.length)},
$S:504}
A.aKl.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aKm.prototype={
$1(d){return d.d},
$S:12}
A.aKf.prototype={
$1(d){return d.a==="cash"},
$S:505}
A.aKr.prototype={
$1(d){return d.a==="savings"},
$S:505}
A.aKs.prototype={
$1(d){return!d.d},
$S:12}
A.aKo.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aKp.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.N3(u.b)!=null&&!D.f1x.j(0,u.b),s=this.b,r=C.c.p0(C.c.R(s.gc3(),0,d.b.index))
if(t){w=B.c("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.c("^ (?:fee|fees)",!0,!1,!1)
s=C.c.a9(s.gc3(),d.gbp())
s=w.b.test(s)}else s=!1
if(s)return v
return B.d([new A.bB(D.yV,new B.am(e,new A.aKn(),B.r(e).i("am<1,j>")).ac(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aKn.prototype={
$1(d){return d.b},
$S:z+4}
A.aKg.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.aKh.prototype={
$1(d){return d.c},
$S:z+4}
A.aKi.prototype={
$1(d){return!d.r&&A.y4(d.b)===A.y4(this.a.c)},
$S:6}
A.aK8.prototype={
$1(d){var w=$.ds5()
return!w.b.test(d.c)},
$S:z+0}
A.aK9.prototype={
$1(d){return d.b},
$S:z+4}
A.bYa.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bYb.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bYc.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYn.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bYy.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bYJ.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bYU.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYV.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.dh(A.d2(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bYW.prototype={
$1(d){var w,v=$.d5Z
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bY7(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bYX.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bYY.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bYd.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bYe.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bYf.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bYg.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYh.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYi.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bYj.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bYk.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bYl.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYm.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYo.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bYp.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bYq.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bYr.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bYs.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bYt.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bYu.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bYv.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bYw.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYx.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bYz.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bYA.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bYB.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bYC.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bYD.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYE.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bv(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bv(w)}return"refund rent deposit "+C.h.av(v-w,2)},
$S:0}
A.bYF.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYG.prototype={
$1(d){var w,v=$.azL(),u=d.h(0,0)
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
w=B.e(v)+" "+C.h.av(u-A.bv(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bYH.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bYI.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.c(" (?:company|provider)",!1,!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bYK.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bYL.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bYM.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bYN.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bYO.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bYP.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bYQ.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bYR.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bYS.prototype={
$1(d){var w=B.c("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bYT.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bY8.prototype={
$1(d){var w=this.a
return C.a.u(d.e.a,w.gbf(w))},
$S:z+3}
A.bY9.prototype={
$1(d){return C.a.j(d.e.a,"tools")},
$S:z+3}
A.bY4.prototype={
$1(d){var w=B.aM(["food","eat","groceries"],x.N)
return C.a.u(d.e.a,w.gbf(w))},
$S:z+3}
A.bYZ.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bZ_.prototype={
$1(d){var w=$.d1a()
return w.b.test(d)&&A.dh(A.d2(d).a).length!==0},
$S:3}
A.bY5.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bY6.prototype={
$1(d){d.toString
return A.bv(d)},
$S:1351}
A.c_m.prototype={
$1(d){return d.length!==0},
$S:3}
A.c2w.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.c2e.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.c3r.prototype={
$1(d){var w=B.c("[\\s,.]+",!1,!1,!1)
return C.c.X(B.D(d,w," "))},
$S:21}
A.c3q.prototype={
$1(d){return this.a.$1(C.c.F(A.ET(d),$.dc1(),""))},
$S:21}
A.c3p.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bv(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.av(w,2)
else{v=v[0]
v.toString}return v},
$S:1352}
A.c2x.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2y.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.c2z.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.c2A.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.c2B.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2C.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.c2D.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.c2O.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.c2Z.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c39.prototype={
$1(d){var w=$.dbQ(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.c3k.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c3l.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c3m.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c3n.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c3o.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.c2E.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c2F.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c2G.prototype={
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
A.c2H.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.c2I.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c2J.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bv(u)
w=v[2]
w.toString
if(u>A.iY(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c2K.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u<A.bv(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c2L.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u<A.bv(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c2M.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2N.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.c2P.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.c2Q.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dh(A.d2(v).a).length!==0){v=w[2]
v.toString
v=A.dh(A.d2(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.c2R.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.c2S.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2T.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2U.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.c2V.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2W.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.c2X.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.c2Y.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.c3_.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.c30.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bv(u)
w=v[1]
w.toString
if(u>A.bv(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c31.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.c32.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.c33.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c34.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.c35.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.c36.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c37.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.c38.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.c3a.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.c3b.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c3c.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c3d.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.av(A.bv(w)/2,2)},
$S:0}
A.c3e.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.c3f.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.c3g.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.c3h.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.c3i.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c3j.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.av(A.bv(w)/2,2)},
$S:0}
A.c2v.prototype={
$2(d,e){return d+" "+C.h.av(e,2)},
$S:1353}
A.c2u.prototype={
$1(d){var w=this.a
return w.gTV().j(0,d)?w.jg(d):null},
$S:78}
A.c2f.prototype={
$1(d){return C.c.X(d).length!==0},
$S:3}
A.c2t.prototype={
$2(d,e){var w
d.db=null
d.db=d.aZ()
d.bv(e)
w=this.a
w.bV=w.b_=w.bk=""
return new E.L(this.b,C.j,B.aM([d],x.a))},
$S:1354}
A.c2g.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.c2h.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.c2j.prototype={
$1(d){return!d.e},
$S:2}
A.c2k.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.c2l.prototype={
$1(d){return d.b===C.a.gD(this.a)+d.a},
$S:496}
A.c2m.prototype={
$1(d){return d.b.test(this.a)},
$S:86}
A.c2r.prototype={
$1(d){var w=this.a
return B.aE(new B.k(w,new A.c2s(C.c.X(d).toLowerCase()),B.r(w).i("k<1>")))},
$S:159}
A.c2s.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.a.j(B.d(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.c2n.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.c2o.prototype={
$1(d){return d.y!=null},
$S:2}
A.c2p.prototype={
$1(d){return d.y},
$S:481}
A.c2q.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.c2i.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c44.prototype={
$1(d){return d.b.test(this.a)},
$S:86}
A.c4d.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:29}
A.c4e.prototype={
$1(d){return d.a},
$S:1355}
A.c4f.prototype={
$2(d,e){return e},
$S:20}
A.c3u.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c3Q.prototype={
$1(d){var w=B.c("[^\\d.]",!1,!1,!1)
w=B.dl(B.D(d,w,""))
return w==null?0:w},
$S:66}
A.c3x.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.c3y.prototype={
$1(d){return d<this.a.length},
$S:17}
A.c3z.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c3I.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3v.prototype={
$1(d){var w,v,u,t,s,r=B.d([],x.R)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(t.e)s=!(t.x!=null&&t.w!=null)&&t.c.toLowerCase()===d
else s=!1
if(s)r.push(t)}return r},
$S:1356}
A.c3w.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aZ()
e.$1(u)}w=this.a
w.bV=w.b_=w.bk=""
return new E.L(this.b,C.j,B.bu(d,x.a))},
$S:1357}
A.c3J.prototype={
$1(d){return d.d=this.a},
$S:9}
A.c3K.prototype={
$1(d){return d.e},
$S:2}
A.c3L.prototype={
$1(d){return d.fH(this.a)},
$S:9}
A.c3M.prototype={
$1(d){return d.e=!1},
$S:9}
A.c3N.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)/2))},
$S:9}
A.c3O.prototype={
$1(d){return d.bv(this.a)},
$S:9}
A.c3R.prototype={
$1(d){var w=B.d((""+d).split(""),x.s)
C.a.h8(w)
return C.a.h4(w)},
$S:39}
A.c3P.prototype={
$1(d){var w=this.a
return d.bv((C.e.S(w,10)*10+C.e.a7(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.c3A.prototype={
$1(d){return d.bv(C.h.a6(Math.abs(d.a)/2))},
$S:9}
A.c3B.prototype={
$1(d){return d.fH(this.a)},
$S:9}
A.c3C.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lC(w)},
$S:9}
A.c3D.prototype={
$1(d){return d.e=!1},
$S:9}
A.c3E.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.c3F.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.EU(d,w)===Math.abs(d.a)}return w},
$S:2}
A.c3G.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3H.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c4i.prototype={
$1(d){return C.a.u(this.a,new A.c4j(d))},
$S:3}
A.c4j.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c4g.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c4h.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c49.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c4a.prototype={
$1(d){return d.e},
$S:2}
A.c4b.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c4c.prototype={
$1(d){return d.e},
$S:2}
A.c3S.prototype={
$0(){var w,v,u,t,s,r,q,p=B.d([],x.R)
for(w=B.bh(this.a,0,x.a),v=J.an(w.a),w=w.b,u=new B.bP(v,w),t=this.b;u.q();){s=u.c
s=s>=0?new B.b(w+s,v.gE()):B.a4(B.aY())
r=s.a
q=s.b
p.push(A.BJ(q,t.lI[r])?q:t.lI[r])}return p},
$S:243}
A.c3T.prototype={
$1(d){return A.Q2(d,this.a)},
$S:2}
A.c3U.prototype={
$1(d){return d.e},
$S:2}
A.c3V.prototype={
$1(d){return A.Q2(d,this.a)},
$S:2}
A.c45.prototype={
$1(d){return d.length>2},
$S:3}
A.c46.prototype={
$1(d){var w=this.a
return C.a.u(C.c.c_(d.c.toLowerCase(),B.c("[^a-z&]+",!1,!1,!1)),w.gbf(w))},
$S:2}
A.c47.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c48.prototype={
$1(d){return d.e},
$S:2}
A.c42.prototype={
$1(d){return C.c.X(C.c.F(d,B.c("^(?:the|my) ",!1,!1,!1),""))},
$S:21}
A.c43.prototype={
$1(d){return d.length!==0},
$S:3}
A.c41.prototype={
$1(d){return C.a.u(this.a,new A.c40(d))},
$S:3}
A.c40.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.c3X.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.aj(B.C(v),B.I(v),B.a9(v),0,0,0,0)}d.bv(C.h.a6(e/f))
v=B.aj(B.C(u),B.I(u)+f,B.a9(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.fc(C.aB,1,u,v,w===!0)},
$S:1358}
A.c3W.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c4_.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aZ()
v.bv(Math.abs(v.a)*d)
w=this.b
w.bV=w.b_=w.bk=""
return new E.L(this.c,C.j,B.aM([v],x.a))},
$S:488}
A.c3Y.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3Z.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cdW.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.cdX.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.X(u))
return" "},
$S:0}
A.ccZ.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd_.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd0.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.cdb.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdm.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cdx.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cdI.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bJ(v,"off")){v=B.c("\\d",!1,!1,!1)
w=C.c.R(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.cdR.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cdS.prototype={
$1(d){var w=this.a,v=w.y,u=D.kP.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.cdT.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.cdU.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd1.prototype={
$1(d){},
$S:10}
A.cd2.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd3.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd4.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd5.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))
v=v[2]
v.toString
w.f=A.bv(C.c.F(v,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd6.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd7.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd8.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cd9.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cda.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdc.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdd.prototype={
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
A.cde.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.cdf.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.cdg.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdh.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iY(C.c.X(t))
w=d.b[1]
w.toString
v.x=u+t*A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))
v.ax=!0},
$S:10}
A.cdi.prototype={
$1(d){},
$S:10}
A.cdj.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdk.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdl.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bv(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdn.prototype={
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
A.cdo.prototype={
$1(d){},
$S:10}
A.cdp.prototype={
$1(d){},
$S:10}
A.cdq.prototype={
$1(d){},
$S:10}
A.cdr.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cds.prototype={
$1(d){},
$S:10}
A.cdt.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdu.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdv.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdw.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdy.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bv(C.c.F(v,B.c("[.,]+$",!1,!1,!1),""))
w.at=!0},
$S:10}
A.cdz.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bv(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cdA.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kP.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.cdB.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iY(C.c.X(v))+1
w.Q=!0},
$S:10}
A.cdC.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.cdD.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.c_(u,B.c("[ ,]+",!1,!1,!1))
w=new B.k(u,new A.ccY(),B.r(u).i("k<1>")).gC(0)
if(w>1){u=B.c("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.ccY.prototype={
$1(d){return!D.eZb.j(0,d)},
$S:3}
A.cdE.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cdF.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iY(C.c.X(w))},
$S:10}
A.cdG.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cdH.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iY(C.c.X(w))}},
$S:10}
A.cdJ.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iY(C.c.X(w))}},
$S:10}
A.cdK.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iY(C.c.X(v))+1}return w.z=v},
$S:10}
A.cdL.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.c("\\band\\b(?! (?:i|me)\\b)|,",!1,!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.cdM.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iY(C.c.X(v))+1}return w.z=v},
$S:10}
A.cdN.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.cdO.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.cdP.prototype={
$1(d){},
$S:10}
A.cdQ.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cdV.prototype={
$1(d){return A.ju(this.a,C.h.av(d,d===C.h.ih(d)?0:2))},
$S:4}
A.aKu.prototype={
$1(d){var w=d.a
if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)&&w!==D.a4
else w=!0
return w},
$S:z+0}
A.aKF.prototype={
$1(d){return d.b},
$S:z+4}
A.aKG.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKH.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aLr.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aLs.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aLt.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aL3.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.aL4.prototype={
$1(d){return d===C.a.gG(this.a)&&!d.e},
$S:2}
A.aL6.prototype={
$1(d){return d.b.test(this.a)},
$S:86}
A.aL7.prototype={
$1(d){return C.a.u(this.a.a,new A.aL5(d))},
$S:2}
A.aL5.prototype={
$1(d){return A.BJ(this.a,d)},
$S:2}
A.aL8.prototype={
$1(d){var w=this.a
return C.a.u(B.d(d.c.toLowerCase().split(" "),x.s),w.gbf(w))},
$S:2}
A.aKI.prototype={
$1(d){return A.BJ(d,this.a)},
$S:2}
A.aKJ.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:86}
A.aKK.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.d2(t).a
if(w.length!==1||C.a.gZ(w).a!==D.a4){u=u[0]
u.toString
return u}v=C.a.gZ(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.av(v.d/100,2):v.e)},
$S:0}
A.aKL.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aKM.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aLa.prototype={
$1(d){return d>=this.a||!this.b[d].e},
$S:17}
A.aLn.prototype={
$1(d){var w=this.a
w.bV=w.b_=""
return new E.L(this.b,C.j,d)},
$S:1360}
A.aLb.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aLc.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aLo.prototype={
$1(d){var w=A.d2(d).a,v=B.r(w)
return B.a2(new B.er(new B.k(w,new A.aLp(),v.i("k<1>")),new A.aLq(),v.i("er<1,u>")))},
$S:279}
A.aLp.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aLq.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aLf.prototype={
$1(d){return this.a[d]},
$S:1361}
A.aLg.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aLh.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aLi.prototype={
$2(d,e){return d-Math.abs(this.a[e].a)},
$S:20}
A.aLj.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aL9.prototype={
$1(d){return Math.abs(this.a.a[d].a)},
$S:26}
A.aLk.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aLl.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aLm.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:20}
A.aLd.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:20}
A.aLe.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:20}
A.aKv.prototype={
$1(d){return A.BJ(d.b,this.a.f6[d.a])},
$S:29}
A.aKw.prototype={
$1(d){return A.BJ(d,this.a)},
$S:2}
A.aKx.prototype={
$1(d){return A.BJ(d.b,this.a.dH[d.a])},
$S:29}
A.aKy.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aKz.prototype={
$1(d){return d.dy},
$S:2}
A.aKA.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aKB.prototype={
$1(d){return d.dy},
$S:2}
A.aKC.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKD.prototype={
$1(d){return A.Q2(d,this.a)},
$S:2}
A.aKE.prototype={
$1(d){return A.BJ(d,this.a)},
$S:2}
A.aKt.prototype={
$1(d){var w
if(d.a===D.an){w=$.jf().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aKO.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKP.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a4)if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aKQ.prototype={
$1(d){return d.e},
$S:2}
A.aKW.prototype={
$1(d){return d.e},
$S:2}
A.aKX.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aKY.prototype={
$1(d){return d.e},
$S:2}
A.aKZ.prototype={
$1(d){return d.e},
$S:2}
A.aL_.prototype={
$1(d){return d.dy},
$S:2}
A.aKN.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bh(d,0,x.a),v=J.an(w.a),w=w.b,u=new B.bP(v,w),t=this.a;u.q();){s=u.c
s=s>=0?new B.b(w+s,v.gE()):B.a4(B.aY())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:137}
A.aL0.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aL1.prototype={
$1(d){return d.e},
$S:2}
A.aL2.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.Q2(d,w.a)||A.Q2(d,w.b)}else w=!1
return w},
$S:2}
A.aKR.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKS.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aKT.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKU.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a4)if(w!==D.c2)w=w===D.an&&$.jf().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aKV.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cIK.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aI0.prototype={
$1(d){return d.glW()},
$S:z+4}
A.aHZ.prototype={
$1(d){return d>=this.a.b.index},
$S:17}
A.aI_.prototype={
$2(d,e){return d+e.glW().length+1},
$S:z+26}
A.cEK.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.A1.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fJ.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fJ.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:506}
A.cEJ.prototype={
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
$S:506}
A.cIO.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.D(v,d,e)},
$S:195}
A.cIP.prototype={
$1(d){return D.fJ.af(d)||D.A1.af(d)||d==="hundred"},
$S:3}
A.cFZ.prototype={
$1(d){return new A.bB(D.a4,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cFK.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:39}
A.cFT.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a4}else w=!1
return w},
$S:17}
A.cFJ.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cIM.prototype={
$0(){var w=B.E(x.N,x.e),v=new A.cIN(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cIN.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.X(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.c.bn(r,":")
p=C.c.R(r,0,q).split("=")
o=B.d([],t)
for(n=C.c.X(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.p9(o,B.cH(C.c.X(p[1])),e)
for(o=C.c.a9(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.X(o[l])
if(m.length!==0)u.cN(m,new A.cIL(j))}}},
$S:477}
A.cIL.prototype={
$0(){return this.a},
$S:z+29}
A.cIE.prototype={
$2(d,e){return C.c.bb(" ",e).gC(0)+1>d?C.c.bb(" ",e).gC(0)+1:d},
$S:192};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dpi","e8W",30)
w(A,"eqW","eob",6)
v(A.Hi.prototype,"gIf","d3",23)
w(A,"eqY","ehu",6)
w(A,"eqX","ehs",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j3,[A.cI7,A.cIz,A.cIe,A.cIx,A.cIv,A.cIw,A.cCD,A.cCI,A.cCN,A.cAM,A.cCu,A.cCM,A.cIB,A.cIC,A.cID,A.aJ5,A.aJh,A.aJi,A.aJj,A.aJ8,A.aJ9,A.aJa,A.aJb,A.aJc,A.aJd,A.aJf,A.aJg,A.aJe,A.aJ6,A.aJ7,A.cIF,A.cIG,A.cIH,A.cII,A.cIJ,A.aJs,A.aJt,A.aJz,A.aJu,A.aJv,A.aJw,A.aJx,A.aJy,A.aJp,A.aJq,A.aJr,A.aJm,A.aJn,A.cb6,A.cb4,A.cb5,A.cb7,A.cb0,A.cb1,A.cb_,A.caY,A.cb2,A.cb3,A.caZ,A.cbT,A.cbU,A.cbI,A.cbJ,A.cbN,A.cbP,A.c9N,A.c9O,A.cbW,A.cbX,A.cbY,A.cbZ,A.cc_,A.c8E,A.c8F,A.c9V,A.c9Q,A.c9R,A.c9S,A.c9T,A.c9U,A.cas,A.caR,A.caS,A.caQ,A.caW,A.caX,A.caf,A.ca8,A.ca9,A.cao,A.caq,A.c9E,A.c9D,A.c9C,A.c8W,A.c8X,A.c8Y,A.c98,A.c99,A.c9a,A.c9b,A.c9d,A.c8V,A.c9c,A.c9e,A.caF,A.caG,A.caH,A.caI,A.c8I,A.c8J,A.c8K,A.c8M,A.c8N,A.c9P,A.cbk,A.cbl,A.cbm,A.cb9,A.cba,A.cbi,A.cbj,A.cbc,A.cbd,A.cbe,A.cbf,A.cbg,A.cbh,A.cb8,A.c8U,A.c9n,A.c9o,A.c9p,A.c9u,A.c9v,A.c9w,A.c9x,A.c9y,A.cbq,A.cbr,A.caD,A.cbD,A.cbE,A.cbG,A.cbs,A.cbt,A.cbu,A.cbv,A.cbw,A.bIO,A.bIc,A.bId,A.bIf,A.bIs,A.bIt,A.bIu,A.bIF,A.bIG,A.bIH,A.bII,A.bIJ,A.bIK,A.bIL,A.bIM,A.bIv,A.bIa,A.bHP,A.bHQ,A.bHR,A.bI0,A.bI1,A.bI2,A.bI3,A.bI4,A.bI5,A.bI6,A.bIo,A.bIp,A.bLe,A.bLf,A.bLq,A.bLy,A.bLG,A.bLI,A.bLz,A.bLA,A.bLH,A.bLB,A.bLC,A.bLD,A.bLE,A.bLg,A.bLh,A.bLi,A.bLj,A.bLk,A.bLl,A.bLm,A.bLn,A.bLo,A.bLp,A.bLr,A.bLs,A.bLt,A.bLu,A.bLv,A.bLw,A.bLx,A.bM9,A.bM_,A.bM0,A.bLZ,A.bM3,A.bM4,A.bLY,A.bLX,A.bLc,A.bKW,A.bKX,A.bKY,A.bL4,A.bL5,A.bL6,A.bL7,A.bL8,A.bLa,A.bLb,A.bKZ,A.bL_,A.bL0,A.bL1,A.bL2,A.bL3,A.bLJ,A.bLK,A.bLL,A.bLP,A.bLQ,A.bLR,A.bLS,A.bLT,A.bLU,A.bLV,A.bLW,A.bLN,A.bLO,A.bMs,A.bMt,A.bMe,A.bMd,A.bMc,A.bMb,A.bMo,A.bMa,A.aKj,A.aKk,A.aKq,A.aKb,A.aKa,A.aKl,A.aKm,A.aKf,A.aKr,A.aKs,A.aKo,A.aKn,A.aKg,A.aKh,A.aKi,A.aK8,A.aK9,A.bYa,A.bYb,A.bYc,A.bYn,A.bYy,A.bYJ,A.bYU,A.bYV,A.bYW,A.bYX,A.bYY,A.bYd,A.bYe,A.bYf,A.bYg,A.bYh,A.bYi,A.bYj,A.bYk,A.bYl,A.bYm,A.bYo,A.bYp,A.bYq,A.bYr,A.bYs,A.bYt,A.bYu,A.bYv,A.bYw,A.bYx,A.bYz,A.bYA,A.bYB,A.bYC,A.bYD,A.bYE,A.bYF,A.bYG,A.bYH,A.bYI,A.bYK,A.bYL,A.bYM,A.bYN,A.bYO,A.bYP,A.bYQ,A.bYR,A.bYS,A.bYT,A.bY8,A.bY9,A.bY4,A.bYZ,A.bZ_,A.bY5,A.bY6,A.c_m,A.c2w,A.c2e,A.c3r,A.c3q,A.c2x,A.c2y,A.c2z,A.c2A,A.c2B,A.c2C,A.c2D,A.c2O,A.c2Z,A.c39,A.c3k,A.c3l,A.c3m,A.c3n,A.c3o,A.c2E,A.c2F,A.c2G,A.c2H,A.c2I,A.c2J,A.c2K,A.c2L,A.c2M,A.c2N,A.c2P,A.c2Q,A.c2R,A.c2S,A.c2T,A.c2U,A.c2V,A.c2W,A.c2X,A.c2Y,A.c3_,A.c30,A.c31,A.c32,A.c33,A.c34,A.c35,A.c36,A.c37,A.c38,A.c3a,A.c3b,A.c3c,A.c3d,A.c3e,A.c3f,A.c3g,A.c3h,A.c3i,A.c3j,A.c2u,A.c2f,A.c2g,A.c2h,A.c2j,A.c2k,A.c2l,A.c2m,A.c2r,A.c2s,A.c2n,A.c2o,A.c2p,A.c2q,A.c44,A.c4d,A.c4e,A.c3u,A.c3Q,A.c3x,A.c3y,A.c3I,A.c3v,A.c3J,A.c3K,A.c3L,A.c3M,A.c3N,A.c3O,A.c3R,A.c3P,A.c3A,A.c3B,A.c3C,A.c3D,A.c3E,A.c3F,A.c3G,A.c3H,A.c4i,A.c4j,A.c4g,A.c4h,A.c49,A.c4a,A.c4b,A.c4c,A.c3T,A.c3U,A.c3V,A.c45,A.c46,A.c47,A.c48,A.c42,A.c43,A.c41,A.c40,A.c3X,A.c3W,A.c4_,A.c3Y,A.c3Z,A.cdW,A.cdX,A.ccZ,A.cd_,A.cd0,A.cdb,A.cdm,A.cdx,A.cdI,A.cdR,A.cdS,A.cdT,A.cdU,A.cd1,A.cd2,A.cd3,A.cd4,A.cd5,A.cd6,A.cd7,A.cd8,A.cd9,A.cda,A.cdc,A.cdd,A.cde,A.cdf,A.cdg,A.cdh,A.cdi,A.cdj,A.cdk,A.cdl,A.cdn,A.cdo,A.cdp,A.cdq,A.cdr,A.cds,A.cdt,A.cdu,A.cdv,A.cdw,A.cdy,A.cdz,A.cdA,A.cdB,A.cdC,A.cdD,A.ccY,A.cdE,A.cdF,A.cdG,A.cdH,A.cdJ,A.cdK,A.cdL,A.cdM,A.cdN,A.cdO,A.cdP,A.cdQ,A.cdV,A.aKu,A.aKF,A.aKG,A.aLr,A.aLs,A.aLt,A.aL4,A.aL6,A.aL7,A.aL5,A.aL8,A.aKI,A.aKJ,A.aKK,A.aKL,A.aKM,A.aLa,A.aLn,A.aLb,A.aLc,A.aLo,A.aLp,A.aLq,A.aLf,A.aLg,A.aLh,A.aLj,A.aL9,A.aLk,A.aLl,A.aKv,A.aKw,A.aKx,A.aKy,A.aKz,A.aKA,A.aKB,A.aKC,A.aKD,A.aKE,A.aKt,A.aKO,A.aKP,A.aKQ,A.aKW,A.aKX,A.aKY,A.aKZ,A.aL_,A.aKN,A.aL0,A.aL1,A.aL2,A.aKR,A.aKS,A.aKT,A.aKU,A.aKV,A.cIK,A.aI0,A.aHZ,A.cIP,A.cFZ,A.cFK,A.cFT,A.cFJ])
w(B.lw,[A.cIy,A.cI8,A.cI9,A.cIa,A.cIl,A.cIo,A.cIp,A.cIq,A.cIr,A.cIs,A.cIt,A.cIu,A.cIb,A.cIc,A.cId,A.cIf,A.cIg,A.cIh,A.cIi,A.cIj,A.cIk,A.cIm,A.cIn,A.cCT,A.cAZ,A.cB_,A.cB0,A.cBb,A.cBm,A.cBx,A.cBI,A.cBT,A.cC3,A.cCe,A.cCo,A.cB1,A.cAL,A.cB2,A.cB3,A.cAK,A.cCp,A.cB4,A.cB5,A.cB6,A.aJl,A.aJo,A.cbQ,A.c9X,A.c9Y,A.c9Z,A.ca0,A.ca1,A.ca2,A.ca3,A.cau,A.caT,A.caU,A.caV,A.cag,A.cah,A.cab,A.cad,A.cae,A.cai,A.caj,A.cak,A.c9F,A.c9G,A.c9H,A.c9I,A.cbb,A.bIb,A.bIe,A.bIg,A.bLd,A.bLF,A.bM1,A.bM2,A.bM5,A.bM6,A.bM7,A.bM8,A.bL9,A.bLM,A.bMr,A.bMf,A.bMg,A.bMh,A.bMj,A.bMk,A.bMl,A.bMm,A.bMn,A.bMp,A.bMq,A.bMi,A.aKe,A.aKc,A.aKp,A.c3p,A.c2v,A.c2t,A.c2i,A.c4f,A.c3z,A.c3w,A.aKH,A.aL3,A.aLi,A.aLm,A.aLd,A.aLe,A.aI_,A.cIO,A.cIN,A.cIE])
w(B.av,[A.qt,A.EI,A.aJ4,A.aJk,A.asQ,A.kL,A.zV,A.ccX,A.bB,A.qr,A.p9])
w(B.n2,[A.cvQ,A.aKd,A.c3S,A.cEK,A.cEJ,A.cIM,A.cIL])
v(A.Hi,E.qH)
v(A.Q1,E.pF)
v(A.tA,B.wR)})()
B.uH(b.typeUniverse,JSON.parse('{"Hi":{"qH":[]},"Q1":{"pF":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a3
return{l:w("Y<j,j>"),I:w("Y<j,m>"),M:w("a0<j>"),F:w("bB"),e:w("p9"),U:w("G<bB>"),k:w("G<qt>"),g:w("G<A<bB>>"),R:w("G<aQ>"),O:w("G<cr>"),w:w("G<+(d0,j)>"),o:w("G<+(j,cr)>"),m:w("G<+(j,m)>"),c:w("G<+(u,A<m>)>"),f:w("G<+(m,j)>"),A:w("G<+(m,m,aQ)>"),s:w("G<j>"),u:w("G<t>"),t:w("G<m>"),q:w("G<j?>"),B:w("qH"),v:w("bR<j,wU>"),C:w("am<j,j>"),X:w("i6<j>"),a:w("aQ"),d:w("cK"),N:w("j"),i:w("k<aQ>"),p:w("k<cr>"),D:w("iA<j>"),V:w("u"),S:w("m"),T:w("j?"),H:w("eu")}})();(function constants(){var w=a.makeConstList
D.an=new A.tA(0,"word")
D.aql=new A.bB(D.an,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.c2=new A.tA(2,"sep")
D.GU=new A.bB(D.c2,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.vq=new A.bB(D.an,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.GV=new A.bB(D.an,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.aqn=new A.bB(D.an,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fC=new A.tA(3,"fix")
D.aqo=new A.bB(D.fC,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.GW=new A.bB(D.an,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.aqp=new A.bB(D.an,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.GX=new A.bB(D.an,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.aqq=new A.bB(D.an,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a4=new A.tA(1,"num")
D.e1=new A.tA(4,"date")
D.j9=new A.tA(5,"rhythm")
D.yV=new A.tA(6,"pot")
D.e2=new A.tA(7,"cat")
D.cUL=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cRP=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eRN=new B.ay("account_balance_rounded",D.cUL,D.cRP)
D.d7t=w(["bargeld","bar","cash","wallet"],x.s)
D.cHI=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eTo=new B.ay("mdi_cash",D.d7t,D.cHI)
D.d9Q=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.d_K=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eSJ=new B.ay("",D.d9Q,D.d_K)
D.d76=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eRC=new B.ay("",K.mE,D.d76)
D.cEA=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.czr=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eSx=new B.ay("",D.cEA,D.czr)
D.dmL=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.d1B=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eSX=new B.ay("",D.dmL,D.d1B)
D.cER=w([D.eRN,D.eTo,D.eSJ,D.eRC,D.eSx,D.eSX],B.a3("G<+(j,A<j>,A<j>)>"))
D.aqm=new A.bB(D.an,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cOe=w([D.vq,D.aqm,D.GV],x.U)
D.cu=w([],x.U)
D.PR=w(["first","second","third","fourth"],x.s)
D.aqr=new A.bB(D.an,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dme=w([D.aqr],x.U)
D.dX5={half:0,third:1,quarter:2,fifth:3}
D.kP=new B.Y(D.dX5,[2,3,4,5],x.I)
D.e_e={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dOe=new B.Y(D.e_e,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dWg={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fJ=new B.Y(D.dWg,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dYj={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dP0=new B.Y(D.dYj,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.e_I={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hp=new B.Y(D.e_I,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dWb={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.A1=new B.Y(D.dWb,[20,30,40,40,50,60,70,80,90],x.I)
D.e_1={two:0,three:1}
D.dPf=new B.Y(D.e_1,[2,3],x.I)
D.dW6={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dQK=new B.Y(D.dW6,[10,15,20,30,40,50,10,5,100],x.I)
D.dYW={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.XP=new B.Y(D.dYW,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dVd={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dR8=new B.Y(D.dVd,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dZ8={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.XW=new B.Y(D.dZ8,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dWu={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.A5=new B.Y(D.dWu,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dUz={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kT=new B.Y(D.dUz,[1,2,3,4,5,6,7],x.I)
D.dV8={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qP=new B.Y(D.dV8,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dZB={h:0,t:1,q:2,fo:3,fi:4}
D.Y1=new B.Y(D.dZB,[2,3,4,4,5],x.I)
D.dWJ={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dRG=new B.Y(D.dWJ,[G.lc,G.ld,G.lb,G.fg,G.la,G.l9,G.le,G.fg],B.a3("Y<j,+(ea,m)>"))
D.dWc={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.Y4=new B.Y(D.dWc,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dY_={two:0,three:1,four:2}
D.dRU=new B.Y(D.dY_,[2,3,4],x.I)
D.ecQ=new B.b("every month","")
D.ed0=new B.b("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.eko=new B.b("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.emM=new B.b("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.emV=new B.b("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.eoK=new B.b("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.epC=new B.b("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.eq0=new B.b("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.etD=new B.b("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.ev2=new B.b("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.eyG=new B.b("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.eyL=new B.b("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.ezT=new B.b("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.ezX=new B.b("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.eBX=new B.b("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eCl=new B.b("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eDb=new B.b("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.eE2=new B.b("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.eIu=new B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eP3=new B.b("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.eQf=new B.b("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dYx={"":0,and:1,my:2,the:3}
D.eZb=new B.a0(D.dYx,4,x.M)
D.dZJ={it:0,that:1,this:2,one:3,first:4,second:5}
D.eZe=new B.a0(D.dZJ,6,x.M)
D.dYQ={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eZn=new B.a0(D.dYQ,14,B.a3("a0<av?>"))
D.dZP={savings:0,gov:1}
D.eZK=new B.a0(D.dZP,2,x.M)
D.dWt={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eZZ=new B.a0(D.dWt,11,x.M)
D.dWE={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.f_W=new B.a0(D.dWE,7,x.M)
D.dW2={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.f0a=new B.a0(D.dW2,35,x.M)
D.f0z=new B.eN([5,10,20,50,100,200],B.a3("eN<m>"))
D.dVL={says:0,said:1,thinks:2,remembers:3}
D.f1l=new B.a0(D.dVL,4,x.M)
D.dVk={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.f1r=new B.a0(D.dVk,30,x.M)
D.e_l={cash:0,paypal:1,savings:2}
D.f1x=new B.a0(D.e_l,3,x.M)
D.dZN={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.f1G=new B.a0(D.dZN,11,x.M)})();(function staticFields(){$.emP=B.E(x.N,B.a3("p9?"))
$.dpg=!1
$.d5Z=null
$.dl5=!1
$.uz=!1
$.d6f=!1
$.dlE=B.E(x.N,B.a3("d0"))
$.e9c=B.aM(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f9E","azY",()=>{var v=D.hp.gck()
return"(?:"+v.ac(v,"|")+")"})
w($,"f9e","dYu",()=>{var v,u,t,s=B.d([],B.a3("G<bx<j,p9>>"))
for(v=$.FZ().gdu(),v=v.ga1(v);v.q();){u=v.gE()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"f67","d1l",()=>{var v=B.a3("G<EI>")
return B.bo(["pets",B.d([A.nI("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nI("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nI("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nI("Birds","birds?|v\xf6gel","bird"),A.nI("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nI("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.d([A.nI("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nI("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nI("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nI("Parking","parking|parken","park")],v),"transit",B.d([A.nI("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nI("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.d([A.nI("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nI("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nI("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a3("A<EI>"))})
w($,"f2J","dSV",()=>{var v,u,t=B.d([],x.w)
for(v=D.dOe.gdu(),v=v.ga1(v);v.q();){u=v.gE()
t.push(new B.b(B.c("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1,!1),u.b))}return t})
w($,"fcj","e0b",()=>{var v,u,t=B.d([],x.w)
for(v=D.dR8.gdu(),v=v.ga1(v);v.q();){u=v.gE()
t.push(new B.b(B.c("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1,!1),u.b))}return t})
w($,"fdY","e1E",()=>B.c("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1,!1))
w($,"ffM","e3i",()=>B.c("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1,!1))
w($,"f3z","dTH",()=>B.c("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1,!1))
w($,"f73","dWH",()=>B.c("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1,!1))
w($,"fah","dZi",()=>B.c("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1,!1))
w($,"faQ","dZO",()=>B.c("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1,!1))
w($,"ewY","azi",()=>{var v,u,t,s="CHF",r=x.N
r=B.E(r,r)
for(v=$.ddq().gdu().ga1(0);v.q();){u=v.gE()
t=u.a
if(!$.azj().af(t)&&!D.A5.af(t)&&t!=="bucks")r.l(0,t,u.b)}r.l(0,"franc",s)
r.l(0,"swiss franc",s)
r.l(0,"swiss franks",s)
r.l(0,"franken",s)
r.l(0,"zlotties","PLN")
r.l(0,"z\u0142","PLN")
r.l(0,"korunas","CZK")
r.l(0,"koruny","CZK")
r.l(0,"k\u010d","CZK")
r.l(0,"norwegian kroner","NOK")
r.l(0,"swedish kroner","SEK")
r.l(0,"kronor","SEK")
r.l(0,"krona","SEK")
r.l(0,"crowns","kr")
r.l(0,"kr","kr")
return r})
w($,"ex1","azj",()=>{var v,u,t,s=x.N
s=B.E(s,s)
for(v=$.ddq().gdu().ga1(0);v.q();){u=v.gE()
t=u.a
if(C.c.j(t,B.c("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1,!1)))s.l(0,t,u.b)}return s})
w($,"ewU","azh",()=>{var v=B.dgY(D.A5.gck(),!0,x.N)
C.a.A(v,$.azi().gck())
return A.d2R(v)})
w($,"ex0","d95",()=>A.y5("(?<![a-z])("+A.d2R($.azj().gck())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"ewT","drX",()=>A.y5("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.d2R($.azj().gck())+")(?!\\d)"))
w($,"ex_","ds1",()=>B.c("^[$\xa3\u20ac]$",!0,!1,!1))
w($,"ex2","d96",()=>{var v=$.azh()
return A.y5("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"ewW","drZ",()=>A.y5("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"ewX","ds_",()=>A.y5("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"ex3","ds2",()=>A.y5("^\\s+(?:of\\s)"))
w($,"ewV","drY",()=>A.y5("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.azh()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"ewZ","ds0",()=>A.y5("^\\W*("+$.azh()+")\\s(\\d\\d)\\W*$"))
w($,"ex5","ds4",()=>{var v=D.qP.gck()
return v.ac(v,"|")})
w($,"ex4","ds3",()=>{var v=$.ds4()
return A.y5("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.azh()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"f1x","dRY",()=>B.c("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1,!1))
w($,"f1B","dS0",()=>B.c("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1,!1))
w($,"f1z","dS_",()=>B.c("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"f1r","dRT",()=>B.c("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"f1C","dS1",()=>A.Ag("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f1y","dRZ",()=>A.Ag("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f1j","dRN",()=>A.Ag("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f1t","dRV",()=>A.Ag("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"f1w","dRX",()=>A.Ag("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"f1o","dRQ",()=>A.Ag("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"f1q","dRS",()=>A.Ag("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"f1u","dRW",()=>A.Ag("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"f1m","dRP",()=>A.Ag("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"f1s","dRU",()=>B.c("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1,!1))
w($,"f1v","a4y",()=>B.c("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1,!1))
w($,"f1n","d1f",()=>B.c("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1,!1))
w($,"f1D","dS2",()=>B.c("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1,!1))
w($,"f1l","dc6",()=>B.c("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1,!1))
w($,"f1A","dc7",()=>B.c("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1,!1))
w($,"f1p","dRR",()=>B.c("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1,!1))
w($,"f1k","dRO",()=>B.c("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1,!1))
w($,"eVi","dLu",()=>B.c("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1,!1))
w($,"eVj","azK",()=>B.c("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1,!1))
w($,"eVk","d18",()=>B.c("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1,!1))
w($,"eVr","dbB",()=>B.c("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1,!1))
w($,"eVs","dLB",()=>B.c("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1,!1))
w($,"ex9","ds5",()=>B.c("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1,!1))
w($,"eVT","azM",()=>A.x("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eW_","dLW",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.d([new B.b(A.x("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.b(A.x("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.b(A.x("\\bincome protection\\b"),"life"),new B.b(A.x("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.b(A.x("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.b(A.x("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.b(A.x("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.b(A.x("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.b(A.x("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.b(A.x("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.b(A.x("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.b(A.x("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.b(A.x("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.b(A.x("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.b(A.x("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.b(A.x("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.b(A.x("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.b(A.x("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.b(A.x("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.b(A.x("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.b(A.x("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.b(A.x("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.b(A.x("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.b(A.x("\\binterest[ -]free\\b"),v),new B.b(A.x("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.b(A.x("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.b(A.x("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.b(A.x("\\bkey deposit\\b"),t),new B.b(A.x("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.b(A.x("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.b(A.x("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.b(A.x("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.b(A.x("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.b(A.x("\\bovertime (?=parking\\b)"),""),new B.b(A.x("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.b(A.x(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.b(A.x("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.b(A.x("\\b(?:owed|owe|paid) the irs\\b"),u),new B.b(A.x("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eW2","dLX",()=>A.x("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eVY","dbJ",()=>A.x("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eVK","dLJ",()=>A.x("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eW3","dLY",()=>A.x("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eVS","dLQ",()=>A.x("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eVM","dLL",()=>A.x("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eVO","azL",()=>A.x("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eVX","dLU",()=>A.x("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eVW","dLT",()=>A.x("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eVZ","dLV",()=>B.d([new B.b(A.x("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bYa()),new B.b(A.x("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bYb()),new B.b(A.x("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bYc()),new B.b(A.x("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bYn()),new B.b(A.x("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYy()),new B.b(A.x("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYJ()),new B.b(A.x("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYU()),new B.b(A.x("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYV()),new B.b(A.x(y.a),new A.bYW()),new B.b(A.x("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bYX()),new B.b(A.x("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYY()),new B.b(A.x("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYd()),new B.b(A.x("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYe()),new B.b(A.x("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bYf()),new B.b(A.x("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYg()),new B.b(A.x("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYh()),new B.b(A.x("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYi()),new B.b(A.x("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bYj()),new B.b(A.x("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bYk()),new B.b(A.x("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYl()),new B.b(A.x("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYm()),new B.b(A.x("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bYo()),new B.b(A.x("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYp()),new B.b(A.x("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bYq()),new B.b(A.x("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYr()),new B.b(A.x("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYs()),new B.b(A.x("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYt()),new B.b(A.x("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYu()),new B.b(A.x("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYv()),new B.b(A.x("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYw()),new B.b(A.x("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYx()),new B.b(A.x("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYz()),new B.b(A.x("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bYA()),new B.b(A.x("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYB()),new B.b(A.x("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYC()),new B.b(A.x("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYD()),new B.b(A.x("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bYE()),new B.b(A.x("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bYF()),new B.b(A.x("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bYG()),new B.b(A.x("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bYH()),new B.b(A.x("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bYI()),new B.b(A.x("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYK()),new B.b(A.x("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bYL()),new B.b(A.x("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bYM()),new B.b(A.x("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYN()),new B.b(A.x("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bYO()),new B.b(A.x("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bYP()),new B.b(A.x("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bYQ()),new B.b(A.x("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bYR()),new B.b(A.x("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bYS()),new B.b(A.x("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bYT())],B.a3("G<+(d0,j(e1))>")))
w($,"eW4","dLZ",()=>A.x("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eVQ","dLO",()=>A.x("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eVP","dLN",()=>A.x("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eVU","dLR",()=>A.x("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eW0","dbK",()=>A.x("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eVV","dLS",()=>A.x("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eVR","dLP",()=>A.x("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eVN","dLM",()=>A.x(y.a))
w($,"eW1","d1a",()=>A.x("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eVL","dLK",()=>A.x("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eWc","dM5",()=>C.a.i0(C.c.c_("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.c("\\s+",!0,!1,!1)),new A.c_m()).jh(0))
w($,"eW8","dM1",()=>A.x("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eW7","dM0",()=>A.x("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eWe","dM7",()=>A.x("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eWb","dM4",()=>A.x("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eWa","dM3",()=>A.x("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eW9","dM2",()=>A.x("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eWd","dM6",()=>A.x("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eWQ","dMJ",()=>A.x("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eZ_","dOK",()=>A.x("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eWB","dMu",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXl","dNc",()=>A.x("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eZO","dPw",()=>A.x("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eWN","dMG",()=>A.x("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eXI","dNx",()=>A.x("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eYh","dO3",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eZb","dOV",()=>A.x("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eZa","dOU",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eWv","dMo",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eXw","dNm",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eZW","dPE",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eZD","dPm",()=>A.x("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eX0","dMT",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eWR","dMK",()=>A.x("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eXX","dbR",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eYX","dOH",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZZ","dPH",()=>A.x("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eZ0","dOL",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eY3","dNR",()=>A.x("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"f_a","dPT",()=>A.x("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eZQ","dPy",()=>A.x("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYw","dOg",()=>A.x("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eWV","dMO",()=>A.x("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eWY","dMR",()=>A.x("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eXm","dNd",()=>A.x("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eZz","dPi",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eZ8","dOS",()=>A.x("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eZ9","dOT",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eX8","dN0",()=>A.x("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eYe","dO1",()=>A.x("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eXM","dNB",()=>A.x("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eXe","dN6",()=>A.x("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eZe","dOY",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eYO","dOy",()=>A.x("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"f_b","dPU",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"f_9","dPS",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eX3","dMW",()=>A.x("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eXP","dNE",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eZL","dPt",()=>A.x("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eYa","dNY",()=>A.x("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eX6","dMZ",()=>A.x("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eWo","dMh",()=>A.x("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWO","dMH",()=>A.x("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXy","dNo",()=>A.x("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eZq","dP9",()=>A.x(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eZl","dP4",()=>A.x("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eXa","dN2",()=>A.x("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eXZ","dNM",()=>A.x("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"f_7","dPQ",()=>A.x("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eWs","dMl",()=>A.x("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eYY","dOI",()=>A.x("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eYn","dO8",()=>A.x("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eXT","dNI",()=>A.x("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eWE","dMx",()=>A.x("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eZr","dPa",()=>A.x("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eYq","dOb",()=>A.x("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"f_2","dPL",()=>A.x("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eY5","dNT",()=>A.x("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eY2","dNQ",()=>A.x("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eZH","dPq",()=>A.x("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"f_e","dPX",()=>A.x("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eYW","dOG",()=>A.x("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eXV","dNJ",()=>A.x("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eWW","dMP",()=>A.x("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eXK","dNz",()=>A.x("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eYL","dOv",()=>A.x("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eYS","dOC",()=>A.x("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eZj","dP2",()=>A.x("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eXh","dN8",()=>A.x("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eYl","dO7",()=>A.x("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eXH","dNw",()=>A.x("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eZG","dPp",()=>A.x("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"f_6","dPP",()=>A.x("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"f_5","dPO",()=>A.x("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eWC","dMv",()=>A.x("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eXQ","dNF",()=>A.x("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eXY","dNL",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.d([new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.b(A.x("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.b(A.x("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.b(A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eXN","dNC",()=>A.x("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eXL","dNA",()=>A.x("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eYf","dbS",()=>B.d([A.x("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.x("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.x("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.x("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.x("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.x("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.x("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.x("\\b\\d (?:nil|to nothing|all)\\W*$"),A.x("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.x("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.x("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.x("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.x("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.x("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.x("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.x("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.x("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.x("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.x("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.x("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.x("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.x("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.x("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.x("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.x("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.x("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.x("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.x("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.x("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.x("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.x("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.x("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a3("G<d0>")))
w($,"eWJ","dMC",()=>B.d([A.x("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.x("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.x("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.x("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.x("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.x("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.x("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.x("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.x("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.x("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a3("G<d0>")))
w($,"eXJ","dNy",()=>A.x("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eYA","dOk",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYV","dOF",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"f_4","dPN",()=>A.x("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eYN","dOx",()=>A.x("\\b(?:each|per|a head|apiece)\\b"))
w($,"eXr","dNh",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYd","dO0",()=>A.x("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eWk","dMd",()=>A.x("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eY_","dNN",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eZM","dPu",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eZ1","dOM",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eZX","dPF",()=>A.x("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"f_g","dPZ",()=>A.x("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"f_f","dPY",()=>A.x("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"f_8","dPR",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"f_c","dPV",()=>A.x("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZm","dP5",()=>A.x("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eZw","dPf",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eXD","dNs",()=>A.x("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eZn","dP6",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eXp","dbO",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eXk","dNb",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eWU","dMN",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eY8","dNW",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZy","dPh",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZY","dPG",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZJ","dPr",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"f_1","dPK",()=>A.x("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eX1","dMU",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eWZ","dMS",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"f_3","dPM",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eWh","dMa",()=>A.x("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eY6","dNU",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eY7","dNV",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eZA","dPj",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eY4","dNS",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eWl","dMe",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eZv","dPe",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eYC","dOm",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eZ4","dbV",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZ2","dON",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eZo","dP7",()=>A.x("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eYT","dOD",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eYZ","dOJ",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eZE","dPn",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eYc","dO_",()=>A.x("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eYy","dOi",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eYv","dOf",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eZ5","dOP",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXd","dN5",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eYM","dOw",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWf","dM8",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eWn","dMg",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXO","dND",()=>A.x("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eWP","dMI",()=>A.x("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eWr","dMk",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eXs","dNi",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eZf","dOZ",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXC","dbP",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZI","dbW",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eWw","dMp",()=>A.x("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eWt","dMm",()=>A.x("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eXR","dNG",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eXf","dbN",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eYg","dO2",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eWA","dMt",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eZV","dPD",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eZF","dPo",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZU","dPC",()=>A.x("^(?:electric|gas|heating|power|energy)"))
w($,"eWm","dMf",()=>A.x("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXi","dN9",()=>A.x("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eYm","dbT",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"f__","dPI",()=>A.x("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWx","dMq",()=>A.x("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eYi","dO4",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eXc","dN4",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eXg","dN7",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"f_0","dPJ",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eYk","dO6",()=>A.x("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eXE","dNt",()=>A.x("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eZc","dOW",()=>A.x("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eX2","dMV",()=>A.x("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eYQ","dOA",()=>A.x("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eYt","dbU",()=>A.x("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eXW","dNK",()=>A.x("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eWj","dMc",()=>A.x("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eWq","dMj",()=>A.x("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eYD","dOn",()=>A.x("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eXG","dNv",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eWp","dMi",()=>A.x("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eX_","dbM",()=>A.x("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eZB","dPk",()=>A.x("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eWF","dMy",()=>A.x("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eWS","dML",()=>A.x("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eWT","dMM",()=>A.x("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eYU","dOE",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eYI","dOs",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eYG","dOq",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYx","dOh",()=>A.x("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eXo","dNf",()=>A.x("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXq","dNg",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"f_d","dPW",()=>A.x("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eYj","dO5",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eZu","dPd",()=>A.x("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eWg","dM9",()=>A.x("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eYu","dOe",()=>A.x("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eWM","dMF",()=>A.x("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eWX","dMQ",()=>A.x("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eZp","dP8",()=>A.x("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eYB","dOl",()=>A.x("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eWi","dMb",()=>A.x("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eY1","dNP",()=>A.x("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eZx","dPg",()=>A.x("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eZT","dPB",()=>A.x("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eYE","dOo",()=>A.x("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eXt","dNj",()=>A.x("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eZs","dPb",()=>A.x("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eWH","dMA",()=>A.x("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eX5","dMY",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eX7","dN_",()=>A.x("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eY9","dNX",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eZh","dP0",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eXx","dNn",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eWK","dMD",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXb","dN3",()=>A.x("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eWL","dME",()=>A.x("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eZg","dP_",()=>A.x("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eZ6","dOQ",()=>A.x("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eZP","dPx",()=>A.x("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eZS","dPA",()=>A.x("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eYb","dNZ",()=>A.x("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eXU","dbQ",()=>A.x("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eZ3","dOO",()=>A.x("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eZK","dPs",()=>A.x("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eZ7","dOR",()=>A.x("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWD","dMw",()=>A.x("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXn","dNe",()=>A.x("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXv","dNl",()=>A.x("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eYJ","dOt",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eYz","dOj",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eX4","dMX",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eZk","dP3",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eYP","dOz",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eYR","dOB",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eWG","dMz",()=>A.x("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eXB","dNr",()=>A.x("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eYH","dOr",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eZi","dP1",()=>A.x("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXu","dNk",()=>A.x("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eWI","dMB",()=>A.x("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eZd","dOX",()=>A.x("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXz","dNp",()=>A.x("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eYK","dOu",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.d([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.emM,D.eIu,D.ezX,D.eq0,D.eko,D.emV,D.etD,D.eP3,D.ezT,D.eDb,D.eQf,D.eCl,D.eyG,D.epC,D.eBX,D.eyL,D.ev2,D.ed0,D.eoK,D.eE2],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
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
w($,"eZt","dPc",()=>A.x("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eXj","dNa",()=>A.x("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eXA","dNq",()=>A.x("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eYF","dOp",()=>A.x("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eYr","dOc",()=>A.x("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eYs","dOd",()=>A.x("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eYo","dO9",()=>A.x("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eXF","dNu",()=>A.x("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eZR","dPz",()=>A.x("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eZC","dPl",()=>A.x("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eWz","dMs",()=>A.x("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eXS","dNH",()=>A.x("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eX9","dN1",()=>A.x("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eZN","dPv",()=>A.x("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eY0","dNO",()=>A.x("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eWu","dMn",()=>A.x("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eWy","dMr",()=>A.x("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eYp","dOa",()=>A.x("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"f_r","dQ8",()=>A.x("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"f0Y","dc4",()=>A.x("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"f01","dQG",()=>A.x("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"f0i","dc_",()=>A.x("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"f08","dbZ",()=>A.x("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"f_L","d1b",()=>A.x("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"f13","dRz",()=>A.x("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"f_I","dQo",()=>A.x("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"f0m","dQZ",()=>A.x("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"f0N","dRm",()=>A.x("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"f15","dRB",()=>A.x("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"f_S","dbY",()=>A.x("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"f_i","dQ0",()=>A.x("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"f0y","dR8",()=>A.x("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"f_Z","dQD",()=>A.x("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"f_J","dQp",()=>A.x("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"f09","dQN",()=>A.x("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"f0L","dRk",()=>A.x("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"f03","dQI",()=>A.x("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"f0o","dc0",()=>A.x("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"f0Z","dRv",()=>A.x("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"f_v","dQc",()=>A.x("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"f_X","dQB",()=>A.x("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"f0E","dRe",()=>A.x("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"f_G","dQm",()=>A.x("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"f18","dRE",()=>A.x("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"f_t","dQa",()=>A.x("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"f0b","dQP",()=>A.x("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"f_z","dQg",()=>A.x("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f1a","dRG",()=>A.x("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"f_R","dQw",()=>A.x("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"f_H","dQn",()=>A.x("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"f05","dQK",()=>A.x("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"f1e","dRK",()=>A.x("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f1d","dRJ",()=>A.x("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"f0g","dQU",()=>A.x("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"f_Y","dQC",()=>A.x("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"f_T","dQx",()=>A.x("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"f0X","dc3",()=>A.x("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"f0B","dRb",()=>A.x("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"f0n","dR_",()=>A.x("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"f0_","dQE",()=>A.x("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"f0J","dRi",()=>A.x("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"f_M","dQr",()=>A.x("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"f19","dRF",()=>A.x("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"f0p","dR0",()=>A.x("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"f_n","dQ5",()=>A.x("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f07","dQM",()=>A.x("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"f_P","dQu",()=>A.x("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"f_x","dQe",()=>A.x("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"f0q","dR1",()=>A.x("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"f_h","dQ_",()=>A.x("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"f14","dRA",()=>A.x("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f0A","dRa",()=>A.x("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"f0j","dQW",()=>A.x("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"f0c","dQQ",()=>A.x("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f0R","dRq",()=>A.x("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"f16","dRC",()=>A.x("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"f0V","dc2",()=>A.x("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"f0f","dQT",()=>A.x("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"f_u","dQb",()=>A.x("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"f_w","dQd",()=>A.x("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"f0K","dRj",()=>A.x("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"f0w","dR6",()=>A.x("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"f0v","dR5",()=>A.x("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"f_Q","dQv",()=>A.x("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"f0O","dRn",()=>B.d([A.x("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.x("\\d # (?:a|per) head\\W*$"),A.x("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.x("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.x("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.x("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.x("\\bfound .* in # my "),A.x("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.x("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.x("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.x("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.x("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.x("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.x("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\bice # cream\\b|^\\W*paid # with \\d"),A.x("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\b(?:first|second|third) class # ticket\\b"),A.x("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.x("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.x("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.x("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.x("\\bless than # (?:usual|normal|before)\\W*$"),A.x("\\bblack # friday\\b"),A.x("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.x("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.x("^\\W*size \\d+ # [a-z]"),A.x("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.x("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.x("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.x("\\blast (?:night|week|weekend)'?s # [a-z]"),A.x("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.x("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.x("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.x("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.x("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.x("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\bthe day after # tomorrow\\b"),A.x("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\bnew category for # (?:it|that|this|them)\\W*$"),A.x("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.x("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.x("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.x("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.x("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.x("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.x("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.x("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.x("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.x("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.x("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.x("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.x("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.x("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.x("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.x("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.x("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.x("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.x("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.x("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.x("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.x("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.x("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.x("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.x("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.x("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.x("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.x("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.x("^\\W*half (?:of )?(?:the )?# "),A.x("\\bcategory for # (?:it|that)\\W*$"),A.x("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.x("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.x("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.x("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a3("G<d0>")))
w($,"f0u","dR4",()=>A.x("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"f_O","dQt",()=>A.x("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"f0U","dRt",()=>A.x("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f_W","dQA",()=>A.x("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"f0P","dRo",()=>A.x("^\\W*\\d+ [a-z]+\\W*$"))
w($,"f0h","dQV",()=>A.x("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"f17","dRD",()=>A.x("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"f_F","dQl",()=>A.x("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"f_s","dQ9",()=>A.x("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"f_N","dQs",()=>A.x("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"f0r","dR2",()=>A.x("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"f0W","dRu",()=>A.x("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"f_U","dQy",()=>A.x("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"f_V","dQz",()=>A.x("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"f_y","dQf",()=>A.x("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f00","dQF",()=>A.x("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"f0x","dR7",()=>A.x("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"f0l","dQY",()=>A.x("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"f06","dQL",()=>A.x("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"f04","dQJ",()=>A.x("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f0a","dQO",()=>A.x("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"f10","dRx",()=>A.x("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"f0Q","dRp",()=>A.x("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"f_m","dQ4",()=>A.x("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"f0H","dc1",()=>A.x("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"f0M","dRl",()=>A.x("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"f_p","dQ6",()=>A.x("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"f0F","dRf",()=>A.x("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"f_E","a4x",()=>B.c("\\d",!0,!1,!1))
w($,"f11","dRy",()=>A.x("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"f_A","dQh",()=>A.x("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"f_o","dbX",()=>A.x("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"f0e","dQS",()=>A.x("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"f12","dc5",()=>A.x("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"f_l","dQ3",()=>A.x("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f0T","dRs",()=>A.x("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"f0S","dRr",()=>A.x("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"f_q","dQ7",()=>A.x("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"f0z","dR9",()=>A.x("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"f0t","d1c",()=>A.x("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"f_D","dQk",()=>A.x("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"f0G","dRg",()=>A.x("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"f_k","dQ2",()=>A.x("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"f_j","dQ1",()=>A.x("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"f0I","dRh",()=>A.x("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"f1_","dRw",()=>A.x("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"f0s","dR3",()=>A.x("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"f0d","dQR",()=>A.x("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"f_K","dQq",()=>A.x("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"f1c","dRI",()=>A.x("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"f1b","dRH",()=>A.x("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"f_B","dQi",()=>A.x("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"f_C","dQj",()=>A.x("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"f0D","dRd",()=>A.x("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"f02","dQH",()=>A.x("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"f0k","dQX",()=>A.x("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"f0C","dRc",()=>A.x("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"f1K","azN",()=>A.x("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"f1W","dSh",()=>A.x("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"f1O","dSa",()=>A.x("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"f1J","dS6",()=>A.x("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"f1M","dS8",()=>A.x("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"f1P","dSb",()=>A.x("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"f1Q","dSc",()=>A.x("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"f1V","dSg",()=>A.x("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"f1U","dSf",()=>A.x("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"f1R","dSd",()=>A.x("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"f1N","dS9",()=>A.x("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"f1X","dSi",()=>A.x("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"f1S","dc8",()=>A.x("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"f1T","dSe",()=>A.x("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"f1L","dS7",()=>A.x("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"exd","qa",()=>B.c("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1,!1))
w($,"eyc","azl",()=>B.c("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1,!1))
w($,"ey4","dsM",()=>B.c("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1,!1))
w($,"exB","dso",()=>B.c("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1,!1))
w($,"eyd","dsS",()=>B.c("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1,!1))
w($,"ey_","dsH",()=>B.c("^\\W*\\d{1,3}\\W*$",!0,!1,!1))
w($,"exq","dse",()=>B.c("(?:^|\\s)\\d{1,3}$",!0,!1,!1))
w($,"ey3","dsL",()=>B.c("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1,!1))
w($,"exo","d9a",()=>B.c("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1,!1))
w($,"exR","dsB",()=>B.c("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1,!1))
w($,"exV","dsE",()=>B.c("^\\W*percent\\b",!1,!1,!1))
w($,"exD","dsq",()=>B.c("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1,!1))
w($,"exy","dsl",()=>B.c("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1,!1))
w($,"exE","dsr",()=>B.c("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1,!1))
w($,"exl","dsc",()=>B.c("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1,!1))
w($,"exn","dsd",()=>B.c("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1,!1))
w($,"exQ","dsA",()=>B.c("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1,!1))
w($,"ext","dsh",()=>B.c("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1,!1))
w($,"exF","d9c",()=>B.c("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1,!1))
w($,"ey2","dsK",()=>B.c("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1,!1))
w($,"exT","a47",()=>B.c("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1,!1))
w($,"ey6","dsN",()=>B.c("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1,!1))
w($,"exO","dsy",()=>B.c("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1,!1))
w($,"ey7","dsO",()=>B.c("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1,!1))
w($,"exX","dsF",()=>B.c("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1,!1))
w($,"exU","dsD",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1,!1))
w($,"exm","d99",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1,!1))
w($,"exu","dsi",()=>B.c("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1,!1))
w($,"exr","dsf",()=>B.c("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1,!1))
w($,"exe","d0i",()=>B.c("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1,!1))
w($,"ey9","dsQ",()=>B.c("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1,!1))
w($,"exb","ds6",()=>B.c("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"exx","dsk",()=>B.c("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"eyb","dsR",()=>B.c("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1,!1))
w($,"exA","dsn",()=>B.c("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1,!1))
w($,"exz","dsm",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1,!1))
w($,"ey8","dsP",()=>B.c("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1,!1))
w($,"exa","d97",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1,!1))
w($,"exL","d0j",()=>B.c("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1,!1))
w($,"exK","dsw",()=>B.c("^\\W*(?:(?:a|an|another) )?"+$.d0j().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1,!1))
w($,"exJ","dsv",()=>B.c($.d0j().a+"\\W*$",!1,!1,!1))
w($,"ey0","dsI",()=>A.x("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"exw","dsj",()=>A.x("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"ey5","d9f",()=>A.x("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"exG","dss",()=>A.x("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"exf","ds8",()=>A.x("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"exW","d9d",()=>A.x("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"eya","d0l",()=>A.x("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"ey1","dsJ",()=>A.x("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"exY","dsG",()=>A.x("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"exP","dsz",()=>A.x("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"exs","dsg",()=>A.x("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"exc","ds7",()=>A.x("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"exH","dst",()=>A.x("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"exN","dsx",()=>A.x("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"exM","d0k",()=>A.x("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"exv","d9b",()=>A.x("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"exI","dsu",()=>B.c("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1,!1))
w($,"exg","ds9",()=>B.c("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1,!1))
w($,"exS","dsC",()=>B.c("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1,!1))
w($,"exj","d98",()=>B.c("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1,!1))
w($,"exi","dsa",()=>B.c("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1,!1))
w($,"exp","lr",()=>B.c("\\d",!0,!1,!1))
w($,"exh","azk",()=>B.c("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1,!1))
w($,"exk","dsb",()=>B.c("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1,!1))
w($,"exC","dsp",()=>B.c("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1,!1))
w($,"exZ","d9e",()=>B.c("^(?:split|share|shared|halve|half|each)\\b",!1,!1,!1))
w($,"f9D","a4B",()=>B.c("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1,!1))
w($,"f4f","d1i",()=>B.c("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1,!1))
w($,"fca","e02",()=>B.c("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1,!1))
w($,"fhY","FZ",()=>new A.cIM().$0())
w($,"fhV","e4W",()=>{var v=$.FZ().gck()
return v.ca(v,0,new A.cIE(),x.S)})
w($,"fhW","e4X",()=>{var v,u,t=B.E(B.a3("d0"),x.N)
for(v=D.dP0.gdu(),v=v.ga1(v);v.q();){u=v.gE()
t.l(0,B.c("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1,!1),u.b)}return t})
w($,"fhS","e4U",()=>H.d7w("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"fhT","jf",()=>H.d7w("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"fhU","e4V",()=>B.c("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1,!1))
w($,"fhX","e4Y",()=>B.c("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1,!1))
w($,"fi_","ddq",()=>{var v,u="kr",t=x.N
t=B.it($.dd3(),t,t)
t.l(0,"us$","USD")
t.l(0,"bucks","dollar")
t.l(0,"us dollars","USD")
t.l(0,"francs","CHF")
t.l(0,"swiss francs","CHF")
t.l(0,"kroner",u)
t.l(0,"kronor",u)
t.l(0,"krona",u)
t.l(0,"krone",u)
t.l(0,"koruna","CZK")
t.l(0,"rupee","INR")
t.l(0,"rupees","INR")
t.l(0,"shekels","ILS")
t.l(0,"liras","TRY")
t.l(0,"quid","GBP")
t.l(0,"british pounds","GBP")
t.l(0,"pounds sterling","GBP")
v=x.s
t.A(0,E.dC("USD",B.d(["american"],v),F.em,C.bu))
t.A(0,E.dC("AUD",B.d(["australian","aussie"],v),F.em,C.bu))
t.A(0,E.dC("CAD",B.d(["canadian"],v),F.em,C.bu))
t.A(0,E.dC("HKD",B.d(["hong kong"],v),F.em,C.bu))
t.A(0,E.dC("NZD",B.d(["new zealand","kiwi"],v),F.em,C.bu))
t.A(0,E.dC("SGD",B.d(["singapore"],v),F.em,C.bu))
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
t.l(0,"euro","EUR")
t.l(0,"euros","EUR")
t.l(0,"\u20ac","EUR")
return t})})()};
(a=>{a["D6RiwETwTjHQ3i7BQdd+oqEbR7A="]=a.current})($__dart_deferred_initializers__);