((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,E,A={
Ml(d){var w
switch(d){case"premier":w=1
break
case"dernier jour":w=31
break
default:w=B.b4(B.C(d,"_",""),null)
break}return w!=null&&w>=1&&w<=31?w:null},
pZ(d,e,f){var w=B.ac(B.al(d,e+1,0,0,0,0,0))
return B.al(d,e,f>w?w:f,0,0,0,0)},
dlT(d,e){var w=A.pZ(B.L(d),B.V(d),e)
return w.dF(d)?A.pZ(B.L(d),B.V(d)+1,e):w},
dnw(d,e){var w,v,u,t=B.c("(?<![^ ])(?:"+(y.d+$.d_B()+"(?: (?:de )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.al(B.as(w,null),12,31,0,0,0,0)}v=C.kN.h(0,w[1])
v.toString
w=w[2]
u=B.b4(w==null?"":w,null)
if(u==null)u=v<B.V(e)?B.L(e)+1:B.L(e)
return B.al(u,v+1,0,0,0,0,0)},
epi(d,e){var w,v,u,t,s=B.al(B.L(e),B.V(e),B.ac(e),0,0,0,0)
A.ely(d,s)
w=new A.cJ7(s)
v=new A.cJv()
u=new A.cJu(d)
u.$2("a (?:demain|plus tard|bientot|tout a heure)",new A.cJ8())
u.$2("(?:de |depuis )?avant_hier(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cJ9(v))
u.$2("(?:de |depuis )?hier(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?|la veille",new A.cJa(v))
u.$2("(?:pour )?apres_demain(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cJl(v))
u.$2("(?:de |des |depuis )?aujourd_hui(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?|(?:de )?(?:ce (?:matin|midi|soir|jour)|cet apres_midi|cette (?:nuit|apres_midi))|tout de suite|a instant|(?:il y a |ya )(?:peu|un (?:instant|moment))|autre jour|(?:il y a |ya )quelques jours|ce week end|ce week-end|ce weekend",new A.cJn(v))
u.$2("(?:le|au|en|dans la|a) (?:matin|soir|soiree|matinee|apres_midi|midi|journee)(?! (?:au|a))",new A.cJo())
u.$2("(?:pour )?demain(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cJp(v))
u.$2("(?:il y a |ya |y a |ca fait )(?:environ |bien |deja )?(un|une|\\d{1,3}) (jours?|semaines?|mois)",new A.cJq(v,w,s))
u.$2("(?:le |du )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) de la semaine (?:dernier|derniere|passe|passe_v|passee)|(?:la |de la )?semaine (?:dernier|derniere|passe|passe_v|passee) ,? ?(?:le )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)",new A.cJr(v,s))
u.$2("(?:de )?la semaine (?:dernier|derniere|passe|passe_v|passee)",new A.cJs(v))
u.$2("(?:le |du |ce )?(?:week-end|week end|weekend|wk) (?:dernier|derniere|passe|passe_v|passee)",new A.cJt(v,s))
u.$2("(?:le |pour )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (?:prochain|qui vient|de la semaine prochaine)",new A.cJb(s,v))
u.$2("(?:pour )?la semaine prochaine",new A.cJc(v))
u.$2("(?:pour )?le mois prochain|ce mois(?: ci)?",new A.cJd(v))
t=$.d_B()
u.$2("(?:le |du |de |au )?(?:(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) )?(?:le )?(\\d{1,2}_?|premier|dernier jour) "+t+"(?: (20\\d\\d))?",new A.cJe(s,v,w))
u.$2(y.d+t+" )?20\\d\\d",new A.cJf())
if(!E.b.B(d.a,new A.cJg())){u.$2("(?:du |le )?mois (?:dernier|derniere|passe|passe_v|passee)",new A.cJh(v,w,s))
u.$2("(?<!depuis |jusqu |jusqu en )(?:(?:au |a la |en )?(debut|mi|milieu|fin)(?: du mois)? (?:de )?|en |au mois de |de |du mois de )"+t,new A.cJi(s,v,w))}u.$2("(?:dans|d ici|ici) (un|une|\\d{1,2}) (jours?|semaines?)",new A.cJj(v))
u.$2("(?:(?:le|de|du|ce|depuis) )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(?: (?:dernier|derniere|passe|passe_v|passee))?(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cJk(s,v))
u.$2("(?:le|du) (\\d{1,2}_?|premier(?= (?:du mois|$)))(?: du mois)?(?! (?:percent|c|est|etait|etaient|sont|pas|plus|moins|x|mois|ans)(?= |$))",new A.cJm(d,s,v,w))},
ely(d,e){var w,v,u=new A.cAW(e),t=new A.cAR(d),s=new A.cAN(u,e)
t.$2("(?:(?:c est |c etait |est |n est |ce n est )?pas (?:un |une |en )?(?:(?:depense |paiement |operation )?(?:recurrente?|fixe|mensuel(?:le)?|abonnement|regulier)|tous les mois|chaque mois))|(?:c est |c etait )?(?:juste|seulement|que|uniquement) (?:pour )?(?:une (?:seule )?fois|cette fois(?: ci)?|ce mois(?: ci)?)(?! par)|une seule fois|(?:c est |c etait )?(?:une depense |un paiement |un achat )?(?:ponctuel(?:le)?|unique|exceptionnel(?:le)?)",new A.czI())
w=$.d_B()
t.$2("(?:(?:une fois )?(?:chaque mois|tous les mois|par mois|au mois)|mensuel(?:le|lement|s|les)?|mensualite)(?: ,)?(?: (?:toujours|a partir|des))? (?:le |du |au )(\\d{1,2}_?|premier|dernier jour)(?! (?:euros|"+w+"))",new A.czJ(s))
t.$2("(?:preleve(?:e|s)? |paye |toujours )?(?:(?:tous |toutes )?(?:le |les |au )(\\d{1,2}_?|premier|dernier jour) (?:de chaque mois|du mois(?! (?:dernier|derniere|passe|passe_v|passee))|de mois|tous les mois|chaque mois|mensuellement|par mois)|chaque (\\d{1,2}_?|premier|dernier jour) du mois)",new A.czK(s))
t.$2("(?:a la |en |a |chaque |tous les |toutes les )(?:fins?) (?:de |du |de chaque )mois|(?:en )?fin de chaque mois",new A.czL(s))
t.$2("(?:au |en |chaque |tous les )(?:debuts?) (?:de |du |de chaque )mois",new A.czM(s))
t.$2("tous les (\\d{1,2}) mois (?:le )(\\d{1,2}_?|premier|dernier jour)",new A.czN(s))
s=new A.cBb(e,u)
t.$2("(?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)(?: ,)? (?:le |en |au )?(?:(\\d{1,2}_?|premier|dernier jour) )?"+w,new A.czP(s))
t.$2("(?:le |en )?(?:(\\d{1,2}_?|premier|dernier jour) )?"+w+"(?: ,)? (?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)",new A.czQ(s))
t.$2("(?:chaque|tous les) (\\d{1,2}_?|premier|dernier jour) "+w,new A.czR(s))
s=new A.cB5(e)
t.$2("(?:toutes les (\\d{1,2}) semaines ,? ?(?:le )|(?:chaque|toutes les) semaines? ,? ?(?:le )|par semaine ,? ?(?:le )|hebdomadaire(?:ment)? (?:le )|tous les |les |chaque )(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)s?",new A.czS(u,s))
t.$2("un (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) sur (2|deux)",new A.czT(u,s))
t.$2("(?:tous|toutes) les (\\d{1,2}) (jours|semaines|mois|ans)",new A.czU(u))
C.dO7.aQ(0,new A.czV(t,u))
t.$2("% (?:, )?(?:(?:toujours|a partir|des|preleve) )*(?:le |du |au )(\\d{1,2}_?|premier|dernier jour)(?! (?:"+w+"|percent))",new A.czW(u,e))
t.$2("%(?: (?:, |et |c |est )*%)+",new A.czX())
v="((?:a partir|des|a compter|en commencant|ca commence|commence)(?: (?:du|de|d|en|le|au))?(?: mois)?(?: (?:de|d))? (?:(demain)|(?:(?:debut )?|(\\d{1,2}_?|premier|dernier jour) )"+w+"(?: (20\\d\\d))?|(?:mois prochain|prochain mois)))"
u=new A.cB_(e,u)
s=new A.cB8()
t.$2("%(?: (?!jusqu)[^ %]+){0,4}? "+v,new A.czY(u,s))
t.$2(v+"(?: [^ %]+){0,4}? %",new A.cA_(s,u))
u=new A.cAI()
t.$2("% (?:, )?(?:jusqu(?:e|en|a| (?:a|en|au))?|se termine en|finit en|s arrete en|fin en)(?: (?:a|au|en))?(?: la)?(?: fin(?: du mois)?)?(?: de)? (?:"+E.c.F(w,"(","(?:")+"(?: (?:de )?20\\d\\d)?|20\\d\\d)",new A.cA0(u,e))
t.$2("% (?:, )?(?:pendant|pour|sur) (\\d{1,2}) (mois|ans|semaines)",new A.cA1(e,u))},
cJ7:function cJ7(d){this.a=d},
cJv:function cJv(){},
cJu:function cJu(d){this.a=d},
cJ8:function cJ8(){},
cJ9:function cJ9(d){this.a=d},
cJa:function cJa(d){this.a=d},
cJl:function cJl(d){this.a=d},
cJn:function cJn(d){this.a=d},
cJo:function cJo(){},
cJp:function cJp(d){this.a=d},
cJq:function cJq(d,e,f){this.a=d
this.b=e
this.c=f},
cJr:function cJr(d,e){this.a=d
this.b=e},
cJs:function cJs(d){this.a=d},
cJt:function cJt(d,e){this.a=d
this.b=e},
cJb:function cJb(d,e){this.a=d
this.b=e},
cJc:function cJc(d){this.a=d},
cJd:function cJd(d){this.a=d},
cJe:function cJe(d,e,f){this.a=d
this.b=e
this.c=f},
cJf:function cJf(){},
cJg:function cJg(){},
cJh:function cJh(d,e,f){this.a=d
this.b=e
this.c=f},
cJi:function cJi(d,e,f){this.a=d
this.b=e
this.c=f},
cJj:function cJj(d){this.a=d},
cJk:function cJk(d,e){this.a=d
this.b=e},
cJm:function cJm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cAW:function cAW(d){this.a=d},
cAR:function cAR(d){this.a=d},
cAN:function cAN(d,e){this.a=d
this.b=e},
czI:function czI(){},
czJ:function czJ(d){this.a=d},
czK:function czK(d){this.a=d},
czL:function czL(d){this.a=d},
czM:function czM(d){this.a=d},
czN:function czN(d){this.a=d},
cBb:function cBb(d,e){this.a=d
this.b=e},
czP:function czP(d){this.a=d},
czQ:function czQ(d){this.a=d},
czR:function czR(d){this.a=d},
cB5:function cB5(d){this.a=d},
czS:function czS(d,e){this.a=d
this.b=e},
czT:function czT(d,e){this.a=d
this.b=e},
czU:function czU(d){this.a=d},
czV:function czV(d,e){this.a=d
this.b=e},
czc:function czc(d,e){this.a=d
this.b=e},
czW:function czW(d,e){this.a=d
this.b=e},
czX:function czX(){},
cza:function cza(){},
czb:function czb(){},
cB_:function cB_(d,e){this.a=d
this.b=e},
cB8:function cB8(){},
czY:function czY(d,e){this.a=d
this.b=e},
cA_:function cA_(d,e){this.a=d
this.b=e},
cAI:function cAI(){},
cA0:function cA0(d,e){this.a=d
this.b=e},
cA1:function cA1(d,e){this.a=d
this.b=e},
eq(d){return B.c(B.aq(d,B.c("\\[(?:\\\\.|[^\\]])*\\]|'",!0,!1,!1),new A.cyT(),null),!1,!1,!1)},
e7G(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=F.dO("et puis ensuite apres aussi mais"),c3=F.dO("en de du des pour avec a au aux depuis sans chez dans sur"),c4=F.dO("pour a etait etaient est sont fait faisait coute coutait coutaient valait vaut depense paye total environ presque juste seulement ca eu regle_v laisse_v claque"),c5=F.dO("le la les un une des mon ma mes l"),c6=F.dO("j je on nous ensuite puis autre"),c7=B.c("(?:jusqu|jusque|se termine|finit|s arrete)(?: .*)?$",!0,!1,!1),c8=$.e39(),c9=B.x($.e37(),x.a)
E.b.C(c9,$.e3e())
c9.push(new B.b(A.eq("(?<=^|\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:pardon|d\xe9sol\xe9e?|plut\xf4t|en\\s+fait|finalement)\\W*$"),new A.aMG()))
c9.push(new B.b(A.eq("(?:(?<![a-z\xe0-\xff\u0153'\u2019])(?:et\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)?(?<![a-z\xe0-\xff\u0153'\u2019])(?:me|m'|nous)\\s*(?:rend|rembourse|doit|paie|paye|donne|a\\s+(?:rendu|rembours\xe9|pay\xe9|donn\xe9))\\s+(?:la\\s+)?moiti\xe9(?![a-z\xe0-\xff\u0153])(?!.*\\d)"),new A.aMH()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:change|remplace|remplacer|changer|corrige)\\s+(?:le\\s+|la\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:en|par|pour)\\s+(?:le\\s+|la\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\W*$"),new A.aMI()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])ma\\s+part[\\s,:]+(?=\\d)"),new A.aMT()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:sur|dans)\\s+(?:ces|les)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?=\\d)"),new A.aN3()))
c9.push(new B.b(A.eq("^(?:non\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)[\\s,]+non[\\s,]+(?:\xe7a\\s+)?(?:c'est|c'\xe9tait)\\s+(?!moi)[^\\d]+\\s+qui\\s+(?:a|l'a|avait)\\s+(?:pay\xe9|r\xe9gl\xe9)\\W*$"),new A.aN4()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+\xe9tait|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+|\\d+)[\\s,]+(?:et\\s+|donc\\s+)*(?:on\\s+(?:a\\s+)?|nous\\s+(?:avons\\s+)?)(?:tout\\s+)?(?:partag\xe9e?|partage|divis\xe9|divise|partageons|split\\w*)(?![a-z\xe0-\xff\u0153])"),new A.aN5()))
c9.push(new B.b(A.eq("(?<=[a-z\xe0-\xff\u0153]\\s)(?:deux|trois|quatre|cinq|six|[2-9])\\s+(?=(?:billets|places|entr\xe9es|tickets)\\s+(?:pour\\s+)?\\d)"),new A.aN6()))
c9.push(new B.b(A.eq("[\\s,]*(?<![a-z\xe0-\xff\u0153'\u2019])(?:que\\s+)?je\\s+(?:regarde|v\xe9rifie|cherche|relis)(?:\\s+(?:le|la|sur\\s+le|sur\\s+la|mon|ma)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+)?(?=[\\s,]+(?:c'est|c'\xe9tait|\xe7a\\s+fait)?\\s*\\d)"),new A.aN7()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:un|une|deux|trois|quatre|\\d)\\s+(?:paires?|paquets?|bo\xeetes?|pi\xe8ces?|bouteilles?)[\\s,]+(?:donc|alors|soit)\\s+(?=\\d)"),new A.aN8()))
c9.push(new B.b(A.eq("(?<=(?:c'\xe9tait|c'est|\xe9tait|co\xfbt\xe9|fait)\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:et\\s+)?pas\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aN9()))
c9.push(new B.b(A.eq("[\\s,]+(?:mais|puis|et|sauf\\s+que)\\s+(?:apr\xe8s\\s+|finalement\\s+)?je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|retourn\xe9e?s?|ramen\xe9e?s?|renvoy\xe9e?s?)\\W*$"),new A.aMJ()))
c9.push(new B.b(A.eq("^\\W*(?:(?:en\\s+fait|finalement|mais|non)\\W+)*je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|retourn\xe9e?s?|ramen\xe9e?s?|renvoy\xe9e?s?)\\W*$"),new A.aMK()))
c9.push(new B.b(A.eq("(?<=(?:^|\\s)(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)c'\xe9tait\\s+(?=([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$)"),new A.aML()))
c9.push(new B.b(A.eq("(?<=^(?:non\\W+)?(?:en fait\\W+)?(?!(?:non|en|fait|et|mais|\xe7a|ca|euh|bon|oui|ah|puis|donc|hier|l\xe0)\\s)[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)c'\xe9tait\\s+(?=([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$)"),new A.aMM()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])dont\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:de|en)\\s+cadeaux?(?![a-z\xe0-\xff\u0153])"),new A.aMN()))
c9.push(new B.b(A.eq("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:\xe0\\s+l'|l')?aller[\\s,]+(?:et\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:au\\s+|le\\s+)?retour(?![a-z\xe0-\xff\u0153])"),new A.aMO()))
c9.push(new B.b(A.eq("(?:^\\W*|(?<![a-z\xe0-\xff\u0153'\u2019]))(?:et\\s+)(?:encore\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:pour\\s+(?:rentrer|revenir|le\\s+retour)|au\\s+retour)\\W*$"),new A.aMP()))
c9.push(new B.b(A.eq("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:par\\s+(?:personne|t\xeate)|chacune?)[\\s,]+(?:et\\s+)?(?:on\\s+(?:\xe9tait|est|\xe9taient)|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?(deux|trois|quatre|cinq|six|\\d)(?![a-z\xe0-\xff\u0153])"),new A.aMQ()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+\xe9tait|nous\\s+\xe9tions)\\s+[a-z\\d]+[\\s,]+(?:donc|alors|du\\s+coup)\\s+(?=\\d)"),new A.aMR()))
c9.push(new B.b(A.eq("^\\W*(?:non[\\s,]+)?(?:\xe7a\\s+|mets-le\\s+)?(?:pas\\s+)?(?:dans|en)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+(?:non[\\s,]+)?(?:mais\\s+|plut\xf4t\\s+)?(?=(?:dans|en)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+\\W*$)"),new A.aMS()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:non[\\s,]+)?(?:efface|supprime|enl\xe8ve|annule|oublie)\\s+(?:tout\\s+)?\xe7a[\\s,.]+(?:et\\s+)?(?:(?:mets|note|ajoute)\\s+)?(?:plut\xf4t\\s+)?(?=(?!(?:et|de|du|des|en|\xe0|au|pour|avec|plus|moins|c'\xe9tait)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153][a-z\xe0-\xff\u0153'-]*(?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,3}\\s+\\d|c'\xe9tait\\s+\\d)"),new A.aMU()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:efface|supprime|enl\xe8ve|retire)\\s+(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&-]+(?=\\s+(?!(?:et|de|du|des|en|\xe0|au|pour|qui|avec|a|plus|moins|\xe9tait|\xe9tait|chez|par|c)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153-]{3,}(?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,2}\\s+\\d)"),new A.aMV()))
c9.push(new B.b(A.eq("[\\s,]*(?:et\\s+)?(?<![a-z\xe0-\xff\u0153'\u2019])(?:mets|note)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:pour|\xe0)\\s+(?:le\\s+|la\\s+|l')?([a-z\xe0-\xff\u0153&-]+)\\W*$"),new A.aMW()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:mets|note|ajoute|compte)(?:[- ](?:le|la|\xe7a))?\\s+(?:2|deux)\\s+fois(?![a-z\xe0-\xff\u0153])"),new A.aMX()))
c9.push(new B.b(A.eq("[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:me|m'a)\\s*(?:doit|rend|rendu|rembourse|rembours\xe9|donne|donn\xe9)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:l\xe0[- ]dessus|dessus|sur\\s+\xe7a|de\\s+\xe7a)(?![a-z\xe0-\xff\u0153])"),new A.aMY()))
c9.push(new B.b(A.eq("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+ou\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:mets|disons|plut\xf4t|on\\s+va\\s+dire|allez)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aMZ()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])entre\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+et\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:mets|disons|on\\s+va\\s+dire)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aN_()))
c9.push(new B.b(A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:avant|(?:qui\\s+)?(?:co\xfbtaient|co\xfbtait|valait|valaient)|(?:qui\\s+)?(?:\xe9tait|\xe9taient)\\s+\xe0|sold\xe9e?s?\\s+de)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:et\\s+)?(?:maintenant|\xe0|pour|je\\s+l['ea]s?\\s*(?:ai\\s+)?(?:eue?s?|pay\xe9e?s?|prise?s?)(?:\\s+(?:\xe0|pour))?|pay\xe9e?s?|finalement)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aN0()))
c9.push(new B.b(A.eq("^(.*[a-z\xe0-\xff]{3,}.*\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+au\\s+lieu\\s+de\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aN1()))
c9.push(new B.b(A.eq("^((?:.*?\\s)?(?:chez|\xe0)\\s+|\\W*)([a-z\xe0-\xff&]+)\\s+et\\s+(?:chez\\s+)?(?:le\\s+|la\\s+)?([a-z\xe0-\xff&]+)[\\s,]+(?:pour\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+et\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aN2()))
w=A.eq("[\\s,.]*(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et\\s+)?(?:avec|ajoute|mets|rajoute|\xe9cris)\\s+(?:une\\s+|la\\s+|en\\s+|comme\\s+)?)?(?:note|commentaire|remarque)(?:\\s*:|\\s+(?:qui\\s+dit|disant))?\\s+(?!(?:le|la|\xe7a|moi|que|pas|\\d)(?![a-z\xe0-\xff\u0153]))(.+)$")
v=A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:une\\s+|la\\s+|en\\s+)notes?(?![a-z\xe0-\xff\u0153])")
u=A.eq("(?<=\\d(?:\\s*\u20ac|\\s+euros?)?)[\\s,.]+(?:(?:et|mais|ah|oh|zut|oups)\\s+)*(?=(?:je\\s+me\\s+suis\\s+tromp\xe9e?|je\\s+corrige|correction)[\\s,]+(?:c'\xe9tait|c'est|\xe7a\\s+fait)?\\s*\\d)")
t=A.eq("(?:^|[\\s,.]+)(?:et\\s+|donc\\s+|soit\\s+)?(?:(?:au\\s+|en\\s+)?total|en\\s+tout|(?:\xe7a|ce\\s+qui)\\s+(?:fait|faisait)|soit)(?:\\s+(?:au\\s+total|en\\s+tout|fait|c'est|de|un\\s+total\\s+de))*[\\s,:]+([\u20ac$]?\\d[\\d.,]*)(?:\\s*\u20ac|\\s+euros?)?(?:\\s+(?:au\\s+total|en\\s+tout|le\\s+tout))?\\W*$")
s=B.c("(?<![^ ])(?:(?:a |en |pour )?\\$?\\d+ (?:trucs|minutes?|min|heures?|kilometres?|km|kilos?|kg|grammes?|g|litres?|l|cl|ml|nuits?|degres|centimetres?|cm|metres?|gigas?|go|calories|pas|points|arrets|etages?|bornes)(?: (?:de|du|en))?|\\$?\\d+ percent(?: (?:de )?(?:reduction|remise|rabais|pourboire))?|(?<!entre |par |en )(?:on (?:etait|est) |pour |avec |a )?\\d{1,2} (?:personnes|amis|amies|adultes|collegues|potes|copains|copines|invites|convives|enfants(?= .*\\d)))(?![^ ])",!0,!1,!1)
r=x.X
q=B.d([B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:a|pour|de|,) )?(\\$?\\d+) (?:chacune?|chaque|piece|unite|la piece|par personne|par tete|la place|le billet))(?![^ ])",!0,!1,!1),B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,3}?)a (\\$?\\d+))(?![^ ])",!0,!1,!1),B.c("(?<![^ ])(?:(\\d{1,2}) (?:x|fois) (\\$?\\d+)(?! (?:en|de|pour|sans)))(?![^ ])",!0,!1,!1)],r)
p=B.c("(?<![^ ])(?:(?:ligne|numero|porte|quai|iphone|ipad|ps|playstation|galaxy|pixel|chambre|salle|bus|tram|metro|rer|terminal|vol|episode|saison|partie|tome|volume|chapitre|version|windows|table|route|sortie|pompe|taille|niveau|formule|etage|caisse|cours|formation|channel|peugeot) (\\d{1,4}))(?![^ ])",!0,!1,!1)
o=B.c("(?!)",!0,!1,!1)
n=B.d([B.c("(?<![^ ])(?:(?:(?:et )?(?:(?:(?:(?:tu peux|peux tu|je veux|je voudrais|j aimerais|il me faut|s il te plait|et|aussi|puis|maintenant) )*)(?:cree(?:r|s|z)?(?: moi)?|fais(?: moi)?|faire|ajoute(?:r|s|z)?(?: moi)?|rajoute(?:r)?|ouvre|ouvrir|nouvelle|veux|voudrais|mets(?: moi)?)|en|a|avec|comme|dans|(?:mets|range|note|classe)(?: le| la| ca| les)? dans) )*(?:(?:une|la|autre|ma) )?(?:nouvelle categorie|categorie (?:nouvelle|a part|distincte|separee|dediee))(?: (?:pour (?:ca|cela))(?= |$))?(?: (?:appelee?|nommee?|qui s appelle|qui s appelerait|du nom de|avec le nom|intitulee|pour|de|:|,|et appelle la|et nomme la|elle s appelle))*(?: ((?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?: (?:(?:et|de|du|des|&) (?:la |les )?)?(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.c("(?<![^ ])(?:(?:et )?(?:(?:(?:tu peux|peux tu|je veux|je voudrais|j aimerais|il me faut|s il te plait|et|aussi|puis|maintenant) )*)(?:cree(?:r|s|z)?(?: moi)?|fais(?: moi)?|faire|ajoute(?:r|s|z)?(?: moi)?|rajoute(?:r)?|ouvre|ouvrir|nouvelle|veux|voudrais|mets(?: moi)?) (?:(?:une|la|autre|ma) )?categorie(?: (?:appelee?|nommee?|qui s appelle|qui s appelerait|du nom de|avec le nom|intitulee|pour|de|:|,|et appelle la|et nomme la|elle s appelle))*(?: ((?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?: (?:(?:et|de|du|des|&) (?:la |les )?)?(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.c("(?<![^ ])(?:(?:en |dans |avec |comme )?une categorie (?:appelee?|nommee?|qui s appelle|qui s appelerait|du nom de|avec le nom|intitulee|pour|de|:|,|et appelle la|et nomme la|elle s appelle) ((?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?: (?:(?:et|de|du|des|&) (?:la |les )?)?(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],r)
r=B.d([B.c("(?<![^ ])(?:(?:(?:mets|range|note|change|passe|classe)(?: le| la| les| ca| moi)? )?(?:(?:en|dans|a|comme|pour|de) )?(?:(?:la|une) )?categorie (?:est |c est |serait |devrait etre |a |en |de |, )?((?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?: (?:(?:et|de|du|des|&) (?:la |les )?)?(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )(?!(?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:pour|et|avec|puis|a|en|dans|mets|le|la|les|ca|cela|s|il|te|plait|stp|aussi|ou|euh|parce|si|que|qui|peux|je|c|est|etait|de|autre|encore|mauvaise|bonne|fausse|merci|plutot|pas|non|y|maintenant|j|hier|nouvelle|une|un|tout|tous|du|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],r)
m=B.c("(?:pour (?:ca|cela)|et mets(?: le| la| ca)? (?:dedans|la_|y)|s il te plait|stp)(?= |$)",!0,!1,!1)
l=B.c("(?: |^)(?:et|aussi|puis|[.,]) ?>|>(?:et |aussi |je |j |tu |peux |cree|fais|ajoute|il me|s il |nouvelle |une )",!0,!1,!1)
k=B.c("(?<![^ ])(?:(?:(?:, |\\. |ah |oh |oups |euh |mais |attends |bon |zut |mince |merde )*)(?:non(?! (?:plus|recurrent))|nan|pardon|desolee?|enfin non|je veux dire|je voulais dire|je dis|plutot(?= \\$?\\d)|je me suis trompee?|je me trompe|me suis trompee?|je corrige|correction|rectification|erreur|c est faux|c est pas (?:ca|bon|juste|correct)|c etait pas (?:ca|bon)|n importe quoi|(?:que )?dis je)(?: (?:non|nan|pardon|je veux dire|je voulais dire|je dis|attends|, |c est pas ca|enfin|euh|zut|mince|merde|oups))*)(?![^ ])",!0,!1,!1)
j=B.c("(?<![^ ])(?:(?:attends?|attendez|une (?:minute|seconde)|un (?:moment|instant)|voyons(?: voir)?|laisse_? moi (?:voir|reflechir)|laisse moi (?:voir|reflechir)|en fait|en realite|finalement|enfin|ah si)(?: (?:,|attends|euh|voyons|bon))*)(?![^ ])",!0,!1,!1)
i=B.c("(?<![^ ])(?:(?:, )?(?:mais )?(?:(?:c |ce |ca )?(?:n )?(?:etait|est|sont|etais)? ?pas(?: (?:au|a|aux|chez|en|dans|de|du|des|le|la|les|un|une)(?= ))?) (?:(?:au|chez|en|le|la|de|du|les|un|une) )*([a-z][^ ]*)(?: (?:,|mais|plutot|c|etait|est|au|chez|a|en|dans|le|la|du|de|un|une))*)(?![^ ])",!0,!1,!1)
h=B.aO(["especes","liquide","cash","paypal","pay pal","compte courant","compte epargne","livret a","carte de credit","argent liquide"],x.N)
g=A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:de|du|depuis|avec|par|via|sur|en)\\s+(?:le\\s+|la\\s+|mon\\s+|ma\\s+)?(paypal|revolut|lydia|sumeria|n26|bnp(?:\\s+paribas)?|soci\xe9t\xe9 g\xe9n\xe9rale|cr\xe9dit agricole|cr\xe9dit mutuel|lcl|banque postale|boursorama|boursobank|fortuneo|hello bank|monabanq|nickel|wise|vivid|bunq|klarna|apple pay|google pay|twint|payconiq|wero|paylib|tirelire|portefeuille|livret(?:\\s+[a-z](?![a-z\xe0-\xff\u0153]))?|(?:compte|carte)\\s+(?!de|du|et|\xe0|en|avec|par|pour|courant|bancaire|bleue|chez)[a-z\xe0-\xff]{3,})(?![a-z\xe0-\xff\u0153])")
f=$.e38()
e=$.e3d()
d=B.c("(?<![a-z])(?:\\$?\\d+ (?:de(?: la part de)? |du |des )(?:mon |ma |mes |le |la |les |un |une )*(?:mere|pere|maman|papa|mamie|papy|papi|mamy|grand mere|grand-mere|grand pere|grand-pere|grands parents|grands-parents|parents|tante|tonton|oncle|soeur|frere|femme|mari|copain|copine|conjoint|conjointe|belle mere|belle-mere|beau pere|beau-pere|fils|fille|cousin|cousine|patron|patronne|chef|cheffe|ami|amie|voisin|voisine|collegue|client|cliente|locataire|impots|employeur|boite|caf|secu|securite sociale|mutuelle)|(?:de(?: la part de)? |du |des )(?:mon |ma |mes |le |la |les )*(?:mere|pere|maman|papa|mamie|papy|papi|mamy|grand mere|grand-mere|grand pere|grand-pere|grands parents|grands-parents|parents|tante|tonton|oncle|soeur|frere|femme|mari|copain|copine|conjoint|conjointe|belle mere|belle-mere|beau pere|beau-pere|fils|fille|cousin|cousine|patron|patronne|chef|cheffe|ami|amie|voisin|voisine|collegue|client|cliente|locataire|impots|employeur|boite|caf|secu|securite sociale|mutuelle) \\$?\\d+)(?![a-z])",!0,!1,!1)
a0=B.c("(?<![a-z])(?:(?:m|nous) (?:a |ont )(?:paye|payee|payes|vire|verse)|(?:suis|ai) (?:ete )?payee?|touche (?:ma |mon )?(?:paie|paye|salaire)?|^paye (?=\\$?\\d+ (?:$|%))|encaisse)(?![a-z])",!0,!1,!1)
a1=B.c("(?<![a-z])(?:failli (?:acheter|prendre|payer|depenser)|(?:j |on )?(?:allais|allait) (?:acheter|prendre|payer)|(?:n )?(?:ai|a|avons) (?:rien|pas) (?:achete|depense|paye|pris)|au lieu de payer|(?:avant|normalement|d habitude|habitude) (?:ca )?(?:coutait|coute|c etait)|coutait|coutaient|aurait coute|aurais paye)(?![a-z])",!0,!1,!1)
a2=B.c("(?<![a-z])(?:pourboires?|tip)(?![a-z])",!0,!1,!1)
a3=$.dbx()
a4=B.c("(?<![a-z])(?:retire|retire_v|retirer|retrait|retraits|repris(?= .*@)|distributeur|dab|bancomat|postomat|guichet|tire(?= \\$?\\d)|sorti (?=.*(?:distributeur|dab|especes|liquide|@)))(?![a-z])",!0,!1,!1)
a5=B.c("(?<![a-z])(?:depose|deposee?s?|deposer|depot|remis a la banque)(?![a-z])",!0,!1,!1)
a6=B.c("(?<![a-z])(?:recharge|recharge_v|recharger|rechargement|charge|alimente|alimenter)(?![a-z])",!0,!1,!1)
a7=B.c("(?<![a-z])(?:passe|passe_v|passer|vire|virer|virement|transfere|transferer|transfert|bouge|bouger|deplace|deplacer|bascule|basculer|envoie|envoye|envoyer|mets|mis|mettre|verse|verser|versement|met|change|change_v|garde|garder|economise|economiser|epargne_v|epargner|epargne|place|place_v|placer|investi|investir|ajoute|retire|retire_v|retirer|retrait|sorti|sors|sortir|pris|prends|prendre|remis|remettre|repris|reprends|glisse|transvase|depose)(?![a-z])",!0,!1,!1)
a8=B.c("(?<![a-z])(?:economise|economiser|epargne_v|epargne|epargner|mis de cote|mets de cote|mettre de cote|garde de cote|de cote)(?![a-z])",!0,!1,!1)
a9=B.c("(?:^| )(?:(?:un |une )?autres?(?= \\$?\\d)|encore (?=\\$?\\d)|encore une fois|a nouveau|de nouveau|la meme chose|le meme|la meme|pareil(?: \\^)?|meme chose|rebelote)(?= |$|(?<= ))",!0,!1,!1)
b0=B.c("(?:^| )(?:les deux|tous|toutes|tout|le tout)(?: (?:c|c est|etait|etaient|est|sont|ont ete|paye|payes|payee|payees|regle_v|achete|achetes|en|avec|par|de|du|sur|le|la|mon|ma))* [\\^@%](?= |$)",!0,!1,!1)
b1=B.c("^(?:(?:et|mais|ah|dis|alors|donc|euh|au fait) )*(?:(?:c est|c etait|ca c est|ca c etait|ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_) (?:(?:etait|est|a|fait|faisait|coute) )*(?:\\^|@|%|!|hier|en @|avec @|par @|un cadeau|une depense|un revenu|une rentree|pour|pas|plutot|paye|chez|dans|du|de|des|en|mensuel|exact) ?|(?:c etait|c est|ca fait|ca faisait|ca a coute) \\$?\\d+ (?:$|en fait|pas|et non)|(?:les deux|tous|toutes|tout) (?:\\^|@|c|etait|etaient|est|sont|en|avec|par|de|du|paye|faux|chez|en @|mensuel|ca|sauf)|(?:efface|effacer|supprime|supprimer|enleve|enlever|retire(?! \\$?\\d)|annule|annuler|oublie|laisse tomber|vire(?= (?:le|la|les|ca) )|raye|garde (?:juste|seulement|que|uniquement))(?: (?:le|la|les|ca|moi))? |(?:change|changer|modifie|corrige|mets(?: le| la| les| ca)|range|classe|passe (?:le|la|ca)(?= )|note (?:le|la|ca)|marque (?:le|la|ca))(?: (?:le|la|les|ca|moi))? |(?:paye |on a paye |on l a |on a |a )?(?:partage|partager|divise|diviser|split)(?: |$)|(?:juste |seulement )?(?:la )?moitie |\\$?\\d+ (?:de plus|en plus|de moins|en moins) $|(?:plus|moins) \\$?\\d+ $|(?:rajoute|ajoute|enleve|retire) \\$?\\d+ (?:$|de plus|de moins)|(?:dont|dedans|la_ dedans|la_ dessus|dessus|sur ca|parmi) |\\$?\\d+ (?:dedans|la_ dessus|c etait (?:pour|du|de|des)|etaient (?:pour|du|de|des)|de ca)|(?:le|la|celui|celle|autre) ?(?:premiere?|deuxieme|seconde?|troisieme|derniere?|autre|avant dernier)?(?<=\\S) (?:c(?= )|etait|est|a coute|en|avec|\\^|@))",!0,!1,!1)
b2=F.dO("de du des efface supprime enleve retire annule change corrige modifie mets range en par avec pour garde juste seulement que qu a au le la les ne n pas oublie moins sauf tout tous toutes deux partage divise paye chez c ce qui")
b3=B.c("^(?:(?:et|mais|bon|alors|donc|aussi|euh|ah|ok|oui|s il te plait|stp|tu peux|peux tu|tu pourrais|pardon|au fait|du coup|du_coup|puis) )+(?=.)",!0,!1,!1)
b4=B.c("(?:^| )(?:les deux|tous(?! les)|toutes(?! les)|le tout|tout(?: ca)?(?: les (?:depenses|achats|operations))?|tous les (?:achats|trucs)|toutes les (?:depenses|operations|choses))(?= |$)",!0,!1,!1)
b5=B.c("(?:^| )(?:(?:efface|effacer|supprime|supprimer|enleve|enlever|retire|retirer|annule|annuler|raye|vire|oublie|laisse tomber|jette)(?: (?:le|la|les|ca|moi))?|(?:ne )?(?:le |la |l |les )?(?:note|compte|mets|ajoute|enregistre)(?: (?:le|la|les|ca))? pas|(?:ca )?compte pas|a (?:supprimer|enlever|effacer)|(?:je |j )?(?:l |les )?(?:ai |avais |est |etait )?deja (?:note_?v?|notee?|mise?|enregistree?|comptee?|la_))(?= |$)",!0,!1,!1)
b6=B.c("^(?:non )?(?:annule(?: (?:ca|tout ca|la (?:suppression|modification|derniere (?:action|modification))))?|reviens(?: en arriere)?|retour(?: en arriere)?|remets(?: (?:le|la|les|ca))?(?: comme avant)?|comme (?:c etait )?avant|(?:ne )?(?:le |la |les |l )?(?:efface|supprime|change|enleve)(?: (?:le|la|les|ca))? pas|recupere(?: (?:le|la|les|ca))?)$",!0,!1,!1)
b7=B.c("^(?:on recommence(?: (?:tout|a zero))?|recommence(?:r)?(?: (?:tout|a zero))?|(?:repars|repartir|on repart) (?:de|a) zero|(?:efface|supprime|enleve|annule|oublie|vide)(?: (?:tout|la liste|tout ca))|tout effacer|tout supprimer|efface tout)$",!0,!1,!1)
b8=B.D(x.g,x.i)
for(b9=C.dQu.gdv(),b9=b9.gH(b9);b9.k();){c0=b9.gv()
c1=c0.a
b8.n(0,B.c("(?:^| )(?:"+(c1==="autre"?"":"(?:le|la|du|au|celui|celle|a|de|des)(?: (?:depense|achat|montant|truc|operation))? ")+")"+c1+"(?: (?:depense|achat|montant|truc|operation|entree|chose))?(?= |$)",!0,!1,!1),c0.b)}b8.n(0,B.c("(?:^| )avant ?-?derniere?(?= |$)",!0,!1,!1),D.ln)
b8.n(0,B.c("(?:^| )autre(?= (?:c|etait|est|en|avec|a|\\^|@)(?= |$)|$)",!0,!1,!1),D.ln)
return new A.a9c(new F.HA(c2,c3,c4,c5,c6),c7,c8,c9,w,v,u,t,s,q,p,o,n,r,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,B.c("(?:^| )(?:celui|celle|ceux|celles|achat|depense|truc|les|le|la) (?:de |a |des )(\\$?\\d+)(?= |$)",!0,!1,!1),B.c("(?:^| )ref (?:(?:en fait|en realite|finalement|aussi|juste|le|la|les|l|n|je|j|ca|c|ce|il|elle|on|ai|a|!) )*(?:etait|etaient|est|sont|ete|coute|coutait|fait|faisait|paye|payee|payes|a \\d|a \\$|pour \\d|pas|avec @|en @)(?= |$)|^(?:change|corrige|mets|modifie|passe|range|marque|remplace|rectifie|classe) ",!0,!1,!1),B.c("(?: |^)(?:sauf|a part|excepte|hormis|a exception de|mais pas)(?: (?:le|la|les|celui|celle|du|de|des|chez))* ([a-z].+)$",!0,!1,!1),B.c("^(?:garde|laisse|laisse_v|conserve|ne garde|note)(?: moi)? (?:juste|seulement|que|uniquement)|^(?:juste|seulement|uniquement) (?!la moitie|ma part)",!0,!1,!1),B.c("^(?:et )?(?:pour )?(?:ref ?)+(?:(?:c est|c etait|c|etait|est) )*(?:aussi|pareil|la meme chose|meme chose|egalement|non plus)$|^(?:aussi|pareil|pareil pour|meme chose pour|egalement) (?:ref ?)+$",!0,!1,!1),B.c("^(?:(?:c est|c etait|ca c est|ca c etait|ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_) (?:(?:est|etait|a|fait|faisait|coute|m|en|pas|plutot|aurait du|devrait etre|devait etre|ete|plus exactement|exactement) )*(?=.)|(?:etait|etaient|est|sont)(?= )|(?:mets|change|corrige|modifie|passe|note|marque|range|classe|augmente|baisse|monte|descends|compte)(?: (?:le|la|les|ca|moi))(?= )|(?:change|corrige|modifie|augmente|baisse) |(?:(?:j ai |je )?(?:paye |juste |seulement |que )*ma part|(?:je |j |on )(?:l |les )(?:ai |a )(?:paye|payee|payes|regle_v|achete|achetee|achetes|pris|prise|fait)|(?:paye|payee|payes|regle_v|achete|achetee|reglee)(?= (?:en @|avec|par|@|\\^|chez|sur @)))|(?:paye|j ai paye|on a paye|regle_v|j ai regle_v|j ai) (?:(?:en|avec|par|sur) @|\\^)|(?:en fait|finalement) (?:c|ca))",!0,!1,!1),B.c("(?<![^ ])(?:ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_|(?:mets|change|corrige|modifie|passe|note|marque|range|classe|augmente|baisse|monte|compte)(?: (?:le|la|les|ca|moi))?|je|j|on|l)(?![^ ])",!0,!1,!1),$.e3c(),A.eq("^\\W*(?:et\\s+)?maintenant(?:\\s+(?:c'est|ce\\s+sont|\xe7a\\s+co\xfbte|je\\s+paie))?(?=\\s+\\d)|(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et|mais|selon|d'apr\xe8s|sur|avec|en|regardant|je\\s+regarde|je\\s+vois|j'ai\\s+vu|je\\s+(?:re)?trouve|j'ai\\s+(?:re)?trouv\xe9)\\s+)*(?:la\\s+|le\\s+|l'|mon\\s+|ma\\s+)(?:total\\s+(?:du\\s+|de\\s+la\\s+))?(?:appli|application|app|site|page|compte|relev\xe9|relev\xe9\\s+de\\s+compte|banque|ticket|ticket\\s+de\\s+caisse|re\xe7u|papier|t\xe9l\xe9phone|facture|caissi\xe8re|caissier|serveuse|serveur|vendeuse|vendeur|patronne|caisse|machine|terminal|carte|pompe|compteur|addition|note|\xe9cran)(?!\\s+(?:de|du|d')\\s*[a-z\xe0-\xff])(?:\\s+(?:me\\s+)?(?:dit|disait|affiche|affichait|indique|indiquait|marque|marquait|montre|a\\s+pris|a\\s+d\xe9bit\xe9|a\\s+affich\xe9|a\\s+dit|je\\s+vois|j'ai\\s+vu|il\\s+y\\s+a|il\\s+y\\s+avait|y\\s+a|c'est\\s+marqu\xe9|c'est\\s+\xe9crit|c'est\\s+not\xe9))?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:\xe0\\s+la\\s+caisse\\s+)?(?:(?:ils|elles|il|elle|on)\\s+)(?:(?:m'|me\\s+|l'|en\\s+)?(?:ont|a)\\s+)(?:pris|d\xe9bit\xe9|compt\xe9|factur\xe9|demand\xe9|pr\xe9lev\xe9|fait\\s+payer)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai|on\\s+a)\\s+\xe9t\xe9\\s+(?:d\xe9bit\xe9|factur\xe9|pr\xe9lev\xe9)e?s?(?:\\s+de)?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:je\\s+crois\\s+que\\s+)?j'ai\\s+(?:dit|fait)\\s+une\\s+(?:b\xeatise|erreur|connerie))(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+)?(?:(?:me\\s+suis|m'\xe9tais)\\s+(?:tromp\xe9e?|plant\xe9e?)|me\\s+trompe|(?:j')?ai\\s+confondu)(?:\\s+(?:de|dans|sur)\\s+(?:le\\s+|la\\s+)?(?:montant|prix|chiffre|somme|num\xe9ro))?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai|j'avais)\\s+(?:mal\\s+(?:lu|vu|dit|not\xe9|retenu|entendu|compris|regard\xe9)|dit\\s+n'importe\\s+quoi)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+)?(?:ne\\s+)?(?:me\\s+(?:souvenais|rappelais)\\s+(?:mal|plus|pas\\s+bien)|savais\\s+plus)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+(?:croyais|pensais)\\s+que\\s+(?:c'\xe9tait|\xe7a\\s+faisait)|je\\s+(?:croyais|pensais))(?:\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?)?(?:[\\s,]+mais)?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+viens\\s+de\\s+(?:v\xe9rifier|regarder|voir)|(?:maintenant\\s+)?(?:que\\s+)?je\\s+(?:v\xe9rifie|regarde)|j'ai\\s+(?:v\xe9rifi\xe9|regard\xe9)|apr\xe8s\\s+v\xe9rification)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:en\\s+r\xe9alit\xe9|en\\s+vrai|au\\s+final|finalement|plus\\s+exactement|exactement|plut\xf4t|presque|oups|zut|mince|mon\\s+erreur|erreur\\s+de\\s+ma\\s+part|au\\s+taux\\s+du\\s+jour|(?:ils\\s+ont|\xe7a\\s+a)\\s+(?:augment\xe9|baiss\xe9)(?:\\s+les\\s+prix)?|(?:le\\s+)?(?:vrai\\s+)?(?:prix|total|montant)(?:\\s+(?:final|exact|r\xe9el))?\\s+(?:\xe9tait|est|c'\xe9tait|c'est|fait|faisait)(?:\\s+de)?|c'est\\s+(?:marqu\xe9|\xe9crit)|(?:l')?\xe9tiquette\\s+(?:dit|disait|indique|affiche)|[a-z\xe0-\xff\u0153&'\u2019-]+\\s+dit\\s+que)(?![a-z\xe0-\xff\u0153])"),A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:pay\xe9\\s+(?:avec|par)|j'ai\\s+donn\xe9|donn\xe9|billet|retir\xe9|retrait|distributeur|bancomat|au\\s+lieu|avant|monnaie|rendu|rends|rembours\xe9e?s?|rembourse|pourboire|moins|plus|de\\s+plus|r\xe9duction|remise|chacune?|chaque|personnes?|minutes?|heures?|vir\xe9|virement|vers\xe9|salaire|paie|pr\xeat\xe9)(?![a-z\xe0-\xff\u0153])|%"),A.eq("^\\W*(?:(?:non|ah|mais|attends|\xe7a|le\\s+pourboire|la\\s+livraison|la\\s+taxe)[\\s,]+)*(?:(?:c'\xe9tait|c'est|\xe9tait|\xe9taient|est|sont)\\s+)?(?:d\xe9j\xe0\\s+)(?:comprise?s?|incluse?s?|dedans|compt\xe9|compt\xe9e)\\W*$"),$.e3b(),$.e3a(),B.c("(?:^| )(?:echange|inverse|intervertis) (?:les (?:2 |deux )?)?(?:montants|prix|sommes)(?= |$)|^(?:(?:c|est|etait|non|,|!+) )*(?:l )?inverse$",!0,!1,!1),B.c("^(?:et )?(?:encore )?(?:un|une|1) (?:autre|deuxieme|second|seconde) (?:a|pour) \\$?\\d+$",!0,!1,!1),B.c("^(?:(?:c.est|c.etait|non|c) )*(?:l.inverse|inverse|le contraire|contraire|dans autre sens|autre sens|a envers)$",!0,!1,!1),B.c("(?:^| )(?:(?:partag\\w*|divis\\w*|split\\w*|repart\\w*|separ\\w*|a partager|a diviser|on (?:etait|est))(?: (?!en @)\\S+){0,3}? (?:entre|en|par|a)(?: les)? (\\d+)|on (?:etait|est) (\\d+)|entre (\\d+)|(?:juste |seulement )?(?:la )?moitie(?: moitie)?|(?:partag\\w*|divis\\w*|split\\w*)(?: (?:avec|en deux)(?: \\S+){0,2})?)(?= |$)",!0,!1,!1),B.c("^(?:(?:et|le|la|mets|note|ajoute|rajoute|ca) )*(?:encore une fois|(?:encore )?la meme chose|a nouveau|de nouveau|(?:2|deux) fois|encore un|encore une|encore un autre|un autre|une autre|autre|pareil|le meme|la meme|repete(?: ca)?|double(?: le| la| ca)?|refais(?: la meme)?|rebelote)(?: \\^)?$",!0,!1,!1),B.c("\\d (?:de plus|en plus|de pourboire|supplementaires?|de rab)(?= |$)|(?:^| )(?:plus|ajoute|rajoute|ajoutes|avec) (?:encore |les |ca )?\\$?\\d+|pourboire (?:de )?\\$?\\d+|(?:augmente|monte)(?: (?:le|la|ca))? de \\$?\\d+",!0,!1,!1),B.c("\\d (?:de moins|en moins|de reduction|de remise|de rabais)(?= |$)|(?:^| )(?:moins|enleve|retire|deduis|soustrais|retranche)(?: (?:lui|y|en))? (?:encore |les )?\\$?\\d+|(?:reduction|bon|coupon|remise|rabais|avoir) (?:de )?\\$?\\d+|(?:baisse|diminue|reduis|descends)(?: (?:le|la|ca))? de \\$?\\d+",!0,!1,!1),B.c("^[^\\d$]*\\$?\\d+ (?:et |, )?(?:pas|au lieu de|et non|et pas) ",!0,!1,!1),B.c("(?:^| )(?:pas|au lieu de|de|etait|non) (?:de |a )?\\$?\\d+(?: mais)?|\\d (?:a|mais|en|par|plutot) (?:c est |c etait |a )?\\$?\\d+",!0,!1,!1),B.c("(?:^| )(?:exactement|pile|tout rond|plutot|en tout|precisement|au total|en fait|finalement|mets|mettre|disons|devrait etre|aurait du etre)(?= |$)",!0,!1,!1),B.c("^(?:dont|dedans|la_ dedans|la_ dessus|dessus|sur ca|parmi (?:ca|eux)|y compris|inclus|(?:il )?y a(?:vait)?) (?=.*\\d)|^\\$?\\d+ (?:(?:la_ )?dedans|(?:la_ )?dessus|de ca|c etait (?:pour|du|de|des)|(?:etaient|etait|sont) (?:pour|du|de|des))(?= )",!0,!1,!1),B.c("(?:^| )(?:un revenu|revenu|une rentree|rentree|un remboursement|un gain|(?:on |ils )?me (?:l |les )?(?:a|ont) (?:donne|paye|rendu|rembourse)s?|une entree d argent)(?= |$)",!0,!1,!1),B.c("(?:^| )(?:une depense|depense)(?= |$)",!0,!1,!1),B.c("(?:^| )(?:arrondis?(?: (?:le|la|ca))?|arrondi)(?= |$)",!0,!1,!1),B.c("^(?:(?:mets|change|passe|range|classe|note|le|la|les|l|ca|c|est|etait|sont|va|vont|devrait|aller|etre|compte|plutot|ce|moi) )*(?:en|dans|a|au|comme|sous|pour|vers)(?= )",!0,!1,!1),B.c("^(?:(?:appelle|la|le|nomme|elle s|s|appelle|qui|appelee|nommee|ce serait|c|est|plutot|du nom de|pour|mets|avec|nom) )*((?:[a-z][^ ]+)(?: (?:et |de |du )?[a-z][^ ]+)?)$",!0,!1,!1),F.dO("faux fausse mauvais mauvaise trompe trompee erreur correct correcte change modifie corrige range classe rectifie remplace marque passe mets categorie depense achat operation entree entree_ liste devrait devait aurait moitie partage partagee divise divisee split avec reduction rabais remise bon coupon avoir pourboire compris inclus incluse tva exactement precisement pile arrondi arrondis revenu ajoute rajoute augmente baisse monte descends plus moins enleve retire parfait genial super top nickel chouette cool drole faim soif chaud froid pluie attention probleme moment sur doute faute blague vrai verite marrant fatigue important confondu confondue reflechir voir tete nom appelle nomme\naccord souviens rappelle savais semble recu_ montant mieux encore repete double refais dedans dessus dont date restaurant_ laisse tomber oublie zero truc trucs chose choses fini fin suite tranquille belle heure\n"),A.eq("(?<![a-z\xe0-\xff\u0153'])(?:et|ou|de|du|des|en|le|la|les|l'|d'|un|une|mon|ma|mes|avec|par|pour|\xe0|au|aux|depuis|jusqu'\xe0|jusqu'en|sur|sous|entre|chez|dans|que|qui|chaque|tous|toutes|tous les|toutes les|plus|moins|euh|heu|hum|non|pardon|attends|mais|puis|ensuite|apr\xe8s|aussi|j'ai|ai|(?<!livret\\s)a|on|je|nous|me|m'a|c'\xe9tait|c'est|\xe9tait|\xe9taient|est|sont|\xe7a fait|pay\xe9|achet\xe9|d\xe9pens\xe9|pris|efface|supprime|enl\xe8ve|retire|change|corrige|mets|mets-le|mets-la|cr\xe9e|cr\xe9er|ajoute|nouvelle|nouveau|cat\xe9gorie|appel\xe9e|presque|environ|rendu|rembours\xe9|note|ce|cette|ont|lui|leur|dont|pas|en fait|finalement|donn\xe9|re\xe7u|co\xfbt\xe9|m'ont)[\\s.,!?\u2026]*$"),B.c("(?:^| )(?:regroupe(?:r)?|fusionne(?:r)?|rassemble|reunis|en une seule|ensemble en une|mets (?:tout |ca |les )*ensemble|tout ensemble|en un seul)(?= |$)",!0,!1,!1),B.c("^(?:non )?(?:laisse(?: (?:le|la|les|ca|tomber))?|laisse comme ca|garde (?:le|la|les|ca)|plutot pas|finalement non|(?:ne )?(?:le |la |l |les )?(?:efface|supprime|enleve|retire)(?: (?:le|la|les|ca))? pas|remets (?:le|la|les|ca))$",!0,!1,!1),A.eq("^\\W*(?:(?:d\xe8s|et|de|du|des|\xe0|au|en|avec|par|pour|chez|dans|sur|dernier|derni\xe8re|pass\xe9|pass\xe9e|depuis|jusqu'\xe0|jusqu'en|qui)(?:\\s|$)|d'|l'|moins\\s+\\d+\\s*(?:%|pour\\s*cent))"),A.eq("^\\W*(?:(?:euh|heu|ben|bah|et|\xe7a|c'\xe9tait|c'est|fait|faisait|pour|\xe0|a|environ|je|crois|pense|co\xfbt\xe9|genre|disons|moins|que|en|tout|pile|j'ai|pay\xe9|donc|oui|voil\xe0)\\W+)*(?:\u20ac\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euros?|balles)?(?:\\s*(?:et\\s+)?\\d{1,2}(?:\\s*centimes)?)?(?:\\W+(?:je|crois|pense|environ|s'il|te|pla\xeet|\xe0|peu|pr\xe8s|en|tout|pile))*\\W*$"),A.eq("^\\W*(?:(?:\xe0|vers|jusqu'\xe0|d\xe8s|avant|apr\xe8s|il est|pour)\\s+)?(?:\\d{1,2}\\s?h(?:\\s?\\d\\d)?|\\d{1,2}\\s+heures?(?:\\s+\\d\\d)?|(?:une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze)\\s+heures?|(?<=\\s)\\d{1,2}:\\d\\d|midi|minuit)(?:\\s+(?:et|moins)\\s+(?:demie?|quart|le quart|dix|cinq|vingt))?(?:\\s+(?:du matin|du soir|de l'apr\xe8s-midi|avec\\s+\\S+|chez\\s+\\S+|au\\s+\\S+))?\\W*$"),A.eq("^\\W*(?:(?:attends?|une?|minute|seconde|moment|instant|voyons|voir|euh+|heu+|hum+|mm+|hm+|ah|ben|bah|bon|laisse-moi|laisse|moi|r\xe9fl\xe9chir|regarder|je regarde|c'\xe9tait (?:combien|quoi)|quoi d'autre|comment d\xe9j\xe0|ok|d'accord|merci|voil\xe0|c'est tout|c'est bon|rien d'autre|alors)(?![a-z\xe0-\xff'])\\W*)+$|^\\W*(?:(?:oui|non|ch\xe9ri|ch\xe9rie|maman|papa)\\W+)*(?:j'arrive|je te rappelle(?: (?:plus tard|apr\xe8s))?|tu m'entends|qu'est-ce que tu dis)\\W*$|^\\W*(?:(?:au|\xe0|en|sur)\\s+)?(?:le\\s+|la\\s+|l')?(?:quai|pompe|porte|voie|rang|rang\xe9e|si\xe8ge|chambre|\xe9tage|all\xe9e|caisse|sortie|salle|gate|ligne)\\s+(?:num\xe9ro\\s+)?\\d{1,3}(?:\\W+s'il (?:vous|te) pla\xeet)?\\W*$|^\\W*(?:(?:\xe0|pour)\\s+)?(?:la\\s+table\\s+\\d{1,2}(?:\\W+s'il (?:vous|te) pla\xeet)?|table\\s+\\d{1,2}\\W+s'il (?:vous|te) pla\xeet)\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:a|ont|ai|aura|f\xeate|f\xeatent)\\s+(?:d\xe9j\xe0\\s+|ses\\s+|leurs\\s+)?\\d{1,2}\\s+ans\\W*$|^\\W*(?:la |le )?(?:ligne|bus|tram|train|m\xe9tro)\\s+\\d{1,3}\\s+(?:arrive|part|est|passe)(?![a-z\xe0-\xff])[^\u20ac$]*$|^\\W*(?:prends?|prenez|tourne|c'est)\\s+(?:\xe0\\s+)?(?:la |le |l')(?:sortie|quai|porte|num\xe9ro|ligne)\\s+\\d{1,3}\\W*$|^\\W*(?:c'est|voil\xe0)\\s+(?:le|la)\\s+\\d{1,3}\\s+qui\\s+\\D+$|^[^\\d]*(?<![a-z\xe0-\xff])(?:attention|il y a|reste|pr\xeate?s?\\s+dans|revenez\\s+dans)\\s+(?:[a-z\xe0-\xff ]+\\s)?\\d{1,3}\\s+(?:marches|minutes|heures|jours|semaines|gens|personnes|places)\\W*$|^\\W*(?:et |mais )?la prochaine fois(?![a-z\xe0-\xff]).*$|^\\W*(?:le |la )?[a-z\xe0-\xff-]+ (?:est |\xe9tait )?gratuite? aujourd'hui\\W*$|^[^\\d]*(?:mis|mets|mettre) la table\\W*$|^\\W*voiture\\s+\\d{1,2}[\\s,]+(?:place|si\xe8ge)\\s+\\d{1,3}\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])\\d{1,3}\\s+(?:chiffres|kilom\xe8tres|personnes devant|degr\xe9s)(?![a-z\xe0-\xff])\\D*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:p\xe8ses?|p\xe8sent)\\s+\\d{1,3}\\s+(?:kilos?|kg|grammes)\\W*$|^\\W*(?:la )?(?:caisse|porte)\\s+\\d{1,2}\\s+est\\s+\\D*$|^\\W*(?:on|je|il|elle|c')\\s*(?:est|suis|habite)\\s+au\\s+(?:num\xe9ro\\s+)?\\d{1,4}\\W*$|^\\W*(?:une?|deux|trois|quatre|\\d)\\s+(?:comprim\xe9s?|gouttes?|g\xe9lules?|cachets?|fois)\\s+par\\s+jour\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:part|partent|rendez-vous|arrive|arrivent|commence|ouvre|ouvrent|ferme|ferment|voit|retrouve|finit)\\s+(?:\xe0|dans)\\s+\\d{1,2}(?:\\s*(?:[:.h]\\s*\\d\\d|heures?|h|minutes?|min))*(?:\\s+et\\s+(?:quart|demie))?\\W*$"),A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:rendu|remis|rembours\xe9e?s?|rembourse|rend|donn\xe9|d\xe9pens\xe9|pay\xe9|r\xe9gl\xe9|pr\xeat\xe9|offert|gagn\xe9|perdu|encaiss\xe9|touch\xe9|claqu\xe9)(?![a-z\xe0-\xff\u0153]).*\\d|[\u20ac$]\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe0-\xff\u0153'\u2019])(?:euros?|balles|centimes)(?![a-z\xe0-\xff\u0153])|\\d\\s*(?:%|pour\\s*cents?(?![a-z\xe0-\xff\u0153]))|^\\W*(?:et|aussi|puis)\\s+(?:(?:pour|de|du|des|en|le|la|les|un|une|chez|au)\\s+|l'|d')*[a-z\xe0-\xff\u0153-]{4,}\\s+\\d[\\d.,]*\\W*$"),A.eq("(?<![a-z\xe0-\xff\u0153'\u2019])(?:le|du)\\s+(?:\\d{1,2}|1er)\\W*$"))},
cyT:function cyT(){},
a9c:function a9c(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1){var _=this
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
_.Q=o
_.at=p
_.ax=q
_.ay=r
_.ch=s
_.CW=t
_.cx=u
_.cy=v
_.fr=w
_.fy=a0
_.go=a1
_.id=a2
_.k1=a3
_.k2=a4
_.k3=a5
_.k4=a6
_.p1=a7
_.p2=a8
_.p3=a9
_.p4=b0
_.R8=b1
_.RG=b2
_.x1=b3
_.x2=b4
_.xr=b5
_.y1=b6
_.aH=b7
_.bh=b8
_.M=b9
_.ah=c0
_.ac=c1
_.ap=c2
_.am=c3
_.aD=c4
_.aF=c5
_.aq=c6
_.ar=c7
_.aT=c8
_.be=c9
_.cH=d0
_.cT=d1
_.cC=d2
_.cG=d3
_.bf=d4
_.aX=d5
_.cO=d6
_.dr=d7
_.d6=d8
_.b0=d9
_.de=e0
_.es=e1
_.dR=e2
_.dM=e3
_.R=e4
_.eM=e5
_.O=e6
_.af=e7
_.a0=e8
_.bB=e9
_.bC=f0
_.cP=f1
_.di=f2
_.ez=f3
_.fK=f4
_.fU=f5
_.ds=f6
_.ek=f7
_.eu=f8
_.f1=f9
_.j9=g0
_.jY=g1},
aMG:function aMG(){},
aMH:function aMH(){},
aMI:function aMI(){},
aMT:function aMT(){},
aN3:function aN3(){},
aN4:function aN4(){},
aN5:function aN5(){},
aN6:function aN6(){},
aN7:function aN7(){},
aN8:function aN8(){},
aN9:function aN9(){},
aMJ:function aMJ(){},
aMK:function aMK(){},
aML:function aML(){},
aMM:function aMM(){},
aMN:function aMN(){},
aMO:function aMO(){},
aMP:function aMP(){},
aMQ:function aMQ(){},
aMR:function aMR(){},
aMS:function aMS(){},
aMU:function aMU(){},
aMV:function aMV(){},
aMW:function aMW(){},
aMX:function aMX(){},
aMY:function aMY(){},
aMZ:function aMZ(){},
aN_:function aN_(){},
aN0:function aN0(){},
aN1:function aN1(){},
aN2:function aN2(){},
dW(d){return B.c(d,!1,!1,!1)},
Mj(d){var w=B.b4(d,null)
return w==null?E.b.bs(C.de7,d.toLowerCase()):w},
jU(d){var w=B.c("[\u20ac$]",!0,!1,!1),v=B.C(d,w,"")
if(E.c.j(v,",")){w=B.C(v,".","")
w=B.C(w,",",".")}else{w=B.c("\\.(?=\\d{3}(?!\\d))",!0,!1,!1)
w=B.C(v,w,"")}return B.cI(w)},
Mr(d,e,f,g){var w,v=A.jU(e)-A.jU(f)
if(v>0){w=E.h.aw(v,2)
w=B.C(w,".",",")+g}else{w=d.h(0,0)
w.toString}return w},
cvS(d,e){var w=E.h.aw(A.jU(d)*(100-B.as(e,null))/100,2)
return B.C(w,".",",")},
ekH(d){var w=B.c("[,\\s]+",!0,!1,!1)
return new B.o(B.d(E.c.Y(B.C(d,w," ")).split(" "),x.s),new A.cuC(),x.U).gu(0)},
cuC:function cuC(){},
cJw:function cJw(){},
cJx:function cJx(){},
cJy:function cJy(){},
cJJ:function cJJ(){},
cJU:function cJU(){},
cK4:function cK4(){},
cKd:function cKd(){},
cKe:function cKe(){},
cKf:function cKf(){},
cKg:function cKg(){},
cKh:function cKh(){},
cJz:function cJz(){},
cJA:function cJA(){},
cJB:function cJB(){},
cJC:function cJC(){},
cJD:function cJD(){},
cJE:function cJE(){},
cJF:function cJF(){},
cJG:function cJG(){},
cJH:function cJH(){},
cJI:function cJI(){},
cJK:function cJK(){},
cJL:function cJL(){},
cJM:function cJM(){},
cJN:function cJN(){},
cJO:function cJO(){},
cJP:function cJP(){},
cJQ:function cJQ(){},
cJR:function cJR(){},
cJS:function cJS(){},
cJT:function cJT(){},
cJV:function cJV(){},
cJW:function cJW(){},
cJX:function cJX(){},
cJY:function cJY(){},
cJZ:function cJZ(){},
cK_:function cK_(){},
cK0:function cK0(){},
cK1:function cK1(){},
cK2:function cK2(){},
cK3:function cK3(){},
cK5:function cK5(){},
cK6:function cK6(){},
cK7:function cK7(){},
cK8:function cK8(){},
cK9:function cK9(){},
cKa:function cKa(){},
cKb:function cKb(){},
cKc:function cKc(){},
dmL(d,e){var w,v,u,t,s,r,q,p=new A.cDx(d)
if(J.q(p.$1(e),"quatre")&&J.d04(p.$1(e+1),"vingt")){w=e+2
v=80}else{v=C.Xu.h(0,p.$1(e))
w=v!=null?e+1:e}u=new A.cDy(p)
t=new A.cDz()
if(v==null){s=u.$1(w)
return s==null?null:new B.b(w+t.$1(s)-e,s)}r=v===60||v===80?19:9
q=J.q(p.$1(w),"et")?1:0
p=w+q
s=u.$1(p)
u=!1
if(s!=null)if(s>0)if(s<=r)u=q===0||s===1||s===11
if(u)return new B.b(p+t.$1(s)-e,v+s)
return new B.b(w-e,v)},
d5z(d,e){var w,v,u,t,s=A.dmL(d,e),r=!1
if(s!=null){w=s.b
if(w>1)if(w<20){w=e+s.a
if(w<d.length){r=d[w]
r=r==="cent"||r==="cents"}}}if(r){v=s.b*100
u=e+s.a+1}else{if(e<d.length&&d[e]==="cent")u=e+1
else return s
v=100}t=A.dmL(d,u)
return t==null||t.b===0?new B.b(u-e,v):new B.b(u+t.a-e,v+t.b)},
emZ(d,e){var w,v,u,t,s=new A.cDT(d)
if(s.$1(e)){w=A.d5z(d,e+1)
return w==null||w.b>=1000?N.a1G:new B.b(1+w.a,1000+w.b)}v=A.d5z(d,e)
if(v==null)return null
u=v.a
t=e+u
if(s.$1(t)&&v.b>1){w=A.d5z(d,t+1)
if(w!=null&&w.b<1000)return new B.b(u+1+w.a,v.b*1000+w.b)
return new B.b(u+1,v.b*1000)}return v},
ekr(d,e,f){var w,v=d.toLowerCase(),u=C.dR6.h(0,v)
if(u==null)u=G.dw(v)
if(d!=="Metro")w=v==="metro"&&$.hq==="CAD"
else w=!0
if(w)return"metro_super"
if(e==="chez"&&C.Xo.ag(u)){w=C.Xo.h(0,u)
w.toString
return w}A:{if("boulanger"===u&&d[0]==="B"&&e.length!==0){w="boulanger_shop"
break A}if("orange"===u){w=e==="une"?"orange_fruit":"orange_mobile"
break A}if("paris"===u&&e!=="ici"&&e!=="mes"&&e!=="des"&&!E.c.ae(f,"sport")){w="paris_ville"
break A}if("gaz"===u&&$.hq==="CAD"){w="gaz_auto"
break A}if("casino"===u&&e!=="au"&&e!=="le"){w="casino_super"
break A}if("printemps"===u&&e==="au"&&!E.c.ae(f,B.c("derni|pass|proch",!0,!1,!1))){w="printemps_shop"
break A}w=u
break A}return w},
epk(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.c("[\u2018\u2019\xb4`]",!0,!1,!1)
g=B.C(d,g,"'")
w=B.c('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1,!1)
g=B.aq(B.aq(B.C(g,w," "),B.c("(?<![\\d.,])(\\d{1,3})[\\u00a0\\u202f](?=\\d{3}(?!\\d))",!0,!1,!1),new A.cKj(),h),B.c("(?<![\\d.,])(\\d) (?=\\d{3}(?!\\d))|(?<![\\d.,])(\\d{2,3}) (?=000(?!\\d))",!0,!1,!1),new A.cKk(),h)
w=B.c("[\xa0\u202f]",!0,!1,!1)
v=B.C(g,w," ")
g=$.e_Z()
g=B.C(v,g,"centimes")
w=$.dSA()
v=B.C(g,w," ")
for(g=$.dX0(),w=g.length,u=0;u<g.length;g.length===w||(0,B.p)(g),++u){t=g[u]
v=B.aq(v,t.a,t.b,h)}g=$.e02()
v=B.aq(B.C(v,g," "),$.dTF(),new A.cKl(),h)
g=$.dZ3().ba(0,v)
s=B.x(g,B.G(g).i("v.E"))
r=B.d([],x.t)
q=new A.cKi(s)
for(g=B.bm(s,0,x.F),w=J.a0(g.a),g=g.b,t=new B.bT(w,g);t.k();){p=t.c
p=p>=0?new B.b(g+p,w.gv()):B.a5(B.aZ())
o=p.a
n=p.b
p=n.b
m=p[0]
m.toString
l=E.c.Y(m)
if(p[2]!=null)A.ekT(r,n,l)
else{p=B.c("^[.,;:!?]$",!0,!1,!1)
if(p.b.test(l))r.push(new G.aA(D.br,l,B.ey(",;:",l,0)?",":".",0,h,!1,!1,!1,0,h,!1,h,!1,!1))
else{if(B.c("^[dl]'(?=.)",!1,!1,!1).q(l)!=null){k=E.c.aa(l,2)
j=B.aF(r)
if(l[0].toLowerCase()==="l"||j==null||j.a!==D.ao||j.w)l=k}else k=l
i=A.ekr(k,q.$1(o-1),q.$1(o+1))
p=B.c("_(?:Station|Resto)$",!0,!1,!1)
p=B.hb(l,p,"",0)
p=B.C(p,"_"," ")
r.push(G.hh(p,i,$.Ng().b.j(0,i)||i==="&"))}}}return new G.l4(A.en0(A.en5(A.enb(A.ekL(r)))))},
ekL(d){var w,v,u,t,s,r,q,p,o,n=B.d([],x.t)
for(w=B.bm(d,0,x.D),v=J.a0(w.a),w=w.b,u=new B.bT(v,w);u.k();){t=u.c
t=t>=0?new B.b(w+t,v.gv()):B.a5(B.aZ())
s=t.a
r=t.b
t=!1
if(r.c==="neuf")if(s>0){q=s-1
p=d[q]
if(p.a===D.ao)if(!p.w)if(!C.zY.ag(p.c))if(!C.Xu.ag(d[q].c)){q=s+1
if(q<d.length)if(d[q].a!==D.U){p=B.c("^(?:a|pour|chez)$",!0,!1,!1)
o=d[q]
if(!p.b.test(o.c)){if(d[q].a===D.br){t=s+2
t=t<d.length&&d[t].a===D.U}}else t=!0}else t=!0}}if(t)n.push(G.hh(r.b,"neufs",!0))
else n.push(r)}return n},
en0(d){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=x.t,v=0;u=v+1,u<d.length;v=u){t=d[u]
s=!0
if(d[v].c==="les")if(!t.f){r=t.e
if((r==null?0:r)>=2){r.toString
s=r>5}}if(s)continue
s=v>0
if(s){r=B.c("^tou(?:s|tes)$",!0,!1,!1)
q=d[v-1]
p=r.b.test(q.c)}else p=!1
o=p?v-1:v
r=v+2
if(r<d.length){q=B.c("^(?:depenses|achats|operations|trucs|choses)$",!0,!1,!1)
n=d[r]
q=q.b.test(n.c)}else q=!1
if(q)E.b.dY(d,r)
m=r<d.length?d[r]:null
if(s&&d[v-1].c==="entre")continue
s=m==null
l=s?null:B.c("^(premier|dernier)e?s",!0,!1,!1).q(m.c)
if(l!=null){s=v+3
r=G.h0(E.b.b6(d,o,s))
E.b.dk(d,o,s,B.d([G.hh(r,(l.b[1]==="premier"?"first":"last")+"_"+B.e(t.e),!0)],w))
continue}if(!s){s=m.a
q=!0
if(s!==D.U)if(!(s===D.ao&&!m.w)){s=B.c("^(?:de|du|des|mois|semaines?|jours|ans|trimestres)$",!0,!1,!1)
q=m.c
s=s.b.test(q)}else s=q
else s=q}else s=!1
if(s)continue
E.b.dk(d,o,r,B.d([G.hh(G.h0(E.b.b6(d,o,r)),"tous",!0)],w))}return d},
ekT(d,e,f){var w,v,u,t,s,r,q,p=null,o=e.b,n=o[2]
n.toString
w=o[4]
v=w==null?p:E.c.Y(w).toLowerCase()
if(v==="%"){d.push(I.ta)
return}u=B.c("[.,:'](\\d{1,2})$",!0,!1,!1).q(n)
w=!1
if(v!=null)if(v!=="k")w=u==null||v!=="e"
if(w){d.push(G.hh(f,n+"_",!0))
return}t=o[1]!=null||o[3]!=null||v==="e"
o=u==null
if(o)w=n
else w=E.c.S(n,0,u.b.index)
s=B.c("[.,']",!0,!1,!1)
r=B.C(w,s,"")
w=r.length
if(w>7){d.push(G.hh(f,"long_number",!0))
return}q=B.as(r,p)*100
if(!o){s=u.b[1]
s.toString
q+=B.as(E.c.nG(s,2,"0"),p)}if(v==="k")d.push(G.eW(D.U,f,q*1000,0,!1,"",!0,!1,!1,p,p,p,!0))
else if(!o||w!==n.length)d.push(G.eW(D.U,f,q,0,!1,"",!0,!1,!1,p,p,p,!0))
else d.push(G.eW(D.U,f,q,0,!1,"",t,!1,!1,p,B.as(r,p),p,!1))},
enb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=B.d([],x.t)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.ao){h.push(u)
continue}t=B.aF(h)
s=u.c
r=!1
if(s==="mille")if(t!=null){r=t.e
r=r!=null&&!t.r&&r<1000}if(r){h.pop()
s=t.e
s.toString
q=s*1000
p=v+1
o=p<d.length?d[p].e:i
if(o!=null&&o>=100&&o<1000){q+=o
v=p}h.push(new G.aA(D.U,t.b+" mille","",q*100,q,!1,!0,!1,0,i,!1,i,!1,!1))
continue}n=B.d([],w)
m=v
for(;;){if(!(m<d.length&&d[m].a===D.ao))break
n.push(d[m].c);++m}l=A.emZ(n,0)
if(l==null){h.push(u)
continue}k=l.a
q=l.b
r=v+k
j=r<d.length?d[r].c:""
if(q<2&&k===1&&s!=="zero"){s=$.azk()
if(!(s.b.test(j)&&j!=="e")){s=$.dap()
s=s.b.test(j)||j==="virgule"}else s=!0
if(!s){h.push(u)
continue}}h.push(new G.aA(D.U,G.h0(E.b.b6(d,v,r)),"",q*100,q,!1,q>=100,!1,0,i,!1,i,!1,!1))
v+=k-1}return h},
en5(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4="^quarts?$",a5="^[a-z]",a6=B.d([],x.t),a7=new A.cE2(b0),a8=new A.cEb(b0),a9=new A.cE6()
for(w=0;w<b0.length;++w){v=b0[w]
if(v.a!==D.U){a6.push(v)
continue}u=v.e
if(u==null){a6.push(v)
u=$.azk()
t=w+1
s=a7.$1(t)
if(u.b.test(s))w=t
continue}s=$.dap()
r=w+1
q=a7.$1(r)
s=s.b
if(s.test(q)){a6.push(a9.$2(v.b,u))
w=r
continue}if(!v.f){q=$.azk()
p=a7.$1(r)
o=q.b.test(p)}else o=!0
q=$.azk()
p=a7.$1(r)
q=q.b
if(q.test(p))++r
if(J.q(a7.$1(r),"et")){p=B.c("^demie?$",!0,!1,!1)
n=a7.$1(r+1)
p=p.b.test(n)}else p=!1
if(p){a6.push(a9.$2(v.b,v.d+50))
w=r+1
t=w+1
u=a7.$1(t)
if(q.test(u))w=t
continue}if(J.q(a7.$1(r),"et")){p=B.c(a4,!0,!1,!1)
n=a7.$1(r+1)
p=p.b.test(n)}else p=!1
if(p)m=new B.b(25,r+1)
else{p=!1
if(J.q(a7.$1(r),"et")){n=a8.$1(r+1)
if((n==null?a3:n.e)===3){p=B.c(a4,!0,!1,!1)
n=a7.$1(r+2)
p=p.b.test(n)}}m=p?new B.b(75,r+2):a3}if(m!=null){a6.push(a9.$2(v.b,v.d+m.a))
w=m.b
t=w+1
u=a7.$1(t)
if(q.test(u))w=t
continue}p=B.c("^(?:virgule|et)$",!0,!1,!1)
n=a7.$1(r)
l=p.b.test(n)?r+1:r
p=a8.$1(l)
k=(p==null?a3:p.e)===0&&a8.$1(l+1)!=null
if(k)++l
j=a8.$1(l)
if(j!=null){p=j.e
p.toString
p=p<100&&u<1e4}else p=!1
if(p){t=l+1
p=a7.$1(t)
i=s.test(p)
s=j.e
s.toString
h=!0
if(s<10)if(!k){p=B.c("^\\d\\d$",!0,!1,!1)
n=j.b
p=p.b.test(n)
h=p}if(!j.f){p=a7.$1(t)
g=q.test(p)}else g=!0
p=B.c("^(?:le|du|entre|les)$",!0,!1,!1)
n=w-1
f=a7.$1(n)
e=p.b.test(f)
d=a7.$1(t)
if(A.dlM(b0,w))a0=A.dmz(b0,d==="de"||d==="en"?l+2:t)
else a0=!1
p=!1
switch(a7.$1(r)){case"virgule":p=!0
break
case"et":if(!i){f=B.c(a5,!0,!1,!1)
a1=G.dw(v.b)
if(f.b.test(a1)){f=B.c(a5,!0,!1,!1)
a1=G.dw(j.b)
if(f.b.test(a1))if(!o)if(s>=25)if(E.e.T(s,5)===0||E.e.T(s,10)===9)if(!J.q(a7.$1(n),"entre"))p=!(A.dlM(b0,w)&&A.dmz(b0,t))}}else p=!0
break
default:if(!(i&&o)){if(h)if(!e)if(!J.q(a7.$1(n),"pas"))if(!g||!o){if(!o){n=B.c(a5,!0,!1,!1)
f=G.dw(v.b)
n=n.b.test(f)
f=B.c(a5,!0,!1,!1)
a1=G.dw(j.b)
n=n===f.b.test(a1)}else n=!0
if(n){n=$.e1C()
if(!n.b.test(d)){if(a0){p=B.c(a5,!0,!1,!1)
n=G.dw(v.b)
if(p.b.test(n)){p=B.c(a5,!0,!1,!1)
n=G.dw(j.b)
p=p.b.test(n)}else p=!1
p=!p}else p=!1
p=!p}}}}else p=!0
break}if(p){a2=J.q(a7.$1(r),"virgule")
u=j.b
if(a2&&!h)s*=10
a6.push(a9.$2(v.b+" "+u,v.d+s))
if(!i)u=q.test(d)
else u=!0
w=u?t:l
continue}}a6.push(o?new G.aA(D.U,v.b,"",v.d,u,!0,v.r,!1,0,a3,!1,a3,!1,!1):v)
w=r-1}return a6},
dlM(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.U||u===D.br)return!1
if(u===D.ao&&!v.w)return!0}return!1},
dmz(d,e){var w,v,u=d.length
if(e<u){w=d[e]
w=w.a!==D.ao||w.w}else w=!0
if(w)return!1
v=e
for(;;){if(!(v<u&&d[v].a!==D.br))break
if(d[v].a===D.U)return!1;++v}return!0},
cDx:function cDx(d){this.a=d},
cDy:function cDy(d){this.a=d},
cDz:function cDz(){},
cDT:function cDT(d){this.a=d},
cuD:function cuD(){},
cuE:function cuE(){},
cuP:function cuP(){},
cv_:function cv_(){},
cva:function cva(){},
cvl:function cvl(){},
cvw:function cvw(){},
cvE:function cvE(){},
cvF:function cvF(){},
cvG:function cvG(){},
cuF:function cuF(){},
cuG:function cuG(){},
cuH:function cuH(){},
cuI:function cuI(){},
cuJ:function cuJ(){},
cuK:function cuK(){},
cuL:function cuL(){},
cuM:function cuM(){},
cuN:function cuN(){},
cuO:function cuO(){},
cuQ:function cuQ(){},
cuR:function cuR(){},
cuS:function cuS(){},
cuT:function cuT(){},
cuU:function cuU(){},
cuV:function cuV(){},
cuW:function cuW(){},
cuX:function cuX(){},
cuY:function cuY(){},
cuZ:function cuZ(){},
cv0:function cv0(){},
cv1:function cv1(){},
cKj:function cKj(){},
cKk:function cKk(){},
cKl:function cKl(){},
cKi:function cKi(d){this.a=d},
cE2:function cE2(d){this.a=d},
cEb:function cEb(d){this.a=d},
cE6:function cE6(){},
ehj(d,e,f,g){var w,v,u,t=B.H(x.N)
for(w=g.split(","),v=w.length,u=0;u<v;++u)t.D(0,E.c.Y(w[u]))
w=$.AL()
t.C(0,w.h(0,d).b)
return new F.uc(e,t,w.h(0,d).c)},
epj(d){var w=d.length,v=w>4
if(v&&E.c.bK(d,"eaux"))return E.c.S(d,0,w-1)
if(v&&E.c.bK(d,"eux"))return E.c.S(d,0,w-1)
if(w>5&&E.c.bK(d,"aux"))return E.c.S(d,0,w-2)+"l"
return w>3&&E.c.bK(d,"s")?E.c.S(d,0,w-1):d},
dlq(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="(?<![\\w\xe0-\xff])[dl]'(?=[a-z\xe0-\xff\u0153])",j=x.s,i=B.d([],j)
for(w=E.c.Y(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=E.c.bs(t,":")
r=E.c.S(t,0,s)
q=B.d([],j)
for(s=E.c.aa(t,s+1).split(","),p=s.length,o=0;o<p;++o){n=s[o]
m=B.c(k,!0,!1,!1)
m=B.d([B.C(n,m,"")],j)
if(B.ey(n,"-",0)){l=B.c(k,!0,!1,!1)
l=B.C(n,l,"")
m.push(B.C(l,"-"," "))}E.b.C(q,m)}i.push(r+":"+E.b.ad(q,","))}return E.b.ad(i,"\n")}},C,K,H,L,G,D,M,F,I,N
J=c[1]
B=c[0]
E=c[2]
A=a.updateHolder(c[17],A)
C=c[44]
K=c[46]
H=c[38]
L=c[37]
G=c[25]
D=c[40]
M=c[45]
F=c[23]
I=c[42]
N=c[43]
A.a9c.prototype={
geH(){return $.Ng()},
f6(d){return A.epk(d)},
wz(d){var w=G.dw(d)
return G.hh(d,w,$.Ng().b.j(0,w)||w==="&")},
tx(d,e){return A.epi(d,e)},
SZ(d,e){return A.dnw(d,e)},
Pq(d){var w,v=B.c("(?<![^ ])(?:(?:le |au |du )?(\\d{1,2}_?|premier|dernier jour))(?![^ ])",!0,!1,!1).q(d)
if(v==null)w=null
else{w=v.b[1]
w.toString
w=A.Ml(w)}return w},
HW(d){var w=B.c("(?:s|[ae]ux)$",!0,!1,!1)
return w.b.test(d)},
Gi(d){return B.fc(d)+"[sx]?"},
JA(d){var w,v=B.d([],x.s),u=d.length
if(u>4){w=B.c("(?:s|eaux)$",!0,!1,!1)
w=w.b.test(d)}else w=!1
if(w)v.push(E.c.S(d,0,u-1))
return v},
gk5(d){return this.a},
gT_(){return this.b},
gRd(){return this.c},
gSC(){return this.d},
gRj(){return this.e},
gJc(){return this.r},
gSO(){return this.w},
gR6(){return this.x},
gPO(){return this.y},
gRm(){return this.z},
gQc(){return this.Q},
gQW(){return"categorie"},
gRe(){return this.at},
gT5(){return this.ax},
gHI(){return this.ay},
gQV(){return this.ch},
grB(){return this.CW},
gTb(){return this.cx},
gRi(){return this.cy},
gS3(){return C.dbF},
gIo(){return"avec|en|par|de|du|des|depuis|a|au|aux|sur|via|vers|pour|entre|dans|et|pas|non|tout|tous|c|est|etait|deux|,|\\.|!!?|@|^"},
gCO(){return"(?:le|la|les|mon|ma|mes|un|notre)"},
gS4(){return this.fr},
gGs(){return"(?:revolut|lydia|sumeria|n26|bnp|bnp paribas|societe generale|credit agricole|credit mutuel|cic|lcl|caisse epargne|banque postale|banque populaire|boursorama|boursobank|fortuneo|hello bank|orange bank|monabanq|nickel|wise|vivid|bunq|klarna|apple pay|google pay|twint|payconiq|wero|paylib|interac|paypal|pay pal|especes|liquide|cash|epargne|livret(?: [a-z]+)?|compte(?: [a-z]+)?|carte(?: [a-z]+)?|tirelire)"},
gSW(){return this.fy},
gQG(){return this.go},
gJB(){return this.id},
gQe(){return this.k1},
gJa(){return this.k2},
gRg(){return this.k3},
gwr(){return this.k4},
gIL(){return"Pourboire"},
gzt(){return this.p1},
gTd(){return this.p2},
gPx(){return this.p3},
gSN(){return this.p4},
gRa(){return this.R8},
gOJ(){return this.RG},
gyJ(){return"de|du|depuis|des"},
gws(){return"a|au|aux|vers|sur|dans"},
gyU(){return"en"},
gy9(){return this.x1},
gJw(){return this.x2},
gRO(){return this.xr},
gId(){return this.y1},
gQS(){return"(?:c |ca |le |la |les |l )?(?:c etait|c est|etait|etaient|est|sont|a coute|ont coute|coute|coutait|fait|faisait|paye|j ai|aussi|mets|change)"},
gz_(){return this.aH},
gjD(){return this.bh},
gp9(){return this.M},
gww(){return this.ah},
gDD(){return this.ac},
gzv(){return this.ap},
gII(){return this.am},
gIx(){return"(?:(?:le|la|les|l|du|de|des|au|a|mon|ma|mes|chez|un|une|celui|celle|truc|achat|pour|cette|ce) )*"},
gSl(){return this.aD},
gHb(){return this.aF},
gRM(){return this.aq},
gOE(){return this.ar},
gCB(){return this.aT},
gIr(){return this.be},
gJx(){return this.cH},
gRf(){return this.cT},
gRh(){return this.cC},
gTa(){return this.cG},
gRX(){return this.bf},
gRW(){return this.aX},
gJN(){return this.cO},
gOG(){return this.dr},
gu8(d){return this.d6},
gDu(){return this.b0},
gSV(){return this.de},
gI5(){return this.es},
gHP(){return this.dR},
gQ8(){return this.dM},
gJh(){return this.R},
gPV(){return this.eM},
gIh(){return this.O},
gRl(){return this.af},
gRk(){return this.a0},
gSE(){return this.bB},
gCR(){return this.bC},
gSr(){return this.cP},
gzT(){return this.di},
gw5(){return this.ez},
gR7(){return this.fK},
gQU(){return this.fU},
gDn(){return this.ds},
gCM(){return this.ek},
gP3(){return this.eu},
gT9(){return this.f1},
gR5(){return this.j9},
gPS(){return this.jY}}
var z=a.updateTypes(["z<aA>(cM,z<aA>)","z<aA>?(cM,z<aA>)","t(aA)","~(j,z<aA>?(cM,z<aA>))","z<aA>(l,z<aA>)","z<aA>(ef,l,z<aA>{start:a_?})","z<aA>?(j,z<aA>[l])","z<aA>?(j?,j,z<aA>)","z<aA>(cM,aA)","z<aA>?(aA,a_?)","aA?(l)","aA(j,l)","j(j)"])
A.cJ7.prototype={
$1(d){var w=this.a
return E.e.a8(B.et(B.L(w),B.V(w),B.ac(w),0,0,0,0,0).du(B.et(B.L(d),B.V(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:93}
A.cJv.prototype={
$2(d,e){return B.d([G.eW(D.cj,G.h0(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],x.t)},
$S:z+4}
A.cJu.prototype={
$2(d,e){return this.a.bZ(B.c("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cJ8.prototype={
$2(d,e){return B.d([],x.t)},
$S:z+0}
A.cJ9.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cJa.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cJl.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cJn.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cJo.prototype={
$2(d,e){return B.d([],x.t)},
$S:z+0}
A.cJp.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cJq.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
t.toString
w=B.b4(t,null)
if(w==null)w=1
u=u[2]
if(u==="mois"){u=v.c
return v.a.$2(v.b.$1(A.pZ(B.L(u),B.V(u)-w,B.ac(u))),e)}u=u
u.toString
u=E.c.ae(u,"s")?w*7:w
return v.a.$2(u,e)},
$S:z+0}
A.cJr.prototype={
$2(d,e){var w=d.b,v=w[1]
w=C.qE.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dI(this.b)-w+7,e)},
$S:z+0}
A.cJs.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cJt.prototype={
$2(d,e){var w=this.b
w=E.e.T(B.dI(w)-6,7)===0?7:E.e.T(B.dI(w)-6,7)
return this.a.$2(w,e)},
$S:z+0}
A.cJb.prototype={
$2(d,e){var w,v=C.qE.h(0,d.b[1])
v.toString
w=E.e.T(v-B.dI(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+0}
A.cJc.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cJd.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cJe.prototype={
$2(d,e){var w,v,u=this,t=d.b,s=t[2]
s.toString
w=A.Ml(s)
if(w==null)return null
s=C.kN.h(0,t[3])
s.toString
t=t[4]
t=B.b4(t==null?"":t,null)
v=A.pZ(t==null?B.L(u.a):t,s,w)
t=u.a
if(v.e4(t))v=A.pZ(B.L(t)-1,s,w)
return u.b.$2(u.c.$1(v),e)},
$S:z+1}
A.cJf.prototype={
$2(d,e){var w,v,u,t=B.d([],x.t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
t.push(u.a===D.U?G.hh(u.b,u.glP(),!0):u)}return t},
$S:z+0}
A.cJg.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cJh.prototype={
$2(d,e){var w=this.c
return this.a.$2(this.b.$1(A.pZ(B.L(w),B.V(w)-1,B.ac(w))),e)},
$S:z+0}
A.cJi.prototype={
$2(d,e){var w,v,u,t,s=this,r=d.b,q=C.kN.h(0,r[2])
q.toString
w=s.a
if(q===B.V(w)&&E.b.gE(e).c==="de")return s.b.$2(0,e)
v=q>B.V(w)?1:0
u=B.L(w)-v
r=r[1]
switch(r==null?null:r[0]){case"m":r=B.al(u,q,15,0,0,0,0)
break
case"f":r=B.al(u,q+1,0,0,0,0,0)
break
default:r=B.al(u,q,1,0,0,0,0)
break}t=s.c.$1(r)
return t>=0&&t<92?s.b.$2(t,e):null},
$S:z+1}
A.cJj.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.b4(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=E.c.ae(w,"s")?7:1
return this.a.$2(-v*w,e)},
$S:z+0}
A.cJk.prototype={
$2(d,e){var w,v=C.qE.h(0,d.b[1])
v.toString
w=E.e.T(B.dI(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+0}
A.cJm.prototype={
$2(d,e){var w,v,u,t=this,s=t.a,r=E.b.bs(s.a,E.b.gE(e))
if(r>0){w=B.c("^(?:efface|supprime|enleve|retire|change|corrige|annule|garde|etait|sont)$",!0,!1,!1)
s=s.a[r-1]
s=w.b.test(s.c)}else s=!1
if(s)return null
s=d.b[1]
s.toString
v=A.Ml(s)
if(v==null)return null
s=t.b
u=A.pZ(B.L(s),B.V(s),v)
if(u.e4(s))u=A.pZ(B.L(s),B.V(s)-1,v)
return t.c.$2(t.d.$1(u),e)},
$S:z+1}
A.cAW.prototype={
$4$start(d,e,f,g){var w=G.h0(f),v=g==null,u=v?this.a:g
return B.d([G.eW(D.dI,w,0,0,!1,"",!1,!1,!1,null,null,new B.fi(d,e,u,null,!v),!1)],x.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+5}
A.cAR.prototype={
$2(d,e){return this.a.bZ(B.c("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cAN.prototype={
$3(d,e,f){var w=A.Ml(d)
return w==null?null:this.a.$4$start(E.aB,f,e,A.dlT(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+6}
A.czI.prototype={
$2(d,e){return B.d([G.eW(D.dI,G.h0(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],x.t)},
$S:z+0}
A.czJ.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+1}
A.czK.prototype={
$2(d,e){var w=d.b,v=w[1]
if(v==null){w=w[2]
w.toString}else w=v
return this.a.$2(w,e)},
$S:z+1}
A.czL.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+1}
A.czM.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.czN.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.as(w,null))},
$S:z+1}
A.cBb.prototype={
$3(d,e,f){var w,v,u,t=C.kN.h(0,e)
t.toString
w=d==null?1:A.Ml(d)
if(w==null)return null
v=this.a
u=A.pZ(B.L(v),t,w)
if(u.dF(v))u=A.pZ(B.L(v)+1,t,w)
return this.b.$4$start(E.bu,1,f,u)},
$S:z+7}
A.czP.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.czQ.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.czR.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.cB5.prototype={
$1(d){var w=this.a,v=C.qE.h(0,d)
v.toString
return w.fn(B.cv(E.e.T(v-B.dI(w),7),0,0,0,0,0).a)},
$S:143}
A.czS.prototype={
$2(d,e){var w=d.b,v=w[1]
v=B.b4(v==null?"":v,null)
if(v==null)v=1
w=w[2]
w.toString
return this.a.$4$start(E.aQ,v,e,this.b.$1(w))},
$S:z+0}
A.czT.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(E.aQ,2,e,this.b.$1(w))},
$S:z+0}
A.czU.prototype={
$2(d,e){var w,v,u,t=this,s=d.b,r=s[1]
r.toString
w=B.as(r,null)
v=s[2]
A:{u="jours"===v
if(u&&w===15){s=t.a.$3(E.aQ,2,e)
break A}if(u&&E.e.T(w,7)===0){s=t.a.$3(E.aQ,E.e.a8(w,7),e)
break A}if(u){s=t.a.$3(E.e9,w,e)
break A}if("semaines"===v){s=t.a.$3(E.aQ,w,e)
break A}if("mois"===v){s=t.a.$3(E.aB,w,e)
break A}s=t.a.$3(E.bu,w,e)
break A}return s},
$S:z+0}
A.czV.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.czc(this.b,e))},
$S:144}
A.czc.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+0}
A.czW.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.Ml(u)
v=E.b.gE(e).y
if(w==null||v==null||v.e)return null
return this.a.$4$start(v.a,v.b,e,A.dlT(this.b,w))},
$S:z+1}
A.czX.prototype={
$2(d,e){var w=B.A(e).i("o<1>"),v=B.x(new B.o(e,new A.cza(),w),w.i("v.E"))
if(v.length===0)return B.d([E.b.gE(e)],x.t)
w=B.a3(new B.o(v,new A.czb(),B.A(v).i("o<1>")))
return B.d([w==null?E.b.gE(v):w],x.t)},
$S:z+0}
A.cza.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.czb.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cB_.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=e.y
q.toString
w=d.b
v=w[3]
u=A.Ml(v==null?"":v)
if(u==null)u=q.e?B.ac(q.c):1
if(w[2]!=null){w=r.a
t=B.al(B.L(w),B.V(w),B.ac(w)+1,0,0,0,0)}else{v=w[4]
if(v==null){w=r.a
t=A.pZ(B.L(w),B.V(w)+1,u)}else{v=C.kN.h(0,v)
v.toString
w=w[5]
s=B.b4(w==null?"":w,null)
w=s==null
t=A.pZ(w?B.L(r.a):s,v,u)
if(w&&t.dF(r.a))t=A.pZ(B.L(r.a)+1,v,u)}}return r.b.$4$start(q.a,q.b,B.d([e],x.t),t)},
$S:z+8}
A.cB8.prototype={
$1(d){return d.b[1].split(" ").length},
$S:106}
A.czY.prototype={
$2(d,e){var w
if(E.b.gE(e).y==null)return null
w=B.x(this.a.$2(d,E.b.gE(e)),x.D)
E.b.C(w,E.b.b6(e,1,e.length-this.b.$1(d)))
return w},
$S:z+1}
A.cA_.prototype={
$2(d,e){var w
if(E.b.gG(e).y==null)return null
w=B.x(E.b.b6(e,this.a.$1(d),e.length-1),x.D)
E.b.C(w,this.b.$2(d,E.b.gG(e)))
return w},
$S:z+1}
A.cAI.prototype={
$2(d,e){var w=d.y
if(w==null||e==null)return null
return B.d([G.eW(D.dI,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.fi(w.a,w.b,w.c,e,w.e),!1)],x.t)},
$S:z+9}
A.cA0.prototype={
$2(d,e){var w=E.b.gE(e),v=d.b[0]
v.toString
return this.a.$2(w,A.dnw(E.c.aa(v,2),this.b))},
$S:z+1}
A.cA1.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.as(t,null)
t=E.b.gE(e).y
v=t==null?null:t.c
if(v==null)v=this.a
t=E.b.gE(e)
switch(u[2]){case"semaines":u=v.fn(B.cv(7*w-1,0,0,0,0,0).a)
break
case"ans":u=B.al(B.L(v)+w,B.V(v),B.ac(v)-1,0,0,0,0)
break
default:u=B.al(B.L(v),B.V(v)+w,B.ac(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+1}
A.cyT.prototype={
$1(d){var w
if(d.h(0,0)==="'")w="['\u2019]"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.aMG.prototype={
$1(d){return", non, "+B.e(d.h(0,1))},
$S:0}
A.aMH.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.aMI.prototype={
$1(d){var w=B.c("^(?:hier|liquide|esp\xe8ces|\xe7a|date|montant|cat\xe9gorie)$",!0,!1,!1),v=d.h(0,1).toLowerCase()
if(w.b.test(v)){w=d.h(0,0)
w.toString}else w="c'\xe9tait pas "+B.e(d.h(0,1))+", c'\xe9tait "+B.e(d.h(0,2))
return w},
$S:0}
A.aMT.prototype={
$1(d){return"ma part "},
$S:0}
A.aN3.prototype={
$1(d){return"dedans "},
$S:0}
A.aN4.prototype={
$1(d){return"supprime "+B.e(d.h(0,1))},
$S:0}
A.aN5.prototype={
$1(d){return"partag\xe9 entre "+B.e(d.h(0,1))},
$S:0}
A.aN6.prototype={
$1(d){return""},
$S:0}
A.aN7.prototype={
$1(d){return""},
$S:0}
A.aN8.prototype={
$1(d){return""},
$S:0}
A.aN9.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.aMJ.prototype={
$1(d){return", supprime \xe7a"},
$S:0}
A.aMK.prototype={
$1(d){return"supprime \xe7a"},
$S:0}
A.aML.prototype={
$1(d){return"\xe9tait \xe0 "},
$S:0}
A.aMM.prototype={
$1(d){return"\xe9tait \xe0 "},
$S:0}
A.aMN.prototype={
$1(d){return"dont "+B.e(d.h(0,1))+" pour un cadeau"},
$S:0}
A.aMO.prototype={
$1(d){return B.e(d.h(0,1))+" et encore "+B.e(d.h(0,2))},
$S:0}
A.aMP.prototype={
$1(d){return" et encore "+B.e(d.h(0,1))},
$S:0}
A.aMQ.prototype={
$1(d){return B.e(d.h(0,2))+" fois "+B.e(d.h(0,1))},
$S:0}
A.aMR.prototype={
$1(d){return"c'\xe9tait "},
$S:0}
A.aMS.prototype={
$1(d){return"mets-le "},
$S:0}
A.aMU.prototype={
$1(d){return"non "},
$S:0}
A.aMV.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.aMW.prototype={
$1(d){return", "+B.e(d.h(0,2))+" c'\xe9tait "+B.e(d.h(0,1))},
$S:0}
A.aMX.prototype={
$1(d){return"encore une fois"},
$S:0}
A.aMY.prototype={
$1(d){return"moins "+B.e(d.h(0,1))},
$S:0}
A.aMZ.prototype={
$1(d){var w=d.h(0,3)
w.toString
return w},
$S:0}
A.aN_.prototype={
$1(d){var w=d.h(0,3)
w.toString
return w},
$S:0}
A.aN0.prototype={
$1(d){var w=d.h(0,2)
w.toString
return"pour "+w},
$S:0}
A.aN1.prototype={
$1(d){var w=B.c("mets|c'|pas|non|change|\xe9tait",!0,!1,!1),v=d.h(0,1).toLowerCase()
if(w.b.test(v)){w=d.h(0,0)
w.toString}else w=B.e(d.h(0,1))+B.e(d.h(0,2))
return w},
$S:0}
A.aN2.prototype={
$1(d){var w,v=$.Ng(),u=d.h(0,2)
u.toString
w=v.z
if(w.h(0,v.ha(u))!=null){u=d.h(0,3)
u.toString
u=w.h(0,v.ha(u))==null
v=u}else v=!0
if(v){v=d.h(0,0)
v.toString}else v=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return v},
$S:0}
A.cuC.prototype={
$1(d){return!C.f_f.j(0,d)},
$S:3}
A.cJw.prototype={
$1(d){return"moins "+B.e(d.h(0,1))},
$S:0}
A.cJx.prototype={
$1(d){var w=d.h(0,1)
return"supprime "+B.e(w==null?d.h(0,2):w)},
$S:0}
A.cJy.prototype={
$1(d){return" rembourse"},
$S:0}
A.cJJ.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cJU.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cK4.prototype={
$1(d){return""},
$S:0}
A.cKd.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.cvS(v,w)},
$S:0}
A.cKe.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.cvS(v,w)},
$S:0}
A.cKf.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.cvS(w,"50")},
$S:0}
A.cKg.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.Mr(d,v,w,"")},
$S:0}
A.cKh.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.Mr(d,v,w,"")},
$S:0}
A.cJz.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cJA.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jU(v)
w=d.h(0,2)
w.toString
if(v<A.jU(w)){v=d.h(0,1)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cJB.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jU(v)
w=d.h(0,1)
w.toString
if(v<A.jU(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cJC.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
w=d.h(0,3)
w.toString
v=d.h(0,2)
v.toString
return A.Mr(d,u,w,v)},
$S:0}
A.cJD.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jU(v)
w=d.h(0,1)
w.toString
if(v>A.jU(w)){v=d.h(0,1)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cJE.prototype={
$1(d){var w,v,u=d.h(0,3)
u.toString
w=$.Ng()
if(w.z.h(0,w.ha(u))==null){u=$.dUI()
w=d.h(0,0)
w.toString
u=u.b.test(w)}else u=!0
if(u){u=d.h(0,0)
u.toString}else{u=d.h(0,1)
u.toString
w=d.h(0,4)
w.toString
v=d.h(0,2)
v.toString
v=A.Mr(d,u,w,v)
u=v}return u},
$S:0}
A.cJF.prototype={
$1(d){var w,v=d.h(0,3)
v.toString
v=A.jU(v)
w=d.h(0,1)
w.toString
if(v<A.jU(w))v=B.e(d.h(0,3))+B.e(d.h(0,2))
else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cJG.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jU(v)
w=d.h(0,2)
w.toString
w=E.h.aw(v/A.Mj(w),2)
return B.C(w,".",",")},
$S:0}
A.cJH.prototype={
$1(d){return""},
$S:0}
A.cJI.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jU(v)
w=d.h(0,2)
w.toString
w=E.h.aw(v/A.Mj(w),2)
return B.C(w,".",",")},
$S:0}
A.cJK.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"partag\xe9 entre "+(A.Mj(w)+1)},
$S:0}
A.cJL.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jU(v)
w=d.h(0,1)
w.toString
if(v>A.jU(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cJM.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.cJN.prototype={
$1(d){return""},
$S:0}
A.cJO.prototype={
$1(d){return"la facture"},
$S:0}
A.cJP.prototype={
$1(d){return"la facture"},
$S:0}
A.cJQ.prototype={
$1(d){return"et"},
$S:0}
A.cJR.prototype={
$1(d){return""},
$S:0}
A.cJS.prototype={
$1(d){return"c'\xe9tait "+B.e(d.h(0,1))},
$S:0}
A.cJT.prototype={
$1(d){return"supprime \xe7a"},
$S:0}
A.cJV.prototype={
$1(d){var w=d.h(0,1)
return"divis\xe9 par "+((w==null?d.h(0,2):w)==="tiers"?3:4)},
$S:0}
A.cJW.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cJX.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=$.Ng()
if(w.z.h(0,w.ha(v))!=null){v=d.h(0,0)
v.toString}else{v=d.h(0,1)
v.toString
w=d.h(0,3)
w.toString
w=A.Mr(d,v,w,"")
v=w}return v},
$S:0}
A.cJY.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"partag\xe9 entre "+A.Mj(w)},
$S:0}
A.cJZ.prototype={
$1(d){var w=d.h(0,2)
w.toString
return w},
$S:0}
A.cK_.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.cvS(w,"50")},
$S:0}
A.cK0.prototype={
$1(d){return" en liquide"},
$S:0}
A.cK1.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jU(v)
w=d.h(0,2)
w.toString
w=E.h.aw(v/A.Mj(w),2)
return B.C(w,".",",")},
$S:0}
A.cK2.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
w=d.h(0,3)
w.toString
v=d.h(0,2)
v.toString
return A.Mr(d,u,w,v)},
$S:0}
A.cK3.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jU(v)
w=d.h(0,1)
w.toString
if(v<A.jU(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cK5.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
u=A.jU(u)
w=d.h(0,2)
w.toString
w=A.Mj(w)
v=d.h(0,2)
v.toString
v=E.h.aw(u*(w-1)/A.Mj(v),2)
return B.C(v,".",",")},
$S:0}
A.cK6.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cK7.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jU(v)
w=d.h(0,2)
w.toString
w=E.h.aw(v*(100+B.as(w,null))/100,2)
return B.C(w,".",",")},
$S:0}
A.cK8.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.Mr(d,v,w,"")},
$S:0}
A.cK9.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jU(v)
w=d.h(0,2)
w.toString
w=E.h.aw(v/(A.ekH(w)+1),2)
return B.C(w,".",",")},
$S:0}
A.cKa.prototype={
$1(d){return"pay\xe9 facture d'eau"},
$S:0}
A.cKb.prototype={
$1(d){return""},
$S:0}
A.cKc.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cDx.prototype={
$1(d){var w=this.a
return d<w.length?w[d]:""},
$S:37}
A.cDy.prototype={
$1(d){var w,v=this.a,u=C.zY.h(0,v.$1(d))
if(u===10){w=C.zY.h(0,v.$1(d+1))
if(w!=null&&w>6&&w<10)return 10+w}return u},
$S:1349}
A.cDz.prototype={
$1(d){return d>16?2:1},
$S:26}
A.cDT.prototype={
$1(d){var w=this.a
if(d<w.length){w=w[d]
w=w==="mille"||w==="mil"}else w=!1
return w},
$S:18}
A.cuD.prototype={
$1(d){return"aujourd_hui"},
$S:0}
A.cuE.prototype={
$1(d){return"avant_hier"},
$S:0}
A.cuP.prototype={
$1(d){return"apres_demain"},
$S:0}
A.cv_.prototype={
$1(d){return"apres_midi"},
$S:0}
A.cva.prototype={
$1(d){return"quelqu_un"},
$S:0}
A.cvl.prototype={
$1(d){return"Five_Guys"},
$S:0}
A.cvw.prototype={
$1(d){return B.e(d.h(0,1))+" Total_Station"},
$S:0}
A.cvE.prototype={
$1(d){return"abonnement"},
$S:0}
A.cvF.prototype={
$1(d){return"Trade Republic"},
$S:0}
A.cvG.prototype={
$1(d){return"Optical Center"},
$S:0}
A.cuF.prototype={
$1(d){return"Intersport"},
$S:0}
A.cuG.prototype={
$1(d){return"Norauto"},
$S:0}
A.cuH.prototype={
$1(d){return" "},
$S:0}
A.cuI.prototype={
$1(d){return B.e(C.Xk.h(0,d.h(0,1).toLowerCase()))+" "},
$S:0}
A.cuJ.prototype={
$1(d){return" "},
$S:0}
A.cuK.prototype={
$1(d){return" "},
$S:0}
A.cuL.prototype={
$1(d){return"une paire de"},
$S:0}
A.cuM.prototype={
$1(d){return""},
$S:0}
A.cuN.prototype={
$1(d){return" "},
$S:0}
A.cuO.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.cuQ.prototype={
$1(d){return"50 centimes"},
$S:0}
A.cuR.prototype={
$1(d){return" "},
$S:0}
A.cuS.prototype={
$1(d){return" "},
$S:0}
A.cuT.prototype={
$1(d){return" "},
$S:0}
A.cuU.prototype={
$1(d){return"aujourd_hui"},
$S:0}
A.cuV.prototype={
$1(d){return"Biocoop"},
$S:0}
A.cuW.prototype={
$1(d){return""},
$S:0}
A.cuX.prototype={
$1(d){return"Cora_Resto"},
$S:0}
A.cuY.prototype={
$1(d){return"Tim Hortons"},
$S:0}
A.cuZ.prototype={
$1(d){return"puis"},
$S:0}
A.cv0.prototype={
$1(d){return"monnaie"},
$S:0}
A.cv1.prototype={
$1(d){return E.c.ae(d.h(0,0).toLowerCase(),"h")?"H&M":"C&A"},
$S:0}
A.cKj.prototype={
$1(d){return B.e(d.h(0,1))+"."},
$S:0}
A.cKk.prototype={
$1(d){var w=d.h(0,1)
return B.e(w==null?d.h(0,2):w)+"."},
$S:0}
A.cKl.prototype={
$1(d){return B.e(d.h(0,1))+" "},
$S:0}
A.cKi.prototype={
$1(d){var w
if(d<0||d>=this.a.length)w=""
else{w=this.a[d].b[0]
w.toString
w=G.dw(E.c.Y(w))}return w},
$S:37}
A.cE2.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:37}
A.cEb.prototype={
$1(d){var w,v=!1
if(d>=0){w=this.a
if(d<w.length){v=w[d]
v=v.a===D.U&&v.e!=null}}return v?this.a[d]:null},
$S:z+10}
A.cE6.prototype={
$2(d,e){return G.eW(D.U,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+11};(function installTearOffs(){var w=a._static_1
w(A,"epl","epj",12)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j0,[A.cJ7,A.cJg,A.cAW,A.cAN,A.cBb,A.cB5,A.cza,A.czb,A.cB8,A.cyT,A.aMG,A.aMH,A.aMI,A.aMT,A.aN3,A.aN4,A.aN5,A.aN6,A.aN7,A.aN8,A.aN9,A.aMJ,A.aMK,A.aML,A.aMM,A.aMN,A.aMO,A.aMP,A.aMQ,A.aMR,A.aMS,A.aMU,A.aMV,A.aMW,A.aMX,A.aMY,A.aMZ,A.aN_,A.aN0,A.aN1,A.aN2,A.cuC,A.cJw,A.cJx,A.cJy,A.cJJ,A.cJU,A.cK4,A.cKd,A.cKe,A.cKf,A.cKg,A.cKh,A.cJz,A.cJA,A.cJB,A.cJC,A.cJD,A.cJE,A.cJF,A.cJG,A.cJH,A.cJI,A.cJK,A.cJL,A.cJM,A.cJN,A.cJO,A.cJP,A.cJQ,A.cJR,A.cJS,A.cJT,A.cJV,A.cJW,A.cJX,A.cJY,A.cJZ,A.cK_,A.cK0,A.cK1,A.cK2,A.cK3,A.cK5,A.cK6,A.cK7,A.cK8,A.cK9,A.cKa,A.cKb,A.cKc,A.cDx,A.cDy,A.cDz,A.cDT,A.cuD,A.cuE,A.cuP,A.cv_,A.cva,A.cvl,A.cvw,A.cvE,A.cvF,A.cvG,A.cuF,A.cuG,A.cuH,A.cuI,A.cuJ,A.cuK,A.cuL,A.cuM,A.cuN,A.cuO,A.cuQ,A.cuR,A.cuS,A.cuT,A.cuU,A.cuV,A.cuW,A.cuX,A.cuY,A.cuZ,A.cv0,A.cv1,A.cKj,A.cKk,A.cKl,A.cKi,A.cE2,A.cEb])
w(B.lu,[A.cJv,A.cJu,A.cJ8,A.cJ9,A.cJa,A.cJl,A.cJn,A.cJo,A.cJp,A.cJq,A.cJr,A.cJs,A.cJt,A.cJb,A.cJc,A.cJd,A.cJe,A.cJf,A.cJh,A.cJi,A.cJj,A.cJk,A.cJm,A.cAR,A.czI,A.czJ,A.czK,A.czL,A.czM,A.czN,A.czP,A.czQ,A.czR,A.czS,A.czT,A.czU,A.czV,A.czc,A.czW,A.czX,A.cB_,A.czY,A.cA_,A.cAI,A.cA0,A.cA1,A.cE6])
v(A.a9c,F.rd)})()
B.ux(b.typeUniverse,JSON.parse('{"a9c":{"rd":[]}}'))
var y={d:"(?:jusqu(?:e|en|a| (?:a|en|au))?|se termine en|finit en|s arrete en|fin en)(?: (?:a|au|en))?(?: la)?(?: fin(?: du mois)?)?(?: de)? (?:"}
var x=(function rtii(){var w=B.a4
return{w:w("Y<j,j>"),I:w("Y<j,l>"),X:w("F<d_>"),s:w("F<j>"),t:w("F<aA>"),a:w("+(d_,j(e4))"),g:w("d_"),F:w("cM"),N:w("j"),D:w("aA"),U:w("o<j>"),i:w("kG")}})();(function constants(){var w=a.makeConstList
C.efN=new B.b(D.cU,"l'addition(?: (?:\xe9tait|est|de|du)(?= )|(?= ?\\d))")
C.eNE=new B.b(D.h6,"(?:j'ai |je )?(?:pay\xe9|paie|paye|pris|prends) (?:que |juste |seulement )?{f} (?:de l'addition|de la note|du total)(?: d(?:e|u))?")
C.eva=new B.b(D.eu,"(?:(?:avec|moins|\xe0|eu) )*{f} (?:de (?:r\xe9duction|remise|rabais)|du prix)")
C.ec2=new B.b(D.dE,"(?:\xe0|divis\xe9 (?:par|en)|entre) {n}~(?:donc|soit|\xe7a fait) {s}(?: chacun)?")
C.ep8=new B.b(D.dE,"(?<=\\d[^\\d]+\\d\\d? ?(?:%|pour ?cents?|pourcents?)[^\\d]*)(?:donc |soit |\xe7a fait |pay\xe9 |j'ai pay\xe9 )+{s}")
C.eKN=new B.b(D.dE,"(?:donc |soit |\xe7a fait )?{s} (?:avec le pourboire|pourboire compris)(?! ?\\d)")
C.ej9=new B.b(D.dE,"avec (?:la livraison|les frais(?: de port)?) {s}")
C.eGA=new B.b(D.cU,"(?<=\\d.*)(?:et )?(?:j'ai )?pay\xe9 avec {s}(?= ?$)")
C.eco=new B.b(D.cU,"(?:apr\xe8s|avec) (?:la |une )?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne) de {s}(?=.*\\d)(?= ?,)")
C.eQS=new B.b(D.dE,"(?:(?:mais|et|donc|c'\xe9tait|c'est|je|l'ai|les ai|avec la (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|avec le bon|au final|finalement|\xe0 la caisse|en caisse|en solde|en promo|une|sold\xe9e?s?|baiss\xe9e?s?|r\xe9duite?s?|eue?s?|pay\xe9e?s?|\xe0|pour) )*(?:avec la (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|avec le bon|au final|finalement|\xe0 la caisse|en caisse|sold\xe9e?s? \xe0|en solde \xe0|en promo \xe0|une promo \xe0|n\xe9goci\xe9e?s? \xe0|arrondie? \xe0|baiss\xe9e?s? \xe0|r\xe9duite?s? \xe0|l'ai eue? (?:\xe0|pour)|les ai eue?s? (?:\xe0|pour))(?: (?:c'\xe9tait|c'est|\xe7a fait|\xe7a faisait|j'ai pay\xe9|pay\xe9|pour|\xe0))* {s}")
C.ec3=new B.b(D.dE,"(?:(?:et|mais|finalement|au final) )*(?:(?:il|elle|\xe7a|ils|elles) )?(?:m'est revenue?s? \xe0|me revient \xe0|me reviennent \xe0|(?:(?:me |m')?(?:l'|les )(?:a|ont) )(?:laiss\xe9e?s?|faite?s?|pass\xe9e?s?) (?:\xe0|pour)|trouv\xe9e?s? \xe0|descendue?s? \xe0|tomb\xe9e?s? \xe0|sortie?s? \xe0|pay\xe9e?s? (?:que|seulement)) {s}")
C.eMM=new B.b(D.eu,"(?:(?:et|avec|mais|il|y|avait|j'avais|j'ai|eu|ils|elle|on|m'ont|m'a|fait|enlev\xe9|retir\xe9|ont|moins|\xe0|la|caisse|en|de|une|un|sold\xe9e?s?|c'\xe9tait|\xe9tait|\xe9taient|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)) )*{p} ?(?:%|pour ?cents?|pourcents?)(?: (?:de (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|de moins|en moins|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)))?(?! de (?:pourboire|tva|taxes?|service|chances?|batterie))(?: (?:\xe0 la|en) caisse)?")
C.eOp=new B.b(D.eu,"(?:(?:avec|soldes?|un|et) )*{f} (?:en|de) moins")
C.eIu=new B.b(D.h7,"(?:(?:et|avec|j'ai|eu) )*{s} (?:sur (?:la|ma) carte(?: de fid\xe9lit\xe9)?|de fid\xe9lit\xe9|en points)")
C.eed=new B.b(D.eu,"(?:(?:\xe0|\xe9tait|c'\xe9tait|et) )*(?<f>moiti\xe9) prix")
C.eHh=new B.b(D.m4,"(?:(?:et|plus|avec|un|les) )*{p} ?(?:%|pour ?cents?|pourcents?) de (?:pourboire|service|taxes?)(?: en plus)?")
C.eit=new B.b(D.h7,"(?:(?:et|avec|mais|moins|j'avais|j'ai|eu|utilis\xe9|il|y|avait|un|une|le|mon|ma|des|mes|on|ils|m'a|m'ont|fait) )*(?:(?:bons?(?: d'achat| de r\xe9duction)?|coupon|ch\xe8que(?: cadeau)?|carte cadeau|avoir|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))(?: (?:de|pour|\xe0))? {s}|{s} (?:de|d'|en|avec (?:un|le|mon)) ?(?:bons?(?: d'achat| de r\xe9duction)?|coupon|ch\xe8que(?: cadeau)?|carte cadeau|avoir|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))(?! de \\d))")
C.e9D=new B.b(D.h7,"(?:(?:et|mais|puis) )*(?:(?:il|elle|on|ils) )?(?:(?:m'en |m'|me |en )?(?:a|ont) )(?:enlev\xe9|retir\xe9|d\xe9duit|d\xe9compt\xe9|\xf4t\xe9) {s}(?: (?:\xe0 la caisse|en caisse|dessus|de fid\xe9lit\xe9))?")
C.ejr=new B.b(D.kd,"(?:(?:et|mais) )?(?:(?:le )?prix (?:initial|d'origine|de d\xe9part|normal|affich\xe9)(?: (?:\xe9tait|c'\xe9tait))?(?: de)?|affich\xe9e?s? \xe0|\xe9tiquet\xe9e?s? \xe0) {s}")
C.ej3=new B.b(D.kd,"(?:(?:mais|qui|que|au lieu de|avant|normalement|d'habitude|\xe0 la base|\xe7a|il|elle|ils|elles|c'\xe9tait|\xe9tait|\xe9taient|co\xfbtait|co\xfbtaient|valait|valaient|\xe0) )*(?:au lieu de|avant|normalement|\xe0 la base|co\xfbtait|co\xfbtaient|valait|valaient)(?: (?:\xe7a|il|elle|c'\xe9tait|\xe9tait|co\xfbtait|co\xfbtaient|valait|\xe0))* {s}")
C.eQr=new B.b(D.h8,"(?:(?:et|plus|avec|j'ai|on|a|laiss\xe9|ajout\xe9) )*{s} (?:de|pour (?:la|le)|en|de plus pour le) ?(?:service|pourboire|frais(?: de (?:port|livraison|service))?|livraison|livreur|port)(?: en plus)?")
C.e7M=new B.b(D.h8,"(?:(?:et|plus|avec|la|les|des) )*(?:livraison|frais de (?:port|livraison|service)|service) (?:(?:\xe0|de|pour) )?{s}(?! ?%)")
C.exI=new B.b(D.cT,"(?:(?:et|mais|puis) )*(?<g>(?:mon |ma )?[a-z\xe0-\xff\u0153-]+ et (?:mon |ma )?(?!moi)[a-z\xe0-\xff\u0153-]+) (?:me |m'ont |ont )?(?:donnent|donn\xe9|doivent|rendent|rendu|paient|payent|pay\xe9|mis|rembours\xe9|remboursent) {s} chacune?")
C.eJW=new B.b(D.cT,"(?:(?:et|mais|puis) )*(?:(?:mes |les ){n} [a-z\xe0-\xff]+|{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs)) (?:m'ont |me |ont )?(?:donn\xe9|rendu|rembours\xe9|pay\xe9|mis|paient|donnent|doivent|rendent) {s} chacune?")
C.enD=new B.b(D.cT,"(?:(?:et|mais|puis|dont) )*(?<p>{who}) (?:prend|prennent|a pris|ont pris|participe|participent|a particip\xe9|ont particip\xe9|ajoute|a ajout\xe9|(?:m'a |me )?fait? un virement|m'a envoy\xe9|m'envoie|couvre|a couvert) (?:(?:\xe0 hauteur de|pour|de) )?{s}(?: (?:dessus|en charge))?")
C.eiv=new B.b(D.cT,"(?:(?:et|mais|dont|moins) )*{s} (?:(?:sont|\xe9taient|ont \xe9t\xe9) )?(?:pay\xe9e?s?|pris|r\xe9gl\xe9e?s?|avanc\xe9e?s?) par (?<p>{who})")
C.eBB=new B.b(D.iW,"(?:et )?(?:(?:(?:il|elle|on|ils) )?m'(?:a|ont) rendu {s}(?: de monnaie)?(?! (?:pour|de) )|(?:j'ai (?:eu|r\xe9cup\xe9r\xe9|re\xe7u) )?{s} de monnaie|(?:la )?monnaie(?: (?:de|c'\xe9tait))? {s}|rendu {s}(?=$))")
C.eQa=new B.b(D.ev,"(?:et )?(?:j'ai donn\xe9|donn\xe9|pay\xe9 avec|j'ai pay\xe9 avec|avec|sur)(?: (?:un )?billet de)? {s}(?= ?,)")
C.eg_=new B.b(D.ev,"(?<=(?:pay\xe9|r\xe9gl\xe9) .{1,25})avec un billet de {s}")
C.exl=new B.b(D.cU,"(?:et )?chacun (?:a pay\xe9 |paie |paye )?sa part(?=[^\\d]*\\d[\\d.,]*[^\\d]*$)(?<=\\d.*)")
C.elY=new B.b(D.cE,"(?:(?:et|mais|moi|dont|donc) )*(?:ma part(?: (?:c'est|c'\xe9tait|est|\xe9tait|est de|fait|faisait))?|(?:moi )?(?:j'ai|je) (?:n'ai )?(?:pay\xe9|mis|paie|paye|mets) (?:que|seulement|juste)|je dois|je lui dois|(?:moi|dont) (?:j'ai (?:pay\xe9|mis)|je (?:paie|paye|mets))) {s}")
C.efm=new B.b(D.cE,"(?<=(?:\xe9tait|\xe9tions) .{2,10})j'ai (?:mis|pay\xe9) {s}(?= ?$)")
C.eMC=new B.b(D.cE,"(?:(?:et|mais|donc|du coup|au final) )*(?:\xe7a me (?:fait|revient \xe0|co\xfbte)|\xe7a m'a (?:fait|co\xfbt\xe9)|j'en (?:ai )?(?:pay\xe9|mis|paie|paye|mets|dois)|je participe (?:de|\xe0 hauteur de|pour)|j'ai particip\xe9 (?:de|\xe0 hauteur de|pour)|il me reste) {s}(?: (?:\xe0 payer|pour moi|chacune?))?")
C.eIt=new B.b(D.cE,"(?:dont )?{s} (?:de ma poche|\xe0 ma charge|pour ma part|\xe0 payer pour moi)")
C.eg4=new B.b(D.cE,"(?:mais |et |moi )*(?:j'ai|je) (?:pay\xe9|mis|paie|paye|mets) {s} (?:seulement|juste|sur (?:le total|les \\d+))")
C.e9T=new B.b(D.cE,"(?:et )?chacun (?:a pay\xe9 |paie |paye |met |a mis )?{s}")
C.eoZ=new B.b(D.cE,"(?:donc |soit |\xe7a fait )?(?:\xe0 )?{s} (?:par personne|par t\xeate|chacune?(?! (?:sa|la|le|a|paie|paye|son))|sont pour moi)")
C.ePg=new B.b(D.ex,"(?:(?:et|on|a|fait|fais|c'est) )*(?:moiti\xe9[- ]moiti\xe9|moite[- ]moite|fifty[- ]fifty|chacun (?:paie |a pay\xe9 )?(?:la |sa )?moiti\xe9|(?:\xe0 |en )?parts? \xe9gales?|splitt\xe9)")
C.eve=new B.b(D.iV,"(?:et |mais )?(?:{f} (?:pay\xe9e?|prise?|r\xe9gl\xe9e?) par {who}|{who} (?:prend|prennent|a pris|ont pris|couvre|a couvert|avance|avait) {f}(?: (?:en charge|\xe0 sa charge))?)")
C.ei3=new B.b(D.iV,"(?:et |mais )?{who} (?:(?:me|m'a|m'ont|m'en|a|ont|en) )*(?:paie|paient|paye|payent|pay\xe9|mis|met|mettent|rend|rendu|rembourse|remboursent|rembours\xe9|doit|doivent|donn\xe9|r\xe8gle|r\xe9gl\xe9) {f}(?: d(?:u|e la|es) [a-z\xe0-\xff]+$)?")
C.ehZ=new B.b(D.iV,"(?:et |mais |dont )?{f} (?:(?:c'est|c'\xe9tait|est|\xe9tait) )?pour (?!moi){who}(?= ?,|$)")
C.eBP=new B.b(D.h6,"(?:(?:et|mais|moi|je|j'ai|ne|n'ai|paie|paye|pay\xe9|mis|mets|que|juste|seulement|ma part|c'est|c'\xe9tait|\xe0|dont) )*{f}(?: (?:c'est )?(?:pour )?moi)?(?! (?:prix|heure|du (?!total|resto|montant)|de la (?!note|facture)|des (?!courses|frais)|(?:de |d')(?:kilo|litre|heure)))")
C.edX=new B.b(D.cT,"(?:(?:et|mais|puis|dont) )*(?:(?<p>{who}) (?:(?:me|m'a|m'ont|m'en|a|ont|en|d\xe9j\xe0) )*(?:paie|paient|paye|payent|pay\xe9|mis|met|mettent|rend|rendent|rendu|rembourse|remboursent|rembours\xe9|doit|doivent|donn\xe9|donne|r\xe8gle|r\xe9gl\xe9|vir\xe9|avanc\xe9|remis) {s})(?: (?:de \xe7a|l\xe0-dessus|dessus))?")
C.exd=new B.b(D.cT,"(?:(?:et|mais|puis|dont) )*{s} (?:(?:c'est|c'\xe9tait|sont|\xe9taient|est) )?pour (?!moi|[a-z\xe0-\xff]+(?:er|ir|re)(?![a-z\xe0-\xff]))(?<p>{who})(?= ?,|$)")
C.eh0=new B.b(M.oy,"(?:(?:et|\xe0|on|a|j'ai|je|\xe7a|tout) )*(?:partager|partag\xe9e?s?|partage|diviser|divis\xe9e?s?|moiti\xe9[- ]moiti\xe9|cotise|cotis\xe9)(?: \xe7a| tout)? avec (?:(?:mes|les|des) )?{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs|collocs|personnes|voisine?s|cousine?s)")
C.ed3=new B.b(D.ee,"avec (?:(?:mes|les|des) )?{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs|collocs|personnes|voisine?s|cousine?s)")
C.ePc=new B.b(D.h9,"(?:(?:et|\xe0|on|a|se|le|la|les|l'a|\xe7a|tout|donc|j'ai|je) )*(?:divis(?:er|\xe9e?s?|e|ons)|partag(?:er|\xe9e?s?|e|eons)|cotise|cotis\xe9|s'est cotis\xe9s?|s'est mis|splitt\xe9|fait|coup(?:er|\xe9e?s?|e)) (?:(?:\xe7a|tout|l'addition) )?(?:\xe0|en|par|entre)(?: les)? {n}(?: (?:parts?|personnes|amie?s|potes))?")
C.e7d=new B.b(D.h9,"(?:(?:et|on|en|a) )*(?:fait|fais|coup\xe9 en) {n} parts?")
C.edp=new B.b(D.h9,"\xe0 nous {n}")
C.eQH=new B.b(D.ew,"(?:(?:on a )?fait la route )?\xe0 {n}(?= \\d|,| tout)")
C.ebC=new B.b(D.ex,"(?:et )?tout le monde (?:participe|paie|a particip\xe9)")
C.ezb=new B.b(D.h9,"(?:partag\xe9e?s? |divis\xe9e?s? )?entre (?:nous )?{n}(?: (?:personnes|amie?s|potes))?")
C.edB=new B.b(D.ew,"(?<=^(?:\\W|et|aussi|ah|puis)*){n}(?= (?:au|\xe0 la|chez) [a-z\xe0-\xff])")
C.eN6=new B.b(D.ew,"(?<!pour\\s){n} personnes")
C.eKm=new B.b(D.cU,"(?<=\\d.*)chacun(?= ?,|$)")
C.epR=new B.b(D.ew,"(?:(?:et|on|y|nous|c'est|c'\xe9tait(?= pour)) )*(?:(?:on|nous|y) (?:\xe9tait|est|\xe9tions|sommes)(?: all\xe9e?s?)?|all\xe9e?s?|(?:c'est |c'\xe9tait )pour|pour(?! ?[a-z\xe0-\xff0-9]+(?:\\s+personnes)?\\W*$))(?: \xe0)? {n}(?: personnes| dessus)?(?! (?:billets|places|jours|mois|semaines|nuits|heures|euros|paires))")
C.eaW=new B.b(D.ex,"(?:(?:et|on|a|se|le|la|les|l'a|nous|j'ai|je|fait|tout|\xe7a|puis|moi) )*(?:moiti\xe9[- ]moiti\xe9|partageons|partag\xe9e?s?|partage|partager|divis\xe9e?s?|divise|diviser|chacun (?:a pay\xe9 |a r\xe9gl\xe9 |paie |paye )?(?:sa part|la sienne|le sien|sa place)|{who} (?:(?:me|m'a|a) )*(?:pay\xe9|paie|paye|rembours\xe9|rembourse|rendu|r\xe9gl\xe9) (?:sa part|la sienne|le sien|sa place)|(?:(?:je|j'ai) )?(?:n'ai )?(?:paie|paye|pay\xe9|r\xe9gl\xe9) (?:que |juste |seulement )?(?:ma part|la mienne|le mien|ma place|moi|pour moi)|50[- ]50)(?: (?:\xe7a|tout|l'addition))?")
C.ebj=new B.b(D.ee,"(?:avec|entre) (?!(?:la|le|un|une|les|des|mes|carte|paypal|lydia|twint|interac|bancontact) ?)(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)*(?: et (?!moi)(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)?")
C.ezK=new B.b(D.ee,"(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?[a-z\xe0-\xff\u0153-]+)* et (?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?= (?:paient|payent|ont pay\xe9) (?:leur part|la leur))")
C.eaj=new B.b(D.ex,"(?:paient|payent|ont pay\xe9) (?:leur part|la leur)")
C.eoH=new B.b(D.ex,"entre(?= (?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)* et moi)")
C.eoQ=new B.b(D.ee,"(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)*(?= et moi)")
C.egK=new B.b(D.iX,"(?:et moi|(?:il |elle |\xe7a )?co\xfbtait|valait)")
C.cO4=w([C.efN,C.eNE,C.eva,C.ec2,C.ep8,C.eKN,C.ej9,C.eGA,C.eco,C.eQS,C.ec3,C.eMM,C.eOp,C.eIu,C.eed,C.eHh,C.eit,C.e9D,C.ejr,C.ej3,C.eQr,C.e7M,C.exI,C.eJW,C.enD,C.eiv,C.eBB,C.eQa,C.eg_,C.exl,C.elY,C.efm,C.eMC,C.eIt,C.eg4,C.e9T,C.eoZ,C.ePg,C.eve,C.ei3,C.ehZ,C.eBP,C.edX,C.exd,C.eh0,C.ed3,C.ePc,C.e7d,C.edp,C.eQH,C.ebC,C.ezb,C.edB,C.eN6,C.eKm,C.epR,C.eaW,C.ebj,C.ezK,C.eaj,C.eoH,C.eoQ,C.egK],B.a4("F<+(h5,j)>"))
C.cT6=w(["konto","giro","banque","courant","account","bank","checking"],x.s)
C.cV_=w(["compte courant","compte en banque","compte bancaire","compte cheque","compte cheques","compte principal","compte","banque","carte de debit","carte bancaire","carte bleue","carte","cb","compte a vue","compte prive"],x.s)
C.e2o=new F.h7("main","account_balance_rounded",C.cT6,C.cV_)
C.d8E=w(["bargeld","bar","especes","cash","liquide","portefeuille","monnaie"],x.s)
C.cEp=w(["especes","liquide","cash","portefeuille","argent liquide","argent en especes","monnaie","porte-monnaie","porte monnaie","caisse"],x.s)
C.e2t=new F.h7("cash","mdi_cash",C.d8E,C.cEp)
C.cLC=w(["tagesgeld","spar","epargne","saving","livret","tirelire","ldd"],x.s)
C.d3r=w(["compte epargne","compte d epargne","livret a","livret","livret epargne","epargne","economies","tirelire","ldd","ldds","pel","livret jeune"],x.s)
C.e2j=new F.h7("savings","",C.cLC,C.d3r)
C.cC_=w(["paypal","pay pal","compte paypal"],x.s)
C.e2e=new F.h7("paypal","",L.mz,C.cC_)
C.cH5=w(["carte de credit","carte credit","visa","mastercard"],x.s)
C.e2x=new F.h7("credit","",K.Qv,C.cH5)
C.cHl=w(["depot","broker","bourse","actions","titres","aktien","etf","pea"],x.s)
C.d8l=w(["compte titres","pea","bourse","courtier","placements"],x.s)
C.e2d=new F.h7("stocks","",C.cHl,C.d8l)
C.dbF=w([C.e2o,C.e2t,C.e2j,C.e2e,C.e2x,C.e2d],B.a4("F<h7>"))
C.de7=w(["","","deux","trois","quatre","cinq","six","sept","huit","neuf","dix"],x.s)
C.eUT=new B.am(["food","Courses",35,"courses, supermarch\xe9, alimentation, nourriture, \xe9picerie, provisions, march\xe9, hypermarch\xe9, commissions, bouffe"])
C.eUN=new B.am(["eat","Restaurants",16,"restaurants, restaurant, restos, resto, bars, bars et restaurants, caf\xe9s, sorties resto, repas, manger dehors"])
C.eUf=new B.am(["care","Hygi\xe8ne",14,"hygi\xe8ne, beaut\xe9, cosm\xe9tiques, soins, parfumerie, hygi\xe8ne et beaut\xe9, droguerie, soins personnels"])
C.eW6=new B.am(["hair","Coiffeur",25,"coiffeur, coiffure, cheveux, barbier"])
C.eUu=new B.am(["clothes","V\xeatements",45,"v\xeatements, mode, habits, fringues"])
C.eWG=new B.am(["shoes","Chaussures",65,"chaussures, baskets"])
C.eTU=new B.am(["jewelry","Bijoux",60,"bijoux, bijouterie, accessoires"])
C.eTR=new B.am(["tech","High-tech",60,"high tech, high-tech, technologie, \xe9lectronique, informatique, ordinateur, technique, multim\xe9dia"])
C.eUI=new B.am(["phone","T\xe9l\xe9phone",20,"t\xe9l\xe9phone, mobile, portable, t\xe9l\xe9phonie, internet et mobile, forfait"])
C.eUJ=new B.am(["photo","Photo",80,"photo, photos, photographie"])
C.eV6=new B.am(["music","Musique",40,"musique, instruments"])
C.eVx=new B.am(["gaming","Jeux vid\xe9o",45,"jeux vid\xe9o, gaming, jeux"])
C.eTV=new B.am(["office","Bureau",15,"bureau, travail, papeterie, boulot"])
C.eTC=new B.am(["school","\xc9tudes",30,"\xe9tudes, \xe9cole, universit\xe9, fac, \xe9ducation, formation, scolarit\xe9, cours"])
C.eUd=new B.am(["books","Livres",15,"livres, lecture"])
C.eTD=new B.am(["home","M\xe9nage",18,"m\xe9nage, maison, entretien, foyer"])
C.eW1=new B.am(["kitchen","Cuisine",30,"cuisine"])
C.eTj=new B.am(["decor","D\xe9co",35,"d\xe9co, d\xe9coration, am\xe9nagement"])
C.eV_=new B.am(["furniture","Meubles",70,"meubles, mobilier, ameublement, d\xe9co"])
C.eWx=new B.am(["tools","Bricolage",25,"bricolage, outils, travaux, r\xe9parations, quincaillerie"])
C.eVL=new B.am(["garden","Jardin",25,"jardin, jardinage, plantes"])
C.eV7=new B.am(["crafts","Loisirs cr\xe9atifs",15,"loisirs cr\xe9atifs, couture"])
C.eVq=new B.am(["hobby","Hobbies",30,"hobbies, hobby, passions"])
C.eWQ=new B.am(["fun","Loisirs",25,"loisirs, loisir, sorties, divertissement, temps libre, activit\xe9s, culture"])
C.eWi=new B.am(["party","F\xeate",30,"f\xeate, f\xeates, soir\xe9es"])
C.eVI=new B.am(["sport","Sport",35,"sport, sports, salle de sport, fitness"])
C.eTe=new B.am(["outdoor","Plein air",50,"plein air, camping, montagne, randonn\xe9e"])
C.eUA=new B.am(["bike","V\xe9lo",40,"v\xe9lo, v\xe9los, cyclisme"])
C.eUL=new B.am(["fuel","Carburant",50,"carburant, essence, plein, gazole"])
C.eWa=new B.am(["parking","Parking",5,"parking, stationnement"])
C.eWp=new B.am(["car","Voiture",80,"voiture, auto, v\xe9hicule, moto, char"])
C.eUP=new B.am(["transit","Transports",12,"transports, transport, transports en commun, mobilit\xe9, d\xe9placements, taxis"])
C.eVz=new B.am(["travel","Voyages",180,"voyages, voyage, vacances"])
C.eWf=new B.am(["kids","Enfants",25,"enfants, enfant, b\xe9b\xe9, famille, gamins, fils, fille"])
C.eWA=new B.am(["toys","Jouets",20,"jouets"])
C.eT6=new B.am(["pets","Animaux",30,"animaux, animal, animaux de compagnie"])
C.eU3=new B.am(["health","Sant\xe9",22,"sant\xe9, pharmacie, m\xe9decin, m\xe9decins, m\xe9dical, m\xe9dicaments"])
C.eTi=new B.am(["subs","Abonnements",13,"abonnements, abonnement"])
C.eVi=new B.am(["gifts","Cadeaux",30,"cadeaux, cadeau, dons"])
C.eW9=new B.am(["smoke","Tabac",11,"tabac, cigarettes, clopes"])
C.eT3=new B.am(["power","\xc9lectricit\xe9",70,"\xe9lectricit\xe9, \xe9nergie, gaz, gaz et \xe9lectricit\xe9"])
C.eVc=new B.am(["housing","Logement",300,"logement, loyer, logement et loyer, appartement, appart, maison, factures, charges, frais fixes"])
C.eVw=new B.am(["insurance","Assurances",60,"assurances, assurance"])
C.eTB=new B.am(["savings","\xc9pargne",100,"\xe9pargne, \xe9conomies, investissements, placements"])
C.eV0=new B.am(["income","Salaire",1800,"salaire, paie, revenus, revenu, rentr\xe9es"])
C.eVX=new B.am(["post","Poste",8,"poste, courrier, envois"])
C.eUn=new B.am(["gov","Imp\xf4ts",40,"imp\xf4ts, taxes, d\xe9marches, administratif, amendes"])
C.dsq=w([C.eUT,C.eUN,C.eUf,C.eW6,C.eUu,C.eWG,C.eTU,C.eTR,C.eUI,C.eUJ,C.eV6,C.eVx,C.eTV,C.eTC,C.eUd,C.eTD,C.eW1,C.eTj,C.eV_,C.eWx,C.eVL,C.eV7,C.eVq,C.eWQ,C.eWi,C.eVI,C.eTe,C.eUA,C.eUL,C.eWa,C.eWp,C.eUP,C.eVz,C.eWf,C.eWA,C.eT6,C.eU3,C.eTi,C.eVi,C.eW9,C.eT3,C.eVc,C.eVw,C.eTB,C.eV0,C.eVX,C.eUn],B.a4("F<+(j,j,r,j)>"))
C.dWh={"les deux tiers":0,"deux tiers":1,"les trois quarts":2,"trois quarts":3,"l'autre moiti\xe9":4,"la moiti\xe9":5,"moiti\xe9":6,"un tiers":7,"le tiers":8,"un quart":9,"le quart":10}
C.dNk=new B.Y(C.dWh,[1.5,1.5,1.3333333333333333,1.3333333333333333,2,2,2,3,3,4,4],B.a4("Y<j,ex>"))
C.dX6={dizaine:0,douzaine:1,quinzaine:2,vingtaine:3,trentaine:4,quarantaine:5,cinquantaine:6,soixantaine:7,centaine:8}
C.Xk=new B.Y(C.dX6,["10","12","15","20","30","40","50","60","100"],x.w)
C.dWo={but:0,metro:1,match:2,casa:3,trafic:4,okay:5,boulanger:6}
C.Xo=new B.Y(C.dWo,["but_shop","metro_super","match_super","casa_shop","trafic_shop","okay_super","boulanger_shop"],x.w)
C.dSZ={"chaque trimestre|tous les trimestres|trimestriel(?:le|lement)?|(?:une fois )?par trimestre":0,"chaque semestre|tous les semestres|semestriel(?:le|lement)?|(?:2|deux) fois par an":1,"(?:aux|toutes les|a toutes les|chaque|par) (?:2|deux) semaines|bimensuel(?:le|lement)?|une semaine sur (?:2|deux)|(?:2|deux) fois par mois":2,"bimestriel(?:le|lement)?|un mois sur (?:2|deux)":3,"(?:(?:une fois )?(?:chaque mois|tous les mois|par mois|au mois)|mensuel(?:le|lement|s|les)?|mensualite)":4,"(?:une fois )?(?:chaque semaine|toutes les semaines|par semaine)|hebdomadaire(?:ment)?|a la semaine":5,"(?:aux|a tous les) (?:4|quatre) semaines":6,"chaque jour|tous les jours|quotidien(?:ne|nement)?|par jour":7,"(?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)":8,"(?:c est |comme |en )?(?:un |une )?(?:depense|paiement|operation|charge|prelevement|frais) (?:fixe|recurrente?|reguliere?|automatique)|(?:c est |comme |en )(?:un )?recurrent|recurrente?":9}
C.esR=new B.b(E.aQ,4)
C.dO7=new B.Y(C.dSZ,[H.l8,H.l9,H.l7,I.r6,H.fe,H.l6,C.esR,H.l5,H.la,H.fe],B.a4("Y<j,+(ef,l)>"))
C.dSw={janvier:0,fevrier:1,mars:2,avril:3,mai:4,juin:5,juillet:6,aout:7,septembre:8,octobre:9,novembre:10,decembre:11}
C.kN=new B.Y(C.dSw,[1,2,3,4,5,6,7,8,9,10,11,12],x.I)
C.dVL={vingt:0,vingts:1,trente:2,quarante:3,cinquante:4,soixante:5,septante:6,huitante:7,octante:8,nonante:9}
C.Xu=new B.Y(C.dVL,[20,20,30,40,50,60,70,80,80,90],x.I)
C.dZE={lundi:0,mardi:1,mercredi:2,jeudi:3,vendredi:4,samedi:5,dimanche:6}
C.qE=new B.Y(C.dZE,[1,2,3,4,5,6,7],x.I)
C.dZm={deux:0,trois:1,quatre:2,cinq:3,six:4,sept:5,huit:6,neuf:7,dix:8}
C.dQo=new B.Y(C.dZm,[2,3,4,5,6,7,8,9,10],x.I)
C.dXM={"premiere?":0,"(?:deuxieme|seconde?)":1,troisieme:2,quatrieme:3,"derniere?":4,"(?:avant ?-?dernier|precedent|precedente|autre|avant derniere)":5,"(?:du|au) milieu":6,"plus (?:chere?|grosse?|grande?|elevee?)":7,"(?:moins chere?|plus petite?|plus basse?)":8}
C.dQu=new B.Y(C.dXM,[D.tf,D.tg,D.th,D.ti,D.tj,D.ln,D.tk,D.tl,D.tm],B.a4("Y<j,kG>"))
C.dXR={"ma\xefs":0,"p\xe2t\xe9":1,"p\xe2t\xe9s":2,"o\xf9":3,"l\xe0":4,"d\xfb":5,"retir\xe9":6,"retir\xe9s":7,"retir\xe9e":8,"chang\xe9":9,"pass\xe9":10,"not\xe9":11,"r\xe9gl\xe9":12,"r\xe9gl\xe9e":13,"\xe9pargn\xe9":14,"avanc\xe9":15,"laiss\xe9":16,"laiss\xe9e":17,"compt\xe9":18,"recharg\xe9":19,"plac\xe9":20,"visit\xe9":21,"f\xeat\xe9":22,oranges:23,actions:24}
C.dR6=new B.Y(C.dXR,["mais_","pate_","pate_","ou_","la_","du","retire_v","retire_v","retire_v","change_v","passe_v","note_v","regle_v","regle_v","epargne_v","avance_v","laisse_v","laisse_v","compte_v","recharge_v","place_v","visite_v","fete_v","orange_fruits","actions_bourse"],x.w)
C.dXz={zero:0,un:1,une:2,deux:3,trois:4,quatre:5,cinq:6,six:7,sept:8,huit:9,neuf:10,dix:11,onze:12,douze:13,treize:14,quatorze:15,quinze:16,seize:17}
C.zY=new B.Y(C.dXz,[0,1,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],x.I)
C.dTo={mon:0,ma:1,mes:2,et:3,le:4,la:5}
C.f_f=new B.a2(C.dTo,6,B.a4("a2<j>"))})();(function lazyInitializers(){var w=a.lazyFinal
w($,"ffS","e37",()=>{var v="m'a rembours\xe9",u="remboursement "
return B.d([F.aX("^\\W*(?:(?:et|aussi|puis|ah|ensuite) )*j'ai (?:gagn\xe9|vendu|rendu|renvoy\xe9) [^\\d,\u20ac$]*?(?:mais|et|puis) (?:j'ai )?(?:pay\xe9|achet\xe9|pris) (?!{s})",""),F.aX("remboursement (?:du|de mon|d'un) (?:pr\xeat|cr\xe9dit)","pr\xeat"),F.aX("(?:pour )?(?:f\xeater|c\xe9l\xe9brer|arroser) (?:(?:la|une) vente|(?:que )?j'ai (?:vendu|gagn\xe9|touch\xe9))[^\\d,\u20ac$]*",""),F.aX("(?:parce que|car|comme|vu que) j'ai (?:rendu|renvoy\xe9|retourn\xe9) (?:l'autre|(?:les|le|la) (?:autres?|vieux|vieille|premi(?:er|\xe8re)s?|ancienn?e?s?))",""),F.aX("(?:j'ai )?(?:gagn\xe9|pris) (?:du |des )(?:poids|kilos|muscles?|temps)(?: (?:donc|alors|du coup))?",""),F.aX("(?:pour )?(?:f\xeater|c\xe9l\xe9brer|arroser) (?:ma |mon |la |le |une |un )(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))?",""),F.aX("avec (?:l'argent (?:de |du |des )?)?(?:ma |mon |la |le |les |mes )?(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))?",""),F.aX("(?:j'ai )?(?:d\xe9pens\xe9|claqu\xe9|utilis\xe9) (?:ma |mon |la |le |les |mes )(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))? (?:pour|dans|en)","d\xe9pens\xe9"),F.aX("imp\xf4ts? sur (?:le|les) revenus?","imp\xf4ts"),F.aX("pour (?:bien )?(?:n\xe9gocier|demander) (?:son|mon|un|une) (?:salaire|augmentation)",""),F.aX("pour gagner (?:de l'argent|plus|sa vie)",""),F.aX("sans int\xe9r\xeats?",""),F.aX("(?:\xe9taient|\xe9tait|c'\xe9tait|sont) (?:d\xe9j\xe0 |tout |toutes |tous )*(?:vendue?s?|complet|\xe9puis\xe9e?s?)(?: (?:alors|donc|du coup))?",""),F.aX("commission (?:de l'|d'|de |du )?(?:agence|agent|courtier)(?: immobili(?:\xe8re|er))?","loyer agence"),F.aX("assurance (?:annulation|remboursement|retour)","assurance"),F.aX("(?:frais|port|co\xfbts?) (?:de|du|pour le) (?:retour|renvoi)","frais de port"),F.aX("(?:j'ai |on a )?(?:re\xe7u|r\xe9cup\xe9r\xe9) (?:ma commande|mon colis|la commande|le colis|une facture|la facture|ma facture)(?: (?:de|d'|chez|du))?",""),F.aX("(?:j'ai |on a |nous avons )?(?:rendu|ramen\xe9|rapport\xe9) (?:la |le |les |des |ma |mes )((?:(?:voiture|camionnette|scooter|v\xe9lo|trottinette) (?:de location|lou\xe9e?)|livres? (?:\xe0|de) la biblioth\xe8que)),?(?: et)?(?: (?:j'ai |on a )?(?:pay\xe9|r\xe9gl\xe9))?(?= {s}| {w} {s})","$1"),F.aX("(?:(?:mais|et|que) )?(?:{w} )?(?:me|m'|va me|doit me|doit encore me) ?(?:l[ea]s? )?(?:remboursera|remboursera|rendra|paiera|rembourser|rendre)(?: (?:\xe7a|plus tard|demain|bient\xf4t))?(?![\\s,]*(?:{s}|(?:la|sa|une) (?:moiti\xe9|part)|un tiers))",""),F.aX("(?:(?:mais|et) )?(?:pas encore|jamais|toujours pas) (?:\xe9t\xe9 )?(?:rembours\xe9e?s?|rendue?s?|re\xe7ue?s?|pay\xe9e?s?|vendue?s?)",""),F.aX("(?:mais |et )?(?:ils |on )?ne? ?m'?(?:a|ont) (?:pas|toujours pas|jamais) (?:rembours\xe9e?s?|rendu)",""),F.aX("(?:parce qu'|car )(?:ils?|on|elle) (?:m' ?)?(?:ont|a|avaient|avait) (?:d\xe9bit\xe9|factur\xe9|pr\xe9lev\xe9|compt\xe9|pay\xe9) (?:deux fois|en double|en trop|trop)",""),F.aX("vide-greniers?","brocante"),F.aX("(?:mon |ma )patronn?e? (?=m'a )","mon chef "),F.aX("m'a (?:donn\xe9|vers\xe9|fil\xe9) ({s}) de prime","m'a donn\xe9 $1 de bonus"),F.aX("consigne (?:des )?bouteilles","bouteilles"),F.aX("(?:subvention|aide) (?:de la|du|de l') ?(?:mairie|gouvernement|\xe9tat|r\xe9gion|commune|d\xe9partement)","allocation"),F.aX("(caution|consigne) (?:rendue|r\xe9cup\xe9r\xe9e|rembours\xe9e)","on m'a rendu la $1"),F.aX("m'(?:a|ont) (?:indemnis\xe9e?|d\xe9dommag\xe9e?)(?: de)?",v),F.aX("je me suis fait ({s}) (?:en |avec )?","gagn\xe9 $1 "),F.aX("m'a (?:re)?cr\xe9dit\xe9(?: de)?",v),F.aX("solde de tout compte","prime"),F.aX("retour (?=(?:amazon|zalando|zara|shein|asos|ikea|d\xe9cathlon|fnac|h&m|vinted|cdiscount|la redoute))",u),F.aX("(?:j'ai |on a )?(?:emprunt\xe9|emprunt\xe9s) ({s}) \xe0 ((?:mon |ma |mes )?{w})","$2 m'a donn\xe9 $1"),F.aX("(?:j'ai )?(?:eu|re\xe7u|touch\xe9|fait) ({s}) (?:de|en) pourboires?","gagn\xe9 $1"),F.aX("(?:j'ai )?(?:gard\xe9|babysitt\xe9) (?:les|des) enfants(?: (?:de|du|des|d') ?{w})?,?(?: et)? (?:j'ai )?(?:eu|re\xe7u|touch\xe9|gagn\xe9)","gagn\xe9"),F.aX("(?<!\\d.*)(?:(?:et|donc|alors) )?je (?:l'|les )(?:ai )?(?:rendue?s?|renvoy\xe9e?s?|retourn\xe9e?s?|ramen\xe9e?s?|rapport\xe9e?s?)(?=[\\s,]+{s}\\W*$)"," remboursement "),F.aX("^\\W*(?:un )?avoir (?:de )?(?={s}\\W*$)",u),F.aX("avoir (?=(?:d'|de |du |chez )?(?:edf|engie|orange|sfr|free|bouygues|zara|ikea|amazon|fnac|d\xe9cathlon|veolia))",u),F.aX("(?:j'ai |on a )?sous-lou(?:\xe9|er|e)","vendu"),F.aX("{w} m'a (?:rachet\xe9|achet\xe9) (?:le|la|les|mon|ma|mes) ({t})(?: (?:pour|\xe0))? (?={s})","vendu $1 "),F.aX("(?:j'ai |on a )?(?:r\xe9cup\xe9r\xe9|eu) (?:la|ma|notre) caution","on m'a rendu la caution"),F.aX("(?:j'ai |on a )?(?:renvoy\xe9|retourn\xe9|rapport\xe9|ramen\xe9) (?=(?:un|une|le|la|les|des|mon|ma|mes) )","j'ai rendu ")],B.a4("F<+(d_,j(e4))>"))})
w($,"ffV","e39",()=>F.cOQ("ramen\xe9|rendu|renvoy\xe9|retourn\xe9|rapport\xe9|remboursement|rembours\xe9e?|vendue?s?|vente|r\xe9cup\xe9r\xe9","(?:frais de )?(?:port|livraison|dossier|envoi|m\xe9nage|nettoyage|retour)|frais|commission|r\xe9parations?|d\xe9g\xe2ts","moins|ils ont gard\xe9|ont gard\xe9|m'ont (?:retenu|pris|factur\xe9)|en d\xe9duisant|apr\xe8s","pas|jamais|encore|vais|veux","de|du|des|d|pour|la|le|les|en|un|une|et|mais|sur|que|vinted|leboncoin|ebay|pay\xe9|j'ai|euros"))
w($,"f7k","d_B",()=>{var v=C.kN.gci()
return"("+v.ad(v,"|")+")"})
w($,"ew6","dqX",()=>A.e7G())
w($,"ffY","e3c",()=>F.blP("on m'a (?:rembours\xe9|rendu|vers\xe9)|mutuelle|s\xe9cu|assurances?|efface|supprime|enl\xe8ve|annule|change|corrige|pardon|je veux dire|une? autre|en fait|finalement non|chaque (?:mois|semaine|jour)|par (?:mois|semaine|jour|an)|tous les|toutes les|mensuel(?:le)?|salaire|prime|vendue?s?|revendue?s?|je (?:l'|les )ai (?:rendue?s?|renvoy\xe9e?s?)|j'ai rendu|gagn\xe9|gratuite?s?|offerte?s?|anniversaire|no\xebl|la prochaine fois|(?:m\xe8re|p\xe8re|parents|maman|papa|mamie|papi|papy|grand-?m\xe8re|grand-?p\xe8re|tante|oncle|patron|chef|employeur) (?:m'a|m'ont|me) (?:donn\xe9|fil\xe9|donne|donnent|vir\xe9)","centimes?|cents?|sous",C.dQo,C.cO4,"euros?|balles|francs?|dollars?|piastres?","(\\d+)\\s*(?:\u20ac|euros?|francs?|dollars?|piastres?)\\s+(?:et\\s+)?(\\d\\d)(?!\\s*(?:%|pour|euros?|francs?|dollars?|piastres?|\u20ac|de(?![a-z\xe0-\xff])|d'|avec|par))","aussi|ensuite|puis|alors|ah|euh|et|mais|donc|alors|puis|en|avec|de|du|des|pour|\xe0|au|entre|que|un|une|le|la|les",C.dNk,"(?:c'|\xe7a )?(?:\xe9tait|\xe9taient|est|sont|a co\xfbt\xe9|ont co\xfbt\xe9|fait|faisait)","(?!(?:moi|je|j'ai|me|on|nous|il|elle|ils|elles|\xe7a|que|qui|et|a|ai|ont|pas|ne|non|chacun|addition|l'addition|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|part|c'est|c'\xe9tait|au|en)(?![a-z\xe0-\xff]))(?:(?:mon|ma|mes|le|la|les|un|une) )?[a-z\xe0-\xff\u0153-]+(?: de (?:classe|travail|bureau))?"))
w($,"f4K","dUI",()=>A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:m\xe8re|p\xe8re|maman|papa|mamie|papi|papy|m\xe9m\xe9|p\xe9p\xe9|grand-?m\xe8re|grand-?p\xe8re|tante|oncle|marraine|parrain)\\s+(?:m'a|me)\\s+donn\xe9?e?(?![a-z\xe0-\xff\u0153])"))
w($,"ffX","e3b",()=>A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:avec|moins|et|mais|j'avais|j'ai\\s+eu|il\\s+y\\s+avait|c'\xe9tait|\xe0|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:une?\\s+|la\\s+)?(?:(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)\\s+(?:de\\s+)?)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)(?:\\s+(?:de\\s+)?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne|moins))?(?!\\s+de\\s+pourboire)"))
w($,"ffW","e3a",()=>A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et|plus|avec|j'ai\\s+laiss\xe9|on\\s+a\\s+laiss\xe9|ajoute|rajoute)\\s+)*(?:un\\s+|les\\s+)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+de\\s+pourboire(?:\\s+en\\s+plus)?(?![a-z\xe0-\xff\u0153])"))
w($,"fg_","e3e",()=>B.d([new B.b(A.dW("^\\W*(?:(?:et|mais|finalement)\\s+)*(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:\xe0|de)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:je\\s+(?:le|la|les)\\s+(?:rends|renvoie|retourne|ram\xe8ne)|je\\s+l'ai\\s+rendue?|je\\s+les\\s+ai\\s+rendue?s)(?=\\W*$)"),new A.cJw()),new B.b(A.dW("^\\W*(?:(?:finalement|en\\s+fait|mais)[\\s,]+)+(?:((?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+)\\s+non|(?:non\\s+)?pas\\s+((?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+))(?=\\W*$)"),new A.cJx()),new B.b(A.dW("(?<=mutuelle|s\xe9cu|assurance)\\s+(?:me\\s+)?(?:prend|couvre|paie)(?=\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))"),new A.cJy()),new B.b(A.dW("j'ai\\s+donn\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:gardez|j'ai\\s+laiss\xe9)\\s+la\\s+monnaie"),new A.cJJ()),new B.b(A.dW("^\\W*(?:on\\s+a\\s+|j'ai\\s+)?arrondi\\s+\xe0\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJU()),new B.b(A.dW("(?<=\\d(?:\\s+euros?)?)[\\s,]+(?:la\\s+)?moiti\xe9\\s+(?:du|de\\s+la|des)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:est|sont|\xe9tait|\xe9taient)(?![a-z\xe0-\xff\u0153])\\D*$"),new A.cK4()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:(?:\xe0\\s+)?moins\\s+|(?:une\\s+|la\\s+)?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)\\s+(?:de\\s+)?|sold\xe9e?s?\\s+\xe0\\s+(?:moins\\s+)?|-\\s*)(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)(?:\\s+de\\s+(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))?"),new A.cKd()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+(?:de\\s+(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne|moins)|en\\s+moins)(?![a-z\xe0-\xff\u0153])"),new A.cKe()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:\xe0\\s+)?(?:la\\s+)?moiti\xe9\\s+prix(?![a-z\xe0-\xff\u0153])"),new A.cKf()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:un\\s+|une\\s+|le\\s+|la\\s+|ma\\s+|mon\\s+)?(?:bon(?:\\s+d'achat|\\s+de\\s+r\xe9duction)?|carte\\s+cadeau|ch\xe8que\\s+cadeau|coupon|r\xe9duction|remise|rabais|ristourne)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKg()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:moins\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+(?:de\\s+(?:r\xe9duction|remise|rabais|ristourne|bon|bons)|en\\s+bons?(?:\\s+d'achat)?|avec\\s+(?:le|un|mon)\\s+(?:bon|coupon))(?![a-z\xe0-\xff\u0153])"),new A.cKh()),new B.b(A.dW("^\\W*(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:un\\s+|une\\s+|le\\s+|la\\s+)?(?:bon(?:\\s+d'achat|\\s+de\\s+r\xe9duction)|ch\xe8que\\s+cadeau|coupon|r\xe9duction|remise|rabais|ristourne)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJz()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+)?(?:au\\s+lieu\\s+de|avant\\s+c'\xe9tait|\xe7a\\s+co\xfbtait|\xe7a\\s+valait)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=(?:\\s+chez\\s+[a-z\xe0-\xff\u0153&'\u2019-]+)?\\W*$)"),new A.cJA()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+)?(?:je\\s+l'ai\\s+(?:eue?|pay\xe9e?)|sold\xe9e?s?|baiss\xe9e?s?|r\xe9duite?s?|en\\s+(?:promo|solde)s?)\\s+(?:\xe0\\s+|pour\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJB()),new B.b(A.dW("(?:avec\\s+|donn\xe9\\s+)?un\\s+billet\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:et\\s+)?(?:(?:il|elle|on|ils|elles)\\s+)?m'(?:a|ont)\\s+rendu\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJC()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?j'ai\\s+donn\xe9\\s+(?:un\\s+billet\\s+de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?:[\\s,]+(?:et\\s+)?(?:il|elle|on|ils)\\s+m'(?:a|ont)\\s+rendu\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))?(?=\\W*$)"),new A.cJD()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:mais\\s+|et\\s+)+(?:mon\\s+|ma\\s+|un\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:m'a\\s+(?:d\xe9j\xe0\\s+)?(?:rendu|rembours\xe9|donn\xe9|vir\xe9|pay\xe9)|me\\s+(?:rend|rembourse|donne|doit|vire))\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJE()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:(?:mais|et|dont|moi)\\s+)*(?:ma\\s+part\\s+(?:(?:c'est|c'\xe9tait|est|\xe9tait|fait|faisait)\\s+(?:de\\s+)?)?|(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:mis|pay\xe9|mets|paie|paye)\\s+(?:que|seulement|juste)\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJF()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:pour|\xe0)\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:mais\\s+|et\\s+)?(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:pay\xe9|paie|paye|r\xe9gl\xe9)\\s+(?:seulement\\s+|juste\\s+|que\\s+)?(?:ma\\s+(?:place|part)|la\\s+mienne)(?=\\W*$)"),new A.cJG()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:mais\\s+|et\\s+)?(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:pay\xe9|paie|paye|r\xe9gl\xe9)\\s+(?:seulement\\s+|juste\\s+|que\\s+)(?:ma\\s+(?:place|part)|la\\s+mienne)(?=\\W*$)"),new A.cJH()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:\xe0\\s+|on\\s+(?:a\\s+)?)?(?:divis(?:er|\xe9e?s?|e)|partag(?:er|\xe9e?s?|e))\\s+(?:en|par|entre|\xe0)\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)(?:\\s+personnes)?(?=\\W*$)"),new A.cJI()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:que\\s+)?(?:j'ai|on\\s+a|je|on)\\s+)?(?:partag\xe9e?s?|partage|divis\xe9e?s?|divise)\\s+(?:\xe7a\\s+|tout\\s+)?avec\\s+(?:mes\\s+|les\\s+)?(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+"),new A.cJK()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+|et\\s+)?avec\\s+(?:le\\s+)?pourboire\\s+(?:\xe7a\\s+fait\\s+|c'est\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJL()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+)?moiti\xe9\\s+(?:c'est\\s+|est\\s+)?(?:pour|\xe0)\\s+(?!moi)(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+(?=\\W*$)"),new A.cJM()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)?note\\s+(?:du|de\\s+la)\\s+(?=(?:resto|restaurant|bar|caf\xe9|bistrot)(?![a-z\xe0-\xff\u0153]))"),new A.cJN()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)?note(?=\\s+(?:du|de\\s+la|chez)\\s+(?:resto|restaurant|bar|garage|caf\xe9|bistrot|h\xf4tel|dentiste)(?![a-z\xe0-\xff\u0153]))"),new A.cJO()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)note(?=\\s+(?:du|de|d'|des|chez)\\s*[a-z\xe0-\xff])"),new A.cJP()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:en\\s+fait\\s+)?note\\s+aussi(?![a-z\xe0-\xff\u0153])"),new A.cJQ()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:chambre|bureau|appartement)\\s+(?:num\xe9ro\\s+)?\\d{1,4}\\s+(?:au|\xe0)\\s+(?:\\S+\\s+)?\xe9tage(?![a-z\xe0-\xff\u0153])"),new A.cJR()),new B.b(A.dW("^\\W*(?:mais\\s+)?(?:(?:il|elle|ils|elles|c')\\s*(?:est|\xe9tait|sont|\xe9taient)\\s+|finalement\\s+)?(?:sold\xe9e?s?|en\\s+(?:promo|solde)s?|baiss\xe9e?s?)\\s+(?:\xe0\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJS()),new B.b(A.dW("^\\W*(?:mais\\s+|et\\s+)?je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|renvoy\xe9e?s?|retourn\xe9e?s?|ramen\xe9e?s?)[\\s,]+(?:et\\s+)?(?:rembours\xe9e?s?|on\\s+m'a\\s+(?:tout\\s+)?rembours\xe9)(?=\\W*$)"),new A.cJT()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:un|le)\\s+(tiers|quart)\\s+(?:c'est\\s+(?:moi|pour\\s+moi)|pour\\s+moi)(?=\\W*$)|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai\\s+pay\xe9|je\\s+paie|je\\s+paye)\\s+(?:un|le)\\s+(tiers|quart)(?=\\W*$)"),new A.cJV()),new B.b(A.dW("^\\W*(?:et\\s+)?(?:j'ai|on\\s+a)\\s+laiss\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJW()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+|et\\s+|dont\\s+)?(?:mon\\s+|ma\\s+)?(?!(?:on|il|elle|qui|y|j'ai|chacun)(?![a-z\xe0-\xff\u0153]))([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:a\\s+(?:pay\xe9|mis|r\xe9gl\xe9)|paie|paye|met)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJX()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+(?:\xe9tait|est)|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:(?:et\\s+)?chacun\\s+(?:a\\s+pay\xe9\\s+|paie\\s+|paye\\s+)?(?:sa\\s+part|pour\\s+soi)|dessus|\xe0\\s+payer)(?=\\W*$)"),new A.cJY()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:j'ai\\s+)?(?:pay\xe9\\s+)?(?:aussi\\s+)?(?:pour|celui\\s+de|celle\\s+de)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+(?:donc|soit|\xe7a\\s+fait)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJZ()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+|mais\\s+)?(?:mon\\s+|ma\\s+)?(?!(?:on|il|elle|qui|j'ai)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:paie|paye|met|a\\s+pay\xe9|a\\s+mis)\\s+(?:la\\s+|l'autre\\s+)?moiti\xe9(?![a-z\xe0-\xff\u0153])"),new A.cK_()),new B.b(A.dW("(?<=\\d(?:\\s+euros?)?)[\\s,]+(?:et\\s+)?(?:(?:j'ai\\s+)?pay\xe9\\s+)?avec\\s+un\\s+billet\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W|$)"),new A.cK0()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+\xe0\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)(?=\\W*$)"),new A.cK1()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:et\\s+|mais\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:m'a\\s+(?:rendu|rembours\xe9|pay\xe9|donn\xe9)|a\\s+pay\xe9|paie|me\\s+rend)\\s+sa\\s+part[\\s,]+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cK2()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?chacun\\s+(?:a\\s+pay\xe9|paie|paye|met|a\\s+mis)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cK3()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+pour\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:mais\\s+|et\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:a\\s+pay\xe9|paie|paye)\\s+(?:la\\s+sienne|sa\\s+(?:part|place))(?=\\W*$)"),new A.cK5()),new B.b(A.dW("^\\W*(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:des\\s+|mes\\s+)?bons\\s+(?:de\\s+|pour\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cK6()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:et|plus|avec)\\s+)*(?:un\\s+)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+de\\s+pourboire(?:\\s+en\\s+plus)?(?![a-z\xe0-\xff\u0153])"),new A.cK7()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai\\s+)?donn\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:(?:il|elle|on|ils)\\s+m'(?:a|ont)\\s+rendu\\s+|(?:j'ai\\s+)?(?:eu|re\xe7u|r\xe9cup\xe9r\xe9)\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+de\\s+monnaie(?=\\W*$)"),new A.cK8()),new B.b(A.dW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+entre\\s+((?:[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+){1,6}?)et\\s+moi(?=\\W*$)"),new A.cK9()),new B.b(A.dW("(?<![a-z\xe0-\xff\u0153'\u2019])(?:r\xe9gl\xe9|pay\xe9|facture\\s+d(?:e\\s+)?)\\s*(?:l')?eau(?=[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))"),new A.cKa()),new B.b(A.dW("(?<=\\d(?:\\s+euros?)?)[\\s,]+pour\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)\\s+(?:mois|jours|semaines)(?=\\W*$)"),new A.cKb()),new B.b(A.dW("^\\W*(?:et\\s+)?moins\\s+(?:un\\s+|le\\s+)?(?:retour|avoir)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKc())],B.a4("F<+(d_,j(e4))>")))
w($,"f7d","azk",()=>B.c("^(?:euros?|eur|e|balles|dollars?|usd|cad|francs?|chf|piastres?)$",!0,!1,!1))
w($,"f1R","dap",()=>B.c("^(?:centimes?|cents|cts?)$",!0,!1,!1))
w($,"fbZ","e_Z",()=>B.c("(?<=\\d\\s|(?:vingt|trente|quarante|cinquante|soixante|cinq|dix)\\s)sous(?=\\s+(?:de|chez|pour)(?:\\s|$)|\\W*$)",!1,!1,!1))
w($,"f9R","dZ3",()=>B.c("([\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,']\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|(?:er|\xe8re|ere|\xe8me|eme|nde?|e|k)(?![\\w\xe0-\xff])|[\xba\xb0])?|[a-z\xe0-\xf6\xf8-\xff\u0153][\\w\xe0-\xf6\xf8-\xff\u0153'&+-]*(?:\\.(?:com|net)(?![\\w]))?|&|[.,;:!?]",!1,!1,!1))
w($,"f2d","dSA",()=>B.c("(?<![a-z\xe0-\xff\u0153\\d_])(?:(?:il est|\xe0|a|vers|jusqu'\xe0|d\xe8s|de|avant|apr\xe8s|pour|depuis)\\s+)?(?:\\d{1,2}\\s?h(?:\\s?\\d\\d)?(?![a-z\xe0-\xff\u0153_])|(?<=(?:\xe0|vers|d\xe8s|avant|apr\xe8s)\\s)\\d{1,2}\\s+heures?\\s+\\d\\d(?!\\s*(?:\u20ac|euros?|[.,]\\d|\\d))|(?:\\d{1,2}|(?:une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|dix-sept|dix-huit|dix-neuf|vingt|vingt et une|vingt-deux|vingt-trois))\\s+heures?(?![a-z\xe0-\xff\u0153_])|(?<=(?:\xe0|vers|d\xe8s|avant|apr\xe8s)\\s)\\d{1,2}:\\d\\d(?!\\d)|(?<=(?:\xe0|a|vers)\\s)(?:midi|minuit)(?![a-z\xe0-\xff\u0153_]))(?:\\s+(?:et|moins)\\s+(?:demie?|quart|le quart|dix|vingt|cinq)(?![a-z\xe0-\xff\u0153_]))?(?:\\s+(?:du matin|du soir|de l'apr\xe8s-midi|pile)(?![a-z\xe0-\xff\u0153_]))?",!1,!1,!1))
w($,"f7E","dX0",()=>{var v,u,t,s,r=B.d([],B.a4("F<+(d_,j(e4))>"))
for(v=C.Xk.gci(),v=[new B.b("aujourd['\\s]?hui",new A.cuD()),new B.b("avant[\\s-]hier",new A.cuE()),new B.b("apr\xe8s[\\s-]demain|apres[\\s-]demain",new A.cuP()),new B.b("apr\xe8s[\\s-]?midi|apres[\\s-]?midi|aprem(?![a-z])",new A.cv_()),new B.b("quelqu'un",new A.cva()),new B.b("(?:five|5)\\s+guys",new A.cvl()),new B.b("(chez|station)\\s+total(?!\\s+(?:de|\\d+[.,]?\\d*\\s+pour))",new A.cvw()),new B.b("(?:office|microsoft)\\s+365",new A.cvE()),new B.b("trading\\s+212",new A.cvF()),new B.b("optic(?:al)?\\s+2\\s?000",new A.cvG()),new B.b("sport\\s+2\\s?000",new A.cuF()),new B.b("auto\\s?5(?![\\d.,])",new A.cuG()),new B.b("d'(?=\\d)",new A.cuH()),new B.b("(?:une\\s+(?:petite\\s+|bonne\\s+)?)?("+v.ad(v,"|")+")(?:\\s+(?:de\\s+|d')?(?=euros|balles|francs|dollars|jours)|(?=\\s+(?:chez|\xe0|au|en|pour)\\s|\\s*$))",new A.cuI()),new B.b("\xe0\\s+peu\\s+pr\xe8s|plus\\s+ou\\s+moins|et\\s+quelques|et\\s+des\\s+poussi\xe8res|un\\s+peu\\s+(?:plus|moins)\\s+de|plus\\s+de(?=\\s+\\d)|dans\\s+les(?=\\s+\\d+\\s*(?:\u20ac|euros))|ou\\s+quelque\\s+chose\\s+comme\\s+\xe7a|quelque\\s+chose\\s+comme(?:\\s+\xe7a)?|au\\s+moins|je\\s+pense\\s+que|je\\s+crois\\s+que|en\\s+soir\xe9e",new A.cuJ()),new B.b("(?:(?:un|une|\\d+|deux|trois)\\s+)?(?:demi[\\s-])?(?:kilos?|litres?)(?:\\s+et\\s+(?:demie?|quart))?(?:\\s+(?:de\\s+|d'))?(?=\\S)|(?:une\\s+)?demi[\\s-](?:livre|douzaine)\\s+(?:de\\s+|d')|trois\\s+quarts\\s+de\\s+",new A.cuK()),new B.b("(?:une|deux|trois|\\d)\\s+paires?\\s+de",new A.cuL()),new B.b("(?<=\\d(?:\\s?\u20ac|\\s+euros?)\\s+)euh+\\s+(?=\\d\\d(?!\\d))",new A.cuM()),new B.b("trois\\s+fois\\s+rien|du\\s+coup",new A.cuN()),new B.b("moiti\xe9[\\s-]moiti\xe9|fifty[\\s-]fifty|50[\\s/-]50",new A.cuO()),new B.b("(?:un\\s+)?demi[\\s-]euros?(?![a-z])",new A.cuQ()),new B.b("(?:une?\\s+(?:r\xe9duction|remise|rabais)\\s+de\\s+|avec\\s+|moins\\s+)?\\d+\\s*(?:%|pour\\s?cents?)(?:\\s+de\\s+(?:r\xe9duction|remise|rabais|pourboire))?",new A.cuR()),new B.b("(?:pour|\xe0)\\s+(?:(?:deux|trois|quatre|cinq|six)(?=\\s*,\\s*\\d|\\s+(?:(?:pour|\xe0)\\s+)?\\d)|\\d(?=\\s*,\\s+\\d|\\s+(?:pour\\s+)?\\d+(?:[.,]\\d+)?\\s*(?:\u20ac|euros?)))",new A.cuS()),new B.b("(?<=\\d(?:\\s*(?:\u20ac|euros?|francs?|dollars?))?\\s)(?:pour|\xe0)\\s+(?:deux|trois|quatre|cinq|six)(?=\\W*$)",new A.cuT()),new B.b("(?:tout\\s+\xe0\\s+l'heure|\xe0\\s+l'instant)",new A.cuU()),new B.b("bio\\s+c[\\s\\W]+bon",new A.cuV()),new B.b("primes?\\s+(?:d'assurance\\s+)?(?=(?:assura|css|helsana|swica|visana|sanitas|concordia|groupe\\s+mutuel|kpt|atupri)(?![a-z]))",new A.cuW()),new B.b("(?<=(?:d\xe9jeuner|d\xeener|brunch|dejeuner|diner)\\s+chez\\s+)cora",new A.cuX()),new B.b("(?<=chez\\s+)tim(?:'?s)?(?!\\s+hortons|[a-z])",new A.cuY()),new B.b("(?<!tant\\s)pis(?=\\s)",new A.cuZ()),new B.b("(?:un\\s+)?quat'?\\s?sous",new A.cv0()),new B.b("(?:h|c)\\s+et\\s+(?:m|a)(?=\\W|$)",new A.cv1())],u=v.length,t=0;t<u;++t){s=v[t]
r.push(new B.b(B.c("(?<![a-z\xe0-\xff\u0153\\d_])(?:"+s.a+")",!1,!1,!1),s.b))}return r})
w($,"fc2","e02",()=>B.c("(?<=(?:l\xe0|la))-(?=(?:dedans|dessus|bas)(?![a-z\xe0-\xff\u0153_]))|(?<=(?<![a-z\xe0-\xff\u0153\\d_])(?:[a-z\xe0-\xff]+-)*[a-z\xe0-\xff]+)-(?=(?:le|la|les|moi|toi|lui|leur|y|en|nous|vous|tu|il|on|je|ce|ci|l\xe0|t|un|et)(?![a-z\xe0-\xff\u0153_]))|(?<=(?:vingts?|trente|quarante|cinquante|soixante|septante|huitante|nonante|quatre|dix|cent|cents|mille|deux|trois|cinq|six|sept|huit|neuf|et|onze|douze|treize|quatorze|quinze|seize))-(?=(?:vingts?|dix|cents?|mille|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|onze|douze|treize|quatorze|quinze|seize|et)(?![a-z\xe0-\xff]))",!1,!1,!1))
w($,"f3r","dTF",()=>B.c("(?<![a-z\xe0-\xff\u0153\\d_])(j|c|n|s|m|t|qu|jusqu|lorsqu|puisqu|presqu)'(?=[a-z\xe0-\xff])",!1,!1,!1))
w($,"fdM","e1C",()=>B.c("^(?:personnes|amis|minutes|heures|jours|semaines|mois|ans|percent|janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre|plus|moins)$",!0,!1,!1))
w($,"f0R","dRl",()=>{var v,u,t,s=B.D(x.N,B.a4("uc"))
for(v=0;v<47;++v){u=C.dsq[v].a
t=u[0]
s.n(0,t,A.ehj(t,u[1],u[2],u[3]))}return s})
w($,"ffU","Ng",()=>{var v="moto|scooter",u=$.dRl(),t=A.dlq("eat =3: caf\xe9, caf\xe9s, petit caf\xe9, caf\xe9-croissant, caf\xe9 croissant, caf\xe9 cr\xe8me, tartine, tartines, viennois, caf\xe9 viennois, renvers\xe9, caf\xe9 au lait, caf\xe9 allong\xe9, caf\xe9 gourmand, expresso, espresso, noisette, cappuccino, latte, d\xe9ca, d\xe9caf\xe9in\xe9, th\xe9, th\xe9s, th\xe9 \xe0 la menthe, infusion, tisane, matcha, chai, chocolat chaud, chocolats chauds, glace, glaces, cornet de glace, sorbet, granit\xe9, milkshake, smoothie, bubble tea, gaufre, gaufres, cr\xeape, cr\xeapes, galette, churros, beignet, donut, donuts, muffin, cookie, go\xfbter, go\xfbters, petit-d\xe9jeuner, petit-d\xe9j, petits-d\xe9jeuners, ptit-d\xe9j, d\xe9j, en-cas, panini, paninis, croque-monsieur, croque-madame, quiche, part de quiche, part de pizza, viennoiserie, viennoiseries, pain au chocolat, pains au chocolat, chocolatine, chocolatines, croissant, croissants\neat =5: bi\xe8re, bi\xe8res, petite bi\xe8re, pinte, pintes, demi, demis, verre de vin, verres de vin, verre de rouge, verre de blanc, ballon de rouge, verre, verres, boire un coup, bu un coup, soda, diabolo, pastis, ricard, kir, spritz, panach\xe9, shot, shots, cidre au bar, boisson, boissons, consommation, conso, consos, ristrette, ristretto, ballon, ballons, liqueur douce, d\xe9ci de blanc\nfun eat =12: cocktail, cocktails, mojito, mojitos, gin tonic, gin to, tourn\xe9e, tourn\xe9e de bi\xe8res, planche, planche ap\xe9ro, planche mixte, tapas, digestif, digestifs, verr\xe9e, verr\xe9es, ap\xe9ro d\xeenatoire, cinq \xe0 sept\neat =13: menu, menus, menu du jour, plat du jour, formule, formule midi, formule du midi, sandwich, sandwichs, sandwiches, sandwich jambon beurre, jambon beurre, burger, burgers, hamburger, hamburgers, cheeseburger, pizza, pizzas, kebab, kebabs, grec, d\xfcr\xfcm, falafel, shawarma, burrito, tacos, taco, nachos, hot-dog, hot-dogs, ramen, ramens, sushi, sushis, maki, makis, pok\xe9 bowl, poke bowl, pok\xe9, nouilles saut\xe9es, curry, bo bun, bobun, pho, nems, couscous, tajine, paella, moules frites, steak frites, frites, barquette de frites, cornet de frites, poulet r\xf4ti, fast-food, food truck, raclette au resto, fondue, tartare, bavette, brunch, brunchs, poutine, salade c\xe9sar, fish and chips, repas de midi, repas du midi, casse-cro\xfbte, mitraillette, dagobert, fricadelle, pistolet garni, gu\xe9dille, sous-marin, sous-marins, frites et burger\neat =20: planche mixte, planche ap\xe9ro, planche de charcuterie, pique-nique, pique-niques\neat =25: addition, l'addition, d\xe9jeuner, d\xe9jeuners, d\xe9jeun\xe9, d\xeener, d\xeeners, d\xeen\xe9, souper, soupers, soup\xe9, repas, resto, restos, restaurant, restaurants, restau, restaus, manger, mang\xe9, manger dehors, bouffer, bouff\xe9, midi au resto, resto du midi, repas de famille, repas d'entreprise, repas de no\xebl au resto, livraison de repas, repas livr\xe9, plat \xe0 emporter, plats \xe0 emporter, \xe0 emporter, traiteur, traiteur chinois, buffet, buffet \xe0 volont\xe9, cr\xeaperie, pizzeria, brasserie, bistrot, bistro, italien, chinois, japonais, mexicain, indien, tha\xef, tha\xeflandais, libanais, vietnamien, marocain, cor\xe9en, grill, r\xf4tisserie, bouillon\neat =7: caf\xe9t\xe9ria, caf\xe8t, bar, bars, pub, pubs, troquet, buvette, cantine, cantine du boulot, cantine d'entreprise, self, glacier, salon de th\xe9, guinguette, ap\xe9ro, ap\xe9ros, ap\xe9ritif, afterwork, terrasse, snack, snack-bar, distributeur de boissons, friterie, baraque \xe0 frites\nfood =35: courses, course, faire les courses, courses de la semaine, courses de no\xebl, grosses courses, petites courses, commissions, supermarch\xe9, supermarch\xe9s, hypermarch\xe9, sup\xe9rette, \xe9picerie, \xe9piceries, \xe9picier, \xe9picerie du coin, d\xe9panneur, march\xe9, march\xe9s, halles, alimentation, nourriture, bouffe, provisions, magasin bio, primeur, mara\xeecher, amap, panier de l\xe9gumes, panier bio, drive, commerces, repas de no\xebl, r\xe9veillon\nfood =4: lait, pain, pains, baguette, baguettes, tradition, pain de mie, pain complet, miche, brioche, \u0153ufs, \u0153uf, douzaine d'\u0153ufs, bo\xeete d'\u0153ufs, beurre, margarine, fromage, fromages, fromage r\xe2p\xe9, gruy\xe8re, comt\xe9, camembert, brie, ch\xe8vre, roquefort, mozzarella, parmesan, raclette, yaourt, yaourts, yogourt, cr\xe8me fra\xeeche, cr\xe8me liquide, farine, sucre, sel, poivre, riz, p\xe2te \xe0 tarte, p\xe2te bris\xe9e, p\xe2te feuillet\xe9e, p\xe2te \xe0 pizza, p\xe2tes, spaghettis, coquillettes, nouilles, semoule, quinoa, c\xe9r\xe9ales, flocons d'avoine, granola, muesli, miel, confiture, confitures, compote, compotes, beurre de cacahu\xe8te, nutella, p\xe2te \xe0 tartiner, ketchup, mayonnaise, mayo, moutarde, huile, huile d'olive, vinaigre, \xe9pices, tofu, houmous, conserves, bo\xeete de conserve, haricots, haricots verts, petits pois, lentilles, pois chiches, mais_, ma\xefs en bo\xeete, tomate, tomates, sauce tomate, pommes de terre, patates, oignon, oignons, ail, \xe9chalotes, carottes, concombre, concombres, salade, salades, \xe9pinards, brocoli, champignons, poivrons, avocat, avocats, courgettes, aubergines, poireaux, potiron, chou, chou-fleur, radis, endives, fruit, fruits, l\xe9gume, l\xe9gumes, fruits et l\xe9gumes, pommes, pomme, bananes, banane, orange_fruit, cl\xe9mentines, mandarines, citron, citrons, fraises, framboises, myrtilles, raisin, raisins, melon, past\xe8que, ananas, mangue, mangues, poires, poire, p\xeaches, abricots, cerises, prunes, kiwis, noix, amandes, cacahu\xe8tes, pistaches, fruits secs, coca, coca-cola, pepsi, fanta, ice tea, limonade, jus, jus de fruits, jus d'orange, jus de pomme, eau, eau gazeuse, bouteille d'eau, pack d'eau, packs d'eau, bouteilles d'eau, sirop de menthe, boisson \xe9nergisante, red bull, monster, sachets de th\xe9, caf\xe9 moulu, caf\xe9 en grains, paquet de caf\xe9, capsules de caf\xe9, dosettes, capsules, lait d'avoine, lait d'amande, lait de soja, chocolat, chocolats, tablette de chocolat, bonbon, bonbons, sucreries, chewing-gum, chewing-gums, chips, paquet de chips, popcorn, biscuit, biscuits, g\xe2teaux ap\xe9ro, g\xe2teaux secs, madeleines, barres de c\xe9r\xe9ales, gla\xe7ons, soupe, soupes, olives, thon, sardines, levure, pizza surgel\xe9e, surgel\xe9s, plats pr\xe9par\xe9s, plat pr\xe9par\xe9, tartelette, \xe9clair, \xe9clairs, macarons, chouquettes, tarte aux pommes, papillotes, sirop d'\xe9rable, sp\xe9culoos, pistolet, pistolets, couque, couques, cramique, craquelin, beurre de pinottes, pinottes, petit pain, petits pains, ballon de pain, weggli, chocolat suisse, tablette, melons, liqueurs\nfood =4: bouteilles, bouteilles vides, bouteilles consign\xe9es, canettes vides\nfood =12: jenever, geni\xe8vre, p\xe9k\xe8t, p\xe9ket, fendant, d\xf4le, petite arvine, humagne, lavaux, williamine, abricotine, damassine, absinthe, bouteille de blanc, bouteille de ros\xe9, bouteille de rhum, bouteille de whisky, bouteille de gin, cidre de glace, vin de glace, caisse de bi\xe8res, caisse de bi\xe8re, bac de bi\xe8res, bac de bi\xe8re, casier de bi\xe8res, viande, viandes, b\u0153uf, viande hach\xe9e, steak hach\xe9, steaks hach\xe9s, steak, steaks, veau, agneau, poulet, blancs de poulet, escalopes, porc, r\xf4ti, lardons, bacon, jambon, saucisson, saucissons, saucisse, saucisses, merguez, chipolatas, charcuterie, pate_, foie gras, dinde, canard, magret, saumon, saumon fum\xe9, cabillaud, poisson, poissons, crevettes, moules, hu\xeetres, fruits de mer, vin, vins, bouteille de vin, bouteilles de vin, bouteille de rouge, vin rouge, vin blanc, ros\xe9, champagne, bouteille de champagne, cr\xe9mant, prosecco, cidre, vodka, whisky, gin, rhum, liqueur, alcool, pack de bi\xe8res, packs de bi\xe8res, caviste, boucherie, boucher, poissonnerie, poissonnier, charcutier, fromagerie, fromager, boulangerie, boulangeries, boulanger, boulang\xe8re, p\xe2tisserie, p\xe2tisseries, p\xe2tissier, g\xe2teau, g\xe2teaux, g\xe2teau d'anniversaire, tarte, tartes, b\xfbche, b\xfbche de no\xebl, galette des rois, plateau de fromages\ncare =8: shampoing, shampooing, apr\xe8s-shampoing, masque pour les cheveux, gel douche, gel, savon, savon de marseille, dentifrice, brosse \xe0 dents, brosses \xe0 dents, fil dentaire, bain de bouche, d\xe9odorant, d\xe9o, rasoir, rasoirs, lames de rasoir, mousse \xe0 raser, apr\xe8s-rasage, cr\xe8me, cr\xe8me hydratante, cr\xe8me pour les mains, cr\xe8me visage, cr\xe8me solaire, baume \xe0 l\xe8vres, stick \xe0 l\xe8vres, coton, cotons, cotons-tiges, cotons d\xe9maquillants, tampons, serviettes hygi\xe9niques, protections hygi\xe9niques, mouchoirs, kleenex, lingettes, laque, coloration, \xe9lastiques \xe0 cheveux, brosse \xe0 cheveux, peigne, pince \xe0 \xe9piler, coupe-ongles, lime \xe0 ongles, pr\xe9servatifs, capotes, gel hydroalcoolique, d\xe9maquillant, eau micellaire, produits d'hygi\xe8ne, produits de beaut\xe9, trousse de toilette\ncare =22: maquillage, rouge \xe0 l\xe8vres, mascara, fond de teint, anticernes, vernis, vernis \xe0 ongles, parfum, eau de toilette, eau de cologne, cosm\xe9tiques, s\xe9rum, contour des yeux, lisseur, s\xe8che-cheveux, fer \xe0 lisser, brosse \xe0 dents \xe9lectrique, tondeuse \xe0 barbe, parfumerie\nhair care =25: coiffeur, coiffeuse, salon de coiffure, coupe, coupe de cheveux, couper les cheveux, coupe homme, m\xe8ches, brushing, barbier, taille de barbe, institut de beaut\xe9, esth\xe9ticienne\ncare =35: manucure, p\xe9dicure, ongles, faux ongles, \xe9pilation, soin du visage, massage, massages, spa, hammam, sauna, thalasso, tatouage, piercing, sourcils, extensions de cils\nclothes =32: chemise, chemises, t-shirt, t-shirts, tee-shirt, tee-shirts, polo, chemisier, haut, d\xe9bardeur, pull, pulls, pull-over, sweat, sweats, sweat \xe0 capuche, gilet, veste, vestes, jean, jeans, pantalon, pantalons, short, shorts, bermuda, legging, leggings, jogging, surv\xeat, surv\xeatement, jupe, jupes, robe, robes, robe de mari\xe9e, costume, costard, blazer, manteau, manteaux, doudoune, parka, imperm\xe9able, k-way, cravate, ceinture, \xe9charpe, foulard, gants, bonnet, casquette, chapeau, maillot de bain, maillot, bikini, pyjama, pyjamas, peignoir, uniforme, v\xeatement, v\xeatements, habits, fringues, v\xeatements de sport, d\xe9guisement, smoking, tenue, tenue de sport, combinaison, tuque\nkids clothes =25: v\xeatements de b\xe9b\xe9, v\xeatements b\xe9b\xe9, v\xeatements pour b\xe9b\xe9, v\xeatements pour le b\xe9b\xe9, v\xeatements pour les enfants, body b\xe9b\xe9, bodies, habits pour les enfants\nclothes =12: chaussettes, chaussette, sous-v\xeatements, cale\xe7on, cale\xe7ons, boxers, slip, slips, culotte, culottes, soutien-gorge, lingerie, collant, collants, pressing, couturi\xe8re, retouche, retouches, ourlet, cordonnerie\nclothes jewelry =40: sac \xe0 main, sac, sacs, portefeuille, porte-monnaie, lunettes de soleil, parapluie, sac \xe0 dos, sacoche, cartable, banane sac\nshoes clothes =65: chaussures, chaussure, paire de chaussures, baskets, paire de baskets, paire de tennis, sneakers, bottes, bottines, sandales, talons, escarpins, tongs, chaussons, pantoufles, mocassins, cordonnier, semelles, lacets, chaussures de rando, chaussures de foot, crampons, espadrilles\njewelry clothes gifts =70: montre, collier, boucles d'oreilles, bracelet, bague, bague de fian\xe7ailles, alliance, alliances, bijou, bijoux, bijouterie, broche\ntech =22: chargeur, chargeur de t\xe9l\xe9phone, chargeur de portable, c\xe2ble, c\xe2bles, c\xe2ble usb, c\xe2ble hdmi, adaptateur, batterie externe, cl\xe9 usb, carte m\xe9moire, carte sd, souris, tapis de souris, coque, coque de t\xe9l\xe9phone, coque de portable, \xe9tui, protection d'\xe9cran, verre tremp\xe9, rallonge, multiprise, piles, pile, encre, cartouche d'encre, cartouches d'encre, cartouches, toner, routeur, webcam\ntech =90: \xe9couteurs, casque, casque audio, casque bluetooth, airpods, clavier, enceinte, enceintes, enceinte bluetooth, haut-parleur, disque dur, ssd, \xe9cran, \xe9cran d'ordinateur, moniteur, imprimante, scanner, montre connect\xe9e, liseuse, kindle, alexa, vid\xe9oprojecteur, barre de son, t\xe9l\xe9commande, carte graphique, drone, \xe9cran de t\xe9l\xe9phone, r\xe9paration du t\xe9l\xe9phone, r\xe9paration du portable, r\xe9paration de l'ordinateur, r\xe9paration \xe9cran\ntech =650: ordinateur, ordinateurs, ordinateur portable, ordi, pc, pc portable, macbook, imac, mac, tablette, ipad, iphone, smartphone, t\xe9l\xe9phone neuf, nouveau t\xe9l\xe9phone, nouveau portable, un t\xe9l\xe9phone, un portable, cellulaire, t\xe9l\xe9, t\xe9l\xe9vision, t\xe9l\xe9viseur, tv, appareil photo\ntech gaming =45: manette, manette de jeu, souris gamer\ngaming fun tech =350: playstation, ps5, ps4, xbox, nintendo switch, nintendo, switch, console, console de jeux, steam deck\ngaming fun =35: jeu vid\xe9o, jeux vid\xe9o, jeu, jeux, jeu de switch, jeu ps5, steam, skins, dlc, v-bucks, extension de jeu\nmusic fun tech =30: cordes de guitare, vinyle, vinyles, disque, disques, cd, partition, partitions, m\xe9diators\nmusic fun hobby =250: guitare, piano, ukul\xe9l\xe9, violon, batterie musicale, basse, micro, ampli, synth\xe9\nmusic kids school fun =40: cours de guitare, cours de piano, cours de musique, cours de chant, conservatoire\noffice school =8: stylo, stylos, stylo bille, crayon, crayons, crayons \xe0 papier, cahier, cahiers, carnet, bloc-notes, papier, ramette, ramette de papier, enveloppes, agrafes, agrafeuse, classeur, classeurs, pochettes, chemise cartonn\xe9e, surligneur, surligneurs, feutre, feutres, gomme, r\xe8gle, post-it, calculatrice, calculette, agenda, calendrier, papeterie, fournitures, fournitures de bureau, colle, scotch, photocopie, photocopies, impression, impressions, imprimer, trousse\nschool office =40: fournitures scolaires, manuels scolaires, livres scolaires, cours particuliers, cours d'anglais, cours de fran\xe7ais, cours, formation, formation en ligne, stage, s\xe9minaire, sortie scolaire, voyage scolaire, cantine scolaire, cantine de l'\xe9cole, cantine des enfants, soutien scolaire, udemy, frais d'examen, examen, concours\nschool housing =800: minerval\nschool =600: frais de scolarit\xe9, frais d'inscription, universit\xe9, fac, \xe9cole, \xe9cole priv\xe9e, master, cvec\nbooks fun school =16: livre, livres, roman, romans, bd, bande dessin\xe9e, bandes dessin\xe9es, manga, mangas, comics, livre de poche, ebook, livre audio, librairie, livre pour enfant\nbooks fun subs =3: magazine, magazines, journal, journaux, presse, kiosque, maison de la presse, revue\nhome care =6: papier toilette, pq, essuie-tout, sopalin, serviettes en papier, liquide vaisselle, produit vaisselle, pastilles lave-vaisselle, tablettes lave-vaisselle, lessive, assouplissant, adoucissant, javel, eau de javel, vinaigre blanc, bicarbonate, produit m\xe9nager, produits m\xe9nagers, produits d'entretien, nettoyant, nettoyant vitres, \xe9ponge, \xe9ponges, chiffons, sacs poubelle, sacs-poubelle, papier alu, papier aluminium, film alimentaire, papier cuisson, sacs cong\xe9lation, balai, serpilli\xe8re, seau, pelle \xe0 poussi\xe8re, gants de m\xe9nage, d\xe9sodorisant, insecticide, anti-moustique, allumettes, anticalcaire, d\xe9boucheur, d\xe9tachant, \xe9tendoir, pinces \xe0 linge, cintres, planche \xe0 repasser, poubelle, trucs pour la maison, choses pour la maison, m\xe9nage\nhome housing =18: linge et poutze, poutze, produits de poutze, sacs tax\xe9s, titres-services, femme \xe0 journ\xe9e\nhome clothes =8: laverie, laverie automatique, lavomatic, machine \xe0 la laverie\nkitchen home furniture =22: po\xeale, po\xeales, casserole, casseroles, cocotte, marmite, assiette, assiettes, bol, bols, tasse, tasses, mug, mugs, verres \xe0 vin, carafe, couverts, fourchettes, cuill\xe8res, couteau, couteaux, planche \xe0 d\xe9couper, plat \xe0 four, moule \xe0 g\xe2teau, tire-bouchon, ouvre-bo\xeete, d\xe9capsuleur, tupperware, tupperwares, bo\xeetes de conservation, vaisselle, torchons, maniques, balance de cuisine, filtre \xe0 eau, gourde, \xe9plucheur, r\xe2pe, passoire, lunch box, ustensiles\nkitchen home tech =60: grille-pain, bouilloire, mixeur, blender, robot de cuisine, cafeti\xe8re, machine \xe0 expresso, machine \xe0 caf\xe9, micro-ondes, friteuse, airfryer, air fryer, thermomix, cookeo, appareil \xe0 raclette, gaufrier, presse-agrumes, autocuiseur\nhome tech furniture =300: aspirateur, aspirateur robot, roomba, lave-linge, machine \xe0 laver, s\xe8che-linge, frigo, r\xe9frig\xe9rateur, cong\xe9lateur, lave-vaisselle, four, plaque de cuisson, plaques de cuisson, hotte, gazini\xe8re, fer \xe0 repasser, ventilateur, chauffage d'appoint, radiateur, climatiseur, clim, d\xe9shumidificateur, humidificateur, machine \xe0 coudre, \xe9lectrom\xe9nager, d\xe9tecteur de fum\xe9e\nhome housing =45: femme de m\xe9nage, aide m\xe9nag\xe8re, aide \xe0 domicile\ndecor furniture home =30: bougie, bougies, bougie parfum\xe9e, vase, vases, cadre, cadres, affiche, poster, tableau, miroir, tapis, rideau, rideaux, store, stores, tringle, oreiller, oreillers, coussin, coussins, plaid, couverture, couvertures, couette, housse de couette, drap, draps, parure de lit, linge de lit, serviette, serviettes, serviettes de bain, tapis de bain, paillasson, rideau de douche, nappe, lampe, lampes, lampe de chevet, lampadaire, luminaire, abat-jour, guirlande, guirlandes, r\xe9veil, bo\xeete de rangement, bo\xeetes de rangement, panier, corbeille, d\xe9co, d\xe9coration, d\xe9corations, sapin, sapin de no\xebl, boules de no\xebl, d\xe9corations de no\xebl, d\xe9co de no\xebl, cr\xe8che de no\xebl, papier peint, porte-manteau, boules, boules de sapin, guirlande lumineuse\nfurniture =230: canap\xe9, canap\xe9-lit, canap\xe9s, fauteuil, fauteuils, chaise, chaises, table, table basse, table \xe0 manger, table de nuit, bureau, chaise de bureau, \xe9tag\xe8re, \xe9tag\xe8res, biblioth\xe8que, armoire, commode, buffet en bois, chevet, lit, sommier, matelas, tabouret, tabourets, meuble, meubles, meuble tv, lit b\xe9b\xe9, penderie, dressing\ntools home housing =12: ampoule, ampoules, ampoule led\ntools home housing =18: tournevis, vis, \xe9crous, clous, marteau, m\xe8ches de perceuse, cl\xe9 \xe0 molette, pince, scie, m\xe8tre ruban, \xe9chelle, escabeau, bo\xeete \xe0 outils, papier de verre, peinture, peintures, pinceau, pinceaux, rouleau, peinture murale, pl\xe2tre, enduit, mastic, silicone, superglue, ruban adh\xe9sif, gaffer, bois, planches, carrelage, robinet, pommeau de douche, charni\xe8res, chevilles, cadenas, serrure, double de cl\xe9, double de cl\xe9s, double des cl\xe9s, cl\xe9s, cl\xe9, prise, prises, interrupteur, quincaillerie, bricolage, outil, outils, mat\xe9riaux, mat\xe9riel de bricolage\ntools home housing =110: perceuse, visseuse, bricoleur, plombier, \xe9lectricien, serrurier, peintre, menuisier, ma\xe7on, chauffagiste, couvreur, artisan, r\xe9paration, r\xe9parations, d\xe9pannage, travaux, r\xe9novation, entretien de la chaudi\xe8re, r\xe9vision de la chaudi\xe8re, chaudi\xe8re, ramonage, ramoneur\ngarden home =16: plante, plantes, plante verte, graines, terre, terreau, engrais, pot de fleurs, pots de fleurs, jardini\xe8re, tuyau d'arrosage, arrosoir, pelle, r\xe2teau, s\xe9cateur, p\xe9pini\xe8re, jardinerie, jardinage, jardin, charbon, charbon de bois, gazon\ngarden home furniture =180: tondeuse, tondeuse \xe0 gazon, barbecue, salon de jardin, parasol, jardinier, piscine gonflable, taille-haie\ncrafts hobby fun =13: laine, pelotes de laine, pelotes, tissu, tissus, fil, aiguilles, aiguilles \xe0 tricoter, perles, toile, toiles, aquarelle, aquarelles, acrylique, crayons de couleur, loisirs cr\xe9atifs, mat\xe9riel de dessin, paillettes, p\xe2te \xe0 modeler, argile, mercerie, couture, tricot\nhobby fun =35: maquette, maquettes, figurine, figurines, warhammer, cartes pok\xe9mon, booster pok\xe9mon, boosters, vignettes, t\xe9lescope, cours de poterie, poterie, atelier poterie, cours de danse, danse, cours de cuisine, atelier cuisine, cours de dessin, cours de peinture\nfun =12: cin\xe9ma, cin\xe9, cin\xe9s, film, films, place de cin\xe9, places de cin\xe9, place de cin\xe9ma, places de cin\xe9ma, billet de cin\xe9ma, th\xe9\xe2tre, pi\xe8ce de th\xe9\xe2tre, place de th\xe9\xe2tre, places de th\xe9\xe2tre, mus\xe9e, mus\xe9es, expo, expos, exposition, galerie, zoo, aquarium, parc d'attractions, parc aquatique, parc animalier, f\xeate foraine, man\xe8ges, cirque, bowling, mini-golf, escape game, escape room, karaok\xe9, bingo, billard, patinoire, karting, laser game, accrobranche, one-man-show, stand-up, visite, visite guid\xe9e, balade en bateau, loto, loterie, euromillions, grattage, jeu \xe0 gratter, jeux \xe0 gratter, ticket \xe0 gratter, tickets \xe0 gratter, casino, pari, paris sportifs, pmu, tierc\xe9, jeu de soci\xe9t\xe9, jeux de soci\xe9t\xe9, puzzle, puzzles, jeu de cartes, loisirs, audioguide, sortie, sorties\nfun =90: billets de hockey, billet de hockey, hockey, billets des canadiens, billets du canadien, canadiens de montr\xe9al, fribourg gott\xe9ron, gott\xe9ron, gen\xe8ve-servette\nfun party =45: concert, concerts, place de concert, places de concert, billet de concert, billets de concert, festival, spectacle, spectacles, op\xe9ra, ballet, com\xe9die musicale, bo\xeete, bo\xeete de nuit, club, discoth\xe8que, entr\xe9e de bo\xeete, soir\xe9e, soir\xe9e en bo\xeete, sortie en bo\xeete, f\xeate, match, match de foot, places pour le match, billet pour le match, vestiaire, entr\xe9e, entr\xe9es, place, places\nparty fun home =18: ballons, d\xe9co d'anniversaire, feux d'artifice, p\xe9tards, assiettes en carton, anniversaire surprise, cotillons, confettis, pi\xf1ata, cierges magiques, go\xfbter d'anniversaire\nfun =30: billet de th\xe9\xe2tre, billet de concert, billet de cin\xe9ma, billet de cin\xe9, billet de spectacle, billet de match, billet pour le concert, billet pour le th\xe9\xe2tre, billets de th\xe9\xe2tre, billets de concert, billets de cin\xe9ma, billets de cin\xe9, billets de spectacle, billets de match, billets pour le concert, billets pour le th\xe9\xe2tre, places de th\xe9\xe2tre, places de concert, places de cin\xe9ma, places de cin\xe9, places de spectacle, places de match, places pour le concert, places pour le th\xe9\xe2tre\nfun =3: baby-foot, babyfoot, flipper\nfood =1: demi-baguette, demi-baguettes\nfun =60: p\xe9niche, location de bateau, sortie en bateau, karaok\xe9\nsport fun =35: tennis, salle de sport, abonnement salle de sport, fitness, gym, muscu, musculation, yoga, cours de yoga, s\xe9ance de yoga, pilates, cours de pilates, spinning, coach sportif, coach, natation, cours de natation, piscine, escalade, s\xe9ance d'escalade, bloc, tennis de table, ping-pong, cours de tennis, terrain de tennis, padel, terrain de padel, badminton, squash, golf, foot, football, foot en salle, futsal, club de foot, licence de foot, licence sportive, licence, rugby, handball, basket-ball, arts martiaux, karat\xe9, judo, boxe, \xe9quitation, cours d'\xe9quitation, ski, skis, forfait de ski, forfait ski, remont\xe9es m\xe9caniques, location de skis, snowboard, surf, cours de surf, cours de ski, inscription \xe0 la course, course \xe0 pied, dossard, marathon, semi-marathon, crossfit, plong\xe9e\nsport fun =28: ballon, balles de tennis, raquette, raquette de padel, halt\xe8res, poids, tapis de yoga, corde \xe0 sauter, lunettes de piscine, bonnet de bain, prot\xe9ines, whey, cr\xe9atine, shaker, sac de sport, skate, rollers, tapis de course, v\xe9lo d'appartement, maillot de foot\noutdoor sport travel fun =45: tente, sac de couchage, r\xe9chaud, lampe torche, lampe frontale, frontale, glaci\xe8re, camping, canne \xe0 p\xeache, app\xe2ts, permis de p\xeache, carte de p\xeache, p\xeache \xe0 la ligne, kayak, cano\xeb, b\xe2tons de marche, rando, randonn\xe9e, permis de chasse\nbike transit sport car =350: v\xe9lo, v\xe9los, v\xe9lo \xe9lectrique, vtt, trottinette \xe9lectrique\nbike transit sport car =28: r\xe9paration du v\xe9lo, r\xe9paration v\xe9lo, chambre \xe0 air, antivol, casque de v\xe9lo, \xe9clairage v\xe9lo, pompe \xe0 v\xe9lo, pneu de v\xe9lo, cha\xeene de v\xe9lo, trottinette, bicyclette, selle de v\xe9lo, r\xe9parateur de v\xe9los\nfuel car transit =50: essence, benzine, mazout, gasoil, gazole, diesel, carburant, carbu, station-service, station essence, station, plein, le plein, plein d'essence, plein de gazole, plein de la voiture, faire le plein, fait le plein, sans plomb, sp95, sp98, e85, \xe9thanol, gaz pour la voiture, gaz_auto\nfuel car transit =15: recharge de la voiture, recharge voiture, borne de recharge, borne \xe9lectrique, recharger la voiture\nparking car fuel transit =4: parking, parkings, stationnement, gar\xe9, horodateur, parcm\xe8tre, place de parking, ticket de parking, ticket de stationnement, garage \xe0 v\xe9lo\ncar fuel transit =9: carwash, car wash, lave-auto, lavage, lavage auto, lavage de la voiture, lavage voiture, laver la voiture, station de lavage, p\xe9age, p\xe9ages, autoroute, lave-glace, d\xe9sodorisant voiture, vignette, vignette crit'air\ncar fuel transit =40: vignette de stationnement, vignette stationnement, vignette autoroute, vignette autorouti\xe8re, vignette annuelle\ncar fuel transit =180: facture du garage, facture garage, facture du garagiste, facture du m\xe9cano, voiture, auto, bagnole, garage, garagiste, m\xe9canicien, m\xe9cano, r\xe9paration de la voiture, r\xe9paration voiture, r\xe9vision, r\xe9vision de la voiture, vidange, pneus, pneu, pneus neige, pneus hiver, roues, freins, plaquettes de frein, contr\xf4le technique, pare-brise, essuie-glaces, batterie, batterie de voiture, huile moteur, pi\xe8ces auto, pi\xe8ces d\xe9tach\xe9es, cr\xe9dit auto, cr\xe9dit voiture, pr\xeat auto, leasing, leasing voiture, loa, carte grise, auto-\xe9cole, heures de conduite, le\xe7on de conduite, le\xe7ons de conduite, permis, permis de conduire, d\xe9panneuse, remorquage, moto, scooter, r\xe9vision de la moto, casque de moto\ncar fuel transit gov =70: amende, amendes, pv, contravention, amende de stationnement, amende pour exc\xe8s de vitesse, forfait post-stationnement, fps\ninsurance car housing =70: assurance auto, assurance voiture, assurance de la voiture, assurance moto, assurance de la moto, assurance scooter\ntransit =6: bus, autobus, ticket de bus, tickets de bus, billet de bus, m\xe9tro, ticket de m\xe9tro, tickets de m\xe9tro, carnet de tickets, carnet de tickets de m\xe9tro, tram, tramway, ticket de tram, rer, navette, pass navigo, navigo, recharge navigo, passe navigo, abonnement de transport, abonnement transport, abonnement bus, abonnement de bus, abonnement m\xe9tro, carte de transport, ticket, tickets, titre de transport, transports en commun, transports, transport, v\xe9lib, v\xe9lo en libre-service, trottinette en libre-service\ntransit =340: abonnement g\xe9n\xe9ral, ag_cff\ntransit =15: mobib, recharge mobib, carte mobib, recharge opus, carte opus\ntransit =30: train, trains, billet de train, billets de train, aller-retour, aller simple, ticket de train, tgv, ter, intercit\xe9s, ferry, billet, billets, autocar, billet de car, carte avantage, carte jeune sncf\ntransit =14: taxi, taxis, vtc, covoiturage, covoit, course de taxi, course uber, autopartage\ntravel transit fun =180: vol, vols, avion, billet d'avion, billets d'avion, h\xf4tel, h\xf4tels, nuit d'h\xf4tel, nuits d'h\xf4tel, auberge de jeunesse, auberge, g\xeete, chambre d'h\xf4te, chambre d'h\xf4tes, location de vacances, voyage, voyages, vacances, week-end, escapade, croisi\xe8re, h\xe9bergement, logement de vacances, location de voiture, voiture de location, assurance voyage, chalet, location de chalet\ntravel transit fun =35: valise, valises, bagage, bagages, bagage en soute, visa_voyage, photos d'identit\xe9, photo d'identit\xe9, taxe de s\xe9jour, souvenir, souvenirs, carte postale de vacances, consigne, oreiller de voyage\nkids care =18: couches, couche, lingettes b\xe9b\xe9, petits pots, petit pot, lait infantile, lait en poudre, lait pour b\xe9b\xe9, lait b\xe9b\xe9, t\xe9tine, t\xe9tines, biberon, biberons, affaires de b\xe9b\xe9, affaires pour le b\xe9b\xe9, bavoirs, bavoir, b\xe9b\xe9, affaires des enfants\nkids =150: poussette, si\xe8ge auto, chaise haute, babyphone, cr\xe8che, nounou, nourrice, assistante maternelle, garderie, p\xe9riscolaire, baby-sitter, baby-sitting, babysitter, babysitting, garde d'enfants, pension alimentaire, colonie, colo, colonie de vacances, centre a\xe9r\xe9, centre de loisirs\nkids fun =9: aire de jeux, man\xe8ge, tour de man\xe8ge, tours de man\xe8ge\nkids gifts =10: argent de poche, argent de poche des enfants, petite souris\ntoys kids fun gifts =22: jouet, jouets, lego, legos, poup\xe9e, poup\xe9es, barbie, peluche, peluches, doudou, playmobil, petite voiture, cerf-volant, bulles de savon, magasin de jouets\npets =25: nourriture pour chien, nourriture du chien, nourriture pour le chien, nourriture pour chat, nourriture pour le chat, nourriture du chat, bouffe du chat, bouffe du chien, bouffe pour le chat, bouffe pour le chien, croquettes, croquettes pour chien, croquettes pour le chien, croquettes du chien, croquettes pour chat, croquettes pour le chat, croquettes du chat, p\xe2t\xe9e, p\xe2t\xe9e pour chat, p\xe2t\xe9e pour le chat, graines pour oiseaux, nourriture pour poissons, nourriture pour les poissons, nourriture des poissons, nourriture \xe0 poissons, bouffe des poissons, bouffe pour les poissons, poisson rouge, poissons rouges, poissons d'aquarium, plantes d'aquarium, plantes pour l'aquarium, filtre d'aquarium, filtre pour l'aquarium, filtre de l'aquarium, pompe d'aquarium, pompe de l'aquarium, liti\xe8re, liti\xe8re du chat, liti\xe8re pour le chat, liti\xe8re pour chat, bac \xe0 liti\xe8re, friandises pour chien, friandises pour le chien, laisse, laisse du chien, collier du chien, collier pour le chien, jouet pour chien, jouet pour le chien, jouet pour le chat, jouet pour chat, sacs \xe0 crottes, panier du chien, panier pour le chien, arbre \xe0 chat, griffoir, animalerie, foin, antiparasitaire, anti-puces, antipuces, vermifuge, animal, animaux, chien, chiens, chienne, chat, chats, chatte, chaton, chiot, hamster, lapin, cochon d'inde, cheval, mar\xe9chal-ferrant, pension du cheval, cage\npets health =70: v\xe9t\xe9rinaire, v\xe9to, veto, vaccin du chien, vaccins du chien, vaccin du chat, toilettage, toiletteur, promeneur de chien, pension pour chien, pension pour chat, pension du chien, pension du chat, \xe9ducateur canin, assurance du chien, assurance chien\nhealth care =12: m\xe9dicament, m\xe9dicaments, m\xe9docs, traitement, ordonnance, ordonnances, antidouleur, aspirine, doliprane, dolipranes, ibuprof\xe8ne, parac\xe9tamol, sirop, sirop pour la toux, spray nasal, collyre, pansement, pansements, vitamines, vitamine, vitamine c, compl\xe9ments alimentaires, antibiotique, antibiotiques, thermom\xe8tre, antihistaminique, cachets, pastilles pour la gorge, pilule, pharmacie, pharmacies, pharmacien, test de grossesse, test covid, produit pour lentilles, pommade, bouchons d'oreille, ventoline, magn\xe9sium, masques\nhealth =55: m\xe9decin, m\xe9decins, docteur, doc, g\xe9n\xe9raliste, toubib, consultation, visite m\xe9dicale, rendez-vous m\xe9dical, h\xf4pital, clinique, d\xe9tartrage, carie, d\xe9vitalisation, couronne dentaire, orthodontie, orthodontiste, appareil dentaire, bagues dentaires, implant, th\xe9rapie, th\xe9rapeute, psy, psychologue, psychiatre, kin\xe9, kin\xe9sith\xe9rapeute, s\xe9ance de kin\xe9, chiropracteur, dermato, dermatologue, opticien, ophtalmo, ophtalmologue, lentilles de contact, lentilles, radio des poumons, radiographie, irm, \xe9chographie, \xe9cho, analyses, prise de sang, analyse de sang, labo, laboratoire, vaccin, vaccins, op\xe9ration, urgences, ambulance, gyn\xe9co, gyn\xe9cologue, p\xe9diatre, podologue, ost\xe9o, ost\xe9opathe, acupuncture, acupuncteur, appareil auditif, b\xe9quilles, nutritionniste, di\xe9t\xe9ticien, di\xe9t\xe9ticienne, orthophoniste, sage-femme, infirmi\xe8re\nhealth =110: dentiste, dentistes, hygi\xe9niste dentaire\nhealth =160: lunettes, nouvelles lunettes, lunettes de vue, paire de lunettes\nsubs =12: abonnement, abonnements, abonnement mensuel, streaming, vpn, stockage cloud, stockage en ligne, abonnement au journal, adh\xe9sion, cotisation, patreon, tipeee, h\xe9bergement web, nom de domaine, antivirus\nphone subs housing =18: facture de t\xe9l\xe9phone, facture du t\xe9l\xe9phone, facture de portable, facture mobile, forfait, forfait mobile, forfait portable, forfait t\xe9l\xe9phone, forfait de t\xe9l\xe9phone, forfait du t\xe9l\xe9phone, abonnement t\xe9l\xe9phone, abonnement t\xe9l\xe9phonique, abonnement mobile, carte sim, natel, abonnement natel, facture natel, recharge mobile, recharge t\xe9l\xe9phone, t\xe9l\xe9phone, portable, mobile\nsubs housing tech =35: internet, facture internet, abonnement internet, box, box internet, wifi, fibre, adsl, t\xe9l\xe9phone fixe, ligne fixe, serafe, redevance, redevance tv\nhousing =800: loyer, loyers, loyer du mois, cr\xe9dit immobilier, cr\xe9dit immo, pr\xeat immobilier, pr\xeat immo, cr\xe9dit de la maison, cr\xe9dit maison, pr\xeat de la maison, appartement, appart, maison, chambre, studio, colocation, part de coloc, caution, d\xe9p\xf4t de garantie, frais d'agence, hypoth\xe8que\npower housing =70: \xe9lectricit\xe9, facture d'\xe9lectricit\xe9, facture de l'\xe9lectricit\xe9, \xe9lec, facture d'\xe9lec, courant, gaz, facture de gaz, facture du gaz, gaz et \xe9lectricit\xe9, bouteille de gaz, bonbonne de gaz, chauffage, fioul, bois de chauffage, granul\xe9s, pellets, \xe9nergie\nhousing =450: kot, loyer du kot, d\xe9neigement, mazout de chauffage, mazout pour la maison\nhousing =45: facture d'eau, facture de l'eau, eau de l'appartement, charges, charges de copropri\xe9t\xe9, charges de copro, copropri\xe9t\xe9, copro, syndic, ordures m\xe9nag\xe8res, taxe d'ordures m\xe9nag\xe8res, taxe fonci\xe8re, taxe d'habitation, d\xe9m\xe9nagement, camion de d\xe9m\xe9nagement, d\xe9m\xe9nageurs, garde-meuble, box de stockage, alarme, facture, factures\ninsurance housing =30: assurance, assurances, assurance habitation, assurance maison, assurance appartement, assurance de la maison, assurance vie, responsabilit\xe9 civile, assurance logement, assurance emprunteur, assurance t\xe9l\xe9phone\ninsurance health =60: mutuelle, mutuelle sant\xe9, assurance sant\xe9, assurance maladie, assurance dentaire, compl\xe9mentaire sant\xe9, caisse maladie, prime maladie, prime d'assurance, prime assurance, prime assurance maladie, prime de caisse maladie\ngifts =30: cadeau, cadeaux, petit cadeau, cadeau d'anniversaire, cadeaux d'anniversaire, cadeau de no\xebl, cadeaux de no\xebl, cadeau de mariage, cadeau de naissance, mariage, carte cadeau, ch\xe8que cadeau, bon cadeau, p\xe8re no\xebl secret, secret santa, cadeau commun, cagnotte, \xe9trennes, cadeau pour la f\xeate des m\xe8res, cadeau f\xeate des m\xe8res, f\xeate des m\xe8res, f\xeate des p\xe8res, bapt\xeame, communion, liste de naissance, anniversaire\ngifts home =25: fleurs, bouquet, bouquet de fleurs, roses, tulipes, fleuriste, chrysanth\xe8mes, orchid\xe9e\ngifts =4: carte d'anniversaire, carte de v\u0153ux, cartes de v\u0153ux, carte de no\xebl, carte postale, cartes postales, papier cadeau, sac cadeau\ngifts gov =20: don, dons, donation, association, asso, \xe9glise, qu\xeate, denier du culte, sdf, crowdfunding, leetchi\nsmoke food fun =11: tabac, bureau de tabac, buraliste, cigarette, cigarettes, clope, clopes, paquet de clopes, paquets de clopes, paquet de cigarettes, tabac \xe0 rouler, feuilles \xe0 rouler, filtres, briquet, vapoteuse, cigarette \xe9lectronique, e-liquide, cigare, cigares, chicha, puff, cbd\npost office home =7: timbre, timbres, envoi, colis, frais de port, frais de livraison, frais d'envoi, coursier, lettre recommand\xe9e, recommand\xe9, chronopost, affranchissement\ngov housing =400: notaire, frais de notaire, fiduciaire, d\xe9claration fiscale\ngov housing =50: cotisation urssaf, cotisations urssaf, d\xe9claration d'imp\xf4ts, comptable, expert-comptable, avocat fiscaliste, honoraires d'avocat, passeport, timbre fiscal, carte d'identit\xe9, acte de naissance, frais bancaires, frais de banque, frais de tenue de compte, commission bancaire, agios, int\xe9r\xeats, urssaf, cotisations, syndicat\ngov housing =250: imp\xf4ts, imp\xf4t, imp\xf4t sur le revenu, taxe, taxes, tva, tr\xe9sor public\nsavings =100: etf, fonds indiciel, fonds, actions_bourse, crypto, cryptos, bitcoin, plan \xe9pargne retraite, investissement, investissements, placement\nincome =1800: salaire, salaires, paie, fiche de paie, treizi\xe8me mois, 13e mois, retraite, acompte sur salaire, solde de tout compte\nincome =250: prime, prime d'activit\xe9, prime de no\xebl, bonus, petit boulot, extra, job d'\xe9t\xe9, heures sup, heures suppl\xe9mentaires, ch\xf4mage, allocations, allocation, allocs, allocations familiales, apl, rsa, caf, aide au logement, bourse, dividende, dividendes, droits d'auteur, indemnit\xe9s, int\xe9ressement, participation, indemnit\xe9s journali\xe8res\neat =4: gipfeli, caf\xe9-cr\xe8me, cr\xe8me au bar, caf\xe9 filtre, caf\xe9 lait, lait russe, cappucino, beigne, beignes, timbit, timbits, queue de castor, queues de castor, cr\xe8me molle, cr\xe8me glac\xe9e, cornet de cr\xe8me glac\xe9e, boule de berlin, gaufre de li\xe8ge, gaufre de bruxelles, th\xe9 froid, rivella, renvers\xe9e, cha\xef latte, sundae, slush\neat =6: jupiler, orval, duvel, leffe, chimay, westmalle, stella artois, maes, chouffe, trappiste, kriek, hoegaarden, cardinal bi\xe8re, feldschl\xf6sschen, calanda, molson, labatt, pichet, chasselas, deux d\xe9cis, trois d\xe9cis\neat =16: assiette valaisanne, planchette valaisanne, r\xf6sti, r\xf6stis, papet vaudois, malakoff, malakoffs, filets de perche, cro\xfbte au fromage, saucisse de veau, cervelas, \xe9minc\xe9, cordon bleu, plat du jour au resto, assiette du jour, boulets li\xe9geois, boulets, vol-au-vent, carbonade, carbonnade, stoemp, waterzooi, am\xe9ricain frites, boulettes frites, cornet de p\xe2tes, tourti\xe8re, p\xe2t\xe9 chinois, smoked meat, steam\xe9, steam\xe9s, hot-dog steam\xe9, club sandwich, sous-marin poulet, ailes de poulet, guedille au homard, bagel, bagels, shish taouk, pita, p\xe2tes au resto, spaghetti bolo, spaghetti bolognaise au resto, table d'h\xf4te, cabane \xe0 sucre, d\xeener au resto, lunch, lunchs\nfood =5: filet am\xe9ricain, am\xe9ricain pr\xe9par\xe9, bleuets, bl\xe9 d'inde, canneberges, atocas, cheddar en grains, fromage en grains, crottes de fromage, lait caill\xe9, cr\xe8me 35, sirop de poteau, tire d'\xe9rable, rago\xfbt, cretons, f\xe8ves au lard, pain de m\xe9nage, tresse, cuchaule, taillaule, vacherin, t\xeate de moine, s\xe9r\xe9, sbrinz, appenzeller, viande s\xe9ch\xe9e, saucisson vaudois, ricola, sugus, ovomaltine, cenovis, aromat, bircherm\xfcesli, bircher, bouch\xe9es au chocolat, sirop de li\xe8ge, maroilles, fromage de herve, herve, chicons, chicon, witloof, crevettes grises, salade de crabe, sandwich garni pour demain, tarte au sucre, tarte au riz, tarte al djote, cuberdons, cuberdon, babeluttes, massepain, cougnou, cougnous, mandarine, oranges sanguines, patate douce, patates douces, courge, butternut, betteraves, rhubarbe, fenouil, artichaut, artichauts, c\xe9leri, navets, choucroute, choux de bruxelles, pommes de terre \xe0 raclette, fromage \xe0 raclette, fondue moiti\xe9-moiti\xe9, moiti\xe9-moiti\xe9\nhair care =30: lissage, balayage, teinture, permanente, taille de cheveux, coloriste\ncare =30: esth\xe9tique, soin des mains, onglerie, bronzage, solarium, \xe9pilation au laser\nclothes =35: chandail, chandails, coton ouat\xe9, hoodie, hoodies, mitaines, mitaine, bobettes, camisole, camisoles, bas de nylon, froc, frocs, salopette, salopettes, kot-\xe0-kot, training, jaquette, jaquettes, tricot de corps, singlet, essuie de bain peignoir, anorak, veste de ski, pantalon de ski, sous-v\xeatements thermiques, gants de ski\nshoes clothes =70: souliers, soulier, gougounes, bottes d'hiver, bottes de pluie, espadrille, runnings, chaussures de ski, chaussures de sport\ntech =400: laptop, natel neuf, nouveau natel, gsm neuf, nouveau gsm, cellulaire neuf, nouveau cellulaire\nphone subs housing =25: gsm, recharge gsm, facture gsm, abonnement gsm, facture de cellulaire, forfait cellulaire, plan cellulaire, abonnement mobile et internet\nsubs housing tech =40: t\xe9l\xe9distribution, t\xe9l\xe9r\xe9seau, c\xe2ble tv, d\xe9codeur, internet et t\xe9l\xe9, abonnement t\xe9l\xe9\ntransit =5: carte dix courses, carte 10 voyages, carte dix voyages, billet zone, billet unireso, funiculaire, t\xe9l\xe9ph\xe9rique, t\xe9l\xe9cabine, bateau, billet de bateau, trottinette partag\xe9e, v\xe9lo partag\xe9, traversier, passage d'autobus\ntransit =75: abonnement mensuel de bus, abonnement de tram, abonnement tl, abonnement tpg, abonnement mobilis, abonnement sncb, abonnement de train, abonnement scolaire bus, passe mensuelle, demi-tarif, abonnement demi-tarif, carte journali\xe8re cff, carte journali\xe8re commune\nfun sport =75: carte journali\xe8re, carte journali\xe8re ski, passe de ski, billet de ski, billets de ski, journ\xe9e de ski, abonnement de ski, magic pass, patins, patins \xe0 glace, ar\xe9na, club de hockey, raquettes \xe0 neige, luge, piste de luge\ncar fuel transit =75: changement d'huile, plaques d'immatriculation, plaque d'immatriculation, changement de pneus, pose de pneus, \xe9quilibrage, garagiste moto, expertise de la voiture, expertise voiture, service des automobiles, antirouille, remorque, pneus d'\xe9t\xe9, pneus d'hiver, pneu d'hiver, balais d'essuie-glace\ncar fuel transit gov =280: immatriculation, permis de circulation, imp\xf4t auto, taxe de circulation, taxe auto, taxe voiture, imp\xf4t voiture, assurance rc auto\ncar fuel transit =75: cours de conduite, cours de conduite auto, examen de conduite, permis th\xe9orique, permis pratique\ngov housing =500: pr\xe9compte immobilier, pr\xe9compte, imp\xf4ts cantonaux, imp\xf4t cantonal, imp\xf4ts communaux, imp\xf4t f\xe9d\xe9ral, imp\xf4t \xe0 la source, acompte d'imp\xf4ts, acomptes d'imp\xf4ts, taxes scolaires, taxes municipales, taxe scolaire, taxe municipale, taxe communale, taxe de bienvenue\ngov housing =45: taxe poubelle, taxe d\xe9chets, taxe au sac, taxe pompiers, commune, administration communale, extrait de casier judiciaire, attestation, acte d'origine, permis de s\xe9jour, titre de s\xe9jour, poursuites, frais de rappel, rappel de facture, timbres fiscaux\nhome care =12: sacs poubelles, sacs poubelle tax\xe9s, tabs lave-vaisselle, papier wc, essuies, essuie de vaisselle, essuies de vaisselle, papier de toilette, papier m\xe9nage, sacs \xe0 ordures, sacs \xe0 vidanges, produit pour le sol, wassingue, torchon, raclette de sol, linges, linge de bain\ndecor furniture home =35: catalogne, doudou de lit, toile cir\xe9e, lampadaire solaire, sapin en pot, lumi\xe8res de no\xebl, cr\xe8che en bois\nfurniture =260: divan, sofa, garde-robe, plumard, matelas neuf, causeuse, bureau debout\nhome tech furniture =500: souffleuse, souffleuse \xe0 neige, tondeuse \xe9lectrique, laveuse, s\xe9cheuse, balayeuse, cuisini\xe8re, po\xeale \xe0 bois, po\xeale \xe0 granul\xe9s, taque de cuisson, lessiveuse, machine \xe0 lessiver, s\xe9choir, chauffe-eau, boiler, four \xe0 micro-ondes, malaxeur, percolateur\ntools home housing =120: vitrier, ramoneur communal, entretien chaudi\xe8re, entretien du chauffage, d\xe9neigeur, paysagiste, concierge, d\xe9boucheur de canalisation, exterminateur, installateur sanitaire, sanitaire, chapiste, plafonneur\nhousing =600: hypoth\xe8que du mois, versement hypoth\xe8que, pr\xeat hypoth\xe9caire, cr\xe9dit hypoth\xe9caire, garantie locative, garantie de loyer, loyer et charges, frais de condo, condo, logement \xe9tudiant, frais communs, charges communes\npower housing =120: chauffage \xe9lectrique, facture d'hydro, facture hydro, mazout maison, d\xe9compte de chauffage, d\xe9compte chauffage, d\xe9compte de charges, facture de chauffage\nhousing =60: eau vivaqua, eau de la ville, consommation d'eau, compteur d'eau, facture des eaux\nkids school =350: garde parascolaire, garderie scolaire, service de garde, uape, accueil extrascolaire, garderie en milieu familial, cpe, maman de jour, cr\xe8che du mois, frais de cr\xe8che, frais de garderie, frais de garde, jardin d'enfants\nkids school =60: classe verte, classe de neige, classes vertes, classes de neige, camp de jour, camp d'\xe9t\xe9, camp scout, camp de ski, plaine de jeux, plaine de vacances, scouts, scoutisme, louveteaux, cotisation scout, cotisation des scouts, patro, repas scolaires, repas chauds, photo de classe\nhealth =70: physio, physioth\xe9rapeute, physioth\xe9rapie, physioth\xe9rapie du dos, logop\xe8de, logop\xe9die, massoth\xe9rapeute, massoth\xe9rapie, permanence m\xe9dicale, franchise m\xe9dicale, quote-part, ticket mod\xe9rateur, garde m\xe9dicale, polyclinique, naturopathe, hom\xe9opathe, ergoth\xe9rapeute, hygi\xe9niste, proth\xe9siste, audioproth\xe9siste, vaccination\nhealth care =14: tylenol, advil, dafalgan, algifor, perdolan, sirop contre la toux, gouttes pour les yeux, test grossesse, droguiste\npets =30: liti\xe8re \xe0 chat, liti\xe8re pour minet, nourriture \xe0 chat, nourriture \xe0 chien, moul\xe9e, os \xe0 m\xe2cher, copeaux\ngifts =35: \xe9trenne, saint-nicolas, cadeau de saint-nicolas, enveloppe de mariage, cadeau collectif, cadeau de d\xe9part, cagnotte de d\xe9part, cadeau de communion, cadeau de bapt\xeame, f\xeate nationale enfants\nfun =20: carte de mus\xe9e, mus\xe9e d'art, passeport mus\xe9es, chasse au tr\xe9sor, kermesse, ducasse, foire, carnaval, luna park, parc \xe0 trampolines, trampoline, quilles, partie de quilles, bingo au village, tombola, loterie romande, swisslos, loto-qu\xe9bec, gratteux, billet de loto, lotto\nincome =450: allocation familiale, allocations d'\xe9tudes, p\xe9cule de vacances, p\xe9cule, prime de fin d'ann\xe9e, revenu d'int\xe9gration, treizi\xe8me, allocation canadienne pour enfants, remboursement d'imp\xf4ts, retour d'imp\xf4ts, retour d'imp\xf4t, assurance-emploi, paye de vacances, pension, rente, rente avs, bourse d'\xe9tudes\n"),s=A.dlq("food =38: carrefour, carrefour city, carrefour market, carrefour express, carrefour contact, auchan, leclerc, e.leclerc, centre leclerc, intermarch\xe9, inter march\xe9, inter, super u, hyper u, u express, syst\xe8me u, magasin u, monoprix, monop, monop', franprix, casino_super, g\xe9ant casino, petit casino, casino shop, lidl, aldi, netto, leader price, picard, cora, match_super, supermarch\xe9 match, spar, vival, proxi, coccinelle, g20, simply market, grand frais, biocoop, naturalia, la vie claire, bio c bon, satoriz, day by day, les nouveaux robinsons, costco, metro_super, colruyt, delhaize, ad delhaize, proxy delhaize, proxy, okay_super, migros, coop, denner, volg, manor, iga, provigo, maxi, super c, loblaws, march\xe9 bonsecours, cactus, houra, la ruche qui dit oui, too good to go, toogoodtogo, gorillas, flink\nfood eat =25: saq\nfood =9: nicolas, marie blach\xe8re, paul boulangerie, brioche dor\xe9e, la mie c\xe2line, couche-tard, la pani\xe8re, jeff de bruges, l\xe9onidas, kusmi tea, palais des th\xe9s, nespresso, feuillette, fournil, eric kayser, boulangerie ange, relay\nfood home clothes =70: galeries lafayette, printemps_shop, le bon march\xe9, bhv, bazar de l'h\xf4tel de ville, la redoute, veepee, showroompriv\xe9\neat =6: starbucks, costa coffee, columbus caf\xe9, columbus, dunkin, dunkin donuts, h\xe4agen-dazs, ben and jerry's, amorino, cora_resto, tim hortons, krispy kreme, caf\xe9 joyeux\neat =13: mcdonald's, mcdonalds, mcdonald, mcdo, macdo, mac do, mc do, burger king, bk, kfc, quick, five_guys, domino's, dominos, domino's pizza, pizza hut, o'tacos, otacos, subway, big fernand, flunch, buffalo grill, buffalo, hippopotamus, hippo, courtepaille, l\xe9on de bruxelles, del arte, pizza del arte, la pataterie, au bureau, la boucherie resto, sushi shop, planet sushi, c\xf4t\xe9 sushi, pokawa, cojean, exki, pr\xeat \xe0 manger, pret a manger, class'croute, class croute, big mamma, vapiano, bagelstein, french tacos, chamas tacos, pitaya, bchef, il ristorante, crescendo, memphis, la cri\xe9e, factory & co, popeyes, taco bell, st-hubert, a&w, frituur, exki resto\neat =22: uber eats, ubereats, deliveroo, just eat, justeat, frichti, takeaway.com, smood, doordash, skip the dishes\ncare =18: sephora, marionnaud, nocib\xe9, yves rocher, l'occitane, occitane, kiko, lush, the body shop, body shop, rituals, aroma-zone, aroma zone, planet parfum, ici paris xl, beauty success, adopt, une heure pour soi, typology, my.com\ndecor party home =12: ava, club papeterie\ncare home =14: kruidvat, dm, m\xfcller, di_shop\nclothes =45: jbc, zara, mango, h&m, h et m, hm, primark, kiabi, la halle, g\xe9mo, celio, jules, brice, cama\xefeu, promod, etam, undiz, jennyfer, pimkie, bershka, pull and bear, pull & bear, stradivarius, massimo dutti, uniqlo, c&a, c et a, cos, bonobo, cache-cache, cache cache, naf naf, caroll, s\xe9zane, maje, sandro, the kooples, zadig et voltaire, zadig, comptoir des cotonniers, petit bateau femme, devred, armand thiery, princesse tam tam, princesse tam-tam, calzedonia, intimissimi, tezenis, darjeeling, levi's, levis, lacoste, shein, asos, zalando, vinted, vestiaire collective, asphalte, burton, bizzbee, damart, simons, winners, monki, weekday\nshoes clothes =65: foot locker, footlocker, courir, eram, bocage, minelli, san marina, chaussea, besson, besson chaussures, sarenza, spartoo, vans, converse, birkenstock, dr martens, doc martens, bata, jonak, veja, geox, crocs, la halle aux chaussures, torfs, dosenbach, ochsner shoes\nsport clothes fun =50: nike, adidas, puma, decathlon, d\xe9cathlon, go sport, intersport, sport 2000, jd sports, jd, au vieux campeur, vieux campeur, under armour, new balance, asics, ekosport, snowleader, private sport shop, ochsner sport, sports experts\ntech =90: darty, fnac, boulanger_shop, ldlc, cdiscount, rue du commerce, materiel.net, apple store, apple, samsung, xiaomi, back market, backmarket, easycash, easy cash, cash converters, cultura tech, media markt, mediamarkt, vanden borre, kr\xebfel, coolblue, digitec, interdiscount, best buy, bureau en gros, save my phone, point service mobiles, grosbill, electro d\xe9p\xf4t, electro depot, elexio\ngaming fun tech =45: micromania, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games, instant gaming\ndecor home furniture =30: maisons du monde, zara home, h&m home, gifi, la foir'fouille, foir fouille, foirfouille, casa_shop, casa, alin\xe9a, muji, sostrene grene, s\xf8strene grene, flying tiger, tiger, hema, z\xf4dio, zodio, habitat, ampm, madura, centrakor, stokomani, westwing, bouchara\nhome food =8: action, noz, babou, b&m, bm, tout \xe0 un euro, bazar, dollarama, maxi bazar, trafic_shop, wibra, landi\nfurniture home =80: ikea, conforama, but_shop, fly, roche bobois, la maison convertible, jysk, camif, made.com, miliboo, emma matelas, literie, la compagnie du lit, tediber, pfister, structube\ntools home garden housing =40: leroy merlin, leroy, castorama, casto, brico d\xe9p\xf4t, brico depot, bricorama, bricomarch\xe9, bricoman, mr bricolage, monsieur bricolage, weldom, point p, manomano, w\xfcrth, hubo, brico, gamma, jumbo, rona, r\xe9no-d\xe9p\xf4t, canadian tire, home depot\ngarden home =25: truffaut, jardiland, gamm vert, botanic, villaverde, delbard\ncrafts hobby fun =18: mondial tissus, rougier et pl\xe9, rougier & pl\xe9, la droguerie, phildar, berg\xe8re de france, creavea, cultura loisirs, g\xe9ant des beaux-arts, michaels\nbooks fun school =18: cultura, gibert, gibert joseph, decitre, furet du nord, le furet du nord, mollat, sauramps, amazon kindle, renaud-bray, archambault, payot, momox, recyclivre\nfuel car transit =50: total_station, totalenergies, total energies, total access, esso, shell, bp, avia, agip, eni, elan, q8, petro-canada, ultramar, tamoil, ionity, tesla supercharger, superchargeur, electra, fastned, dyneff\ncar =60: norauto, midas, feu vert, speedy, euromaster, point s, roady, oscaro, carglass, france pare-brise, mister auto, autodoc, allopneus, vulco, auto5, l'argus\ntransit =14: uber, bolt, heetch, freenow, free now, g7, taxis g7, kapten, sncf, ouigo, inoui, tgv inoui, oui.sncf, sncf connect, ratp, transilien, tcl, tiss\xe9o, tbm, tan_bus, star_bus, ilevia, blablacar, bla bla car, flixbus, blablabus, blablacar bus, eurolines, trainline, eurostar, thalys, lime, dott, tier, voi, pony, v\xe9lib', velib, v\xe9lo'v, cityscoot, getaround bus, citiz, stib, tec, de lijn, nmbs, cff, sbb, tpg, mobilis, stm, opus, exo, communauto, tickets restaurant bus\ntravel transit fun =160: airbnb, abritel, booking, booking.com, hotels.com, air france, transavia, easyjet, easy jet, ryanair, vueling, volotea, lufthansa, brussels airlines, air canada, air transat, swiss air, expedia, opodo, kayak voyage, edreams, liligo, lastminute, club med, fram, nouvelles fronti\xe8res, promovacances, voyage priv\xe9, pierre et vacances, pierre & vacances, center parcs, belambra, huttopia, vvf, g\xeetes de france, ibis, ibis budget, novotel, mercure, campanile, kyriad, b&b hotels, b&b h\xf4tel, f1, premi\xe8re classe, accor, hertz, europcar, sixt, avis, rent a car, getaround, ouicar, turo, corsica ferries, brittany ferries, corsair\nkids clothes =30: orchestra, vertbaudet, sergent major, petit bateau, oka\xefdi, okaidi, jacadi, du pareil au m\xeame, dpam, tape \xe0 l'\u0153il, tao, natalys, aubert, autour de b\xe9b\xe9, b\xe9b\xe9 9, kidiliz, zeeman\ntoys kids fun gifts =28: la grande r\xe9cr\xe9, grande r\xe9cr\xe9, jou\xe9 club, jou\xe9club, king jouet, kingjouet, toys r us, picwictoys, picwic, oxybul, nature et d\xe9couvertes, nature & d\xe9couvertes, fnac jouets, lego store, disney store, maxi toys, dreamland, franz carl weber\npets =35: maxi zoo, animalis, tom & co, tom and co, m\xe9dor et compagnie, zooplus, wanimo, ultra premium direct, qualipet, mondou\nhealth =45: optic 2000, optical center, krys, afflelou, alain afflelou, atol, g\xe9n\xe9rale d'optique, grand optical, lissac, les opticiens mutualistes, jimmy fairly, sensee, lentillesmoinscheres, visiondirect, audika, amplifon, doctolib, qare, livi, pharmacie lafayette, jean coutu, pharmaprix, familiprix, amavita, sun store, fielmann, pearle, multipharma\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, canal plus, canal+, canal, mycanal, molotov, ocs, paramount plus, paramount+, prime video, amazon prime, prime, hbo max, hbo, max_tv, apple music, apple tv, apple tv+, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, adn, salto, bein sports, bein, dazn, rmc sport, deezer, tidal, audible, nextory, youboox, twitch, office 365, microsoft 365, adobe, photoshop, canva, chatgpt, chat gpt, claude pro, claude ai, notion, tinder, bumble, meetic, duolingo, strava, linkedin, linkedin premium, mediapart, le monde, le figaro, lib\xe9ration, l'\xe9quipe, ouest-france, ouest france, les \xe9chos, t\xe9l\xe9rama, la presse, le devoir, le soir, le temps, crave, tou.tv, illico\nsport fun =32: basic-fit, basic fit, fitness park, keep cool, keepcool, neoness, l'orange bleue, orange bleue, on air fitness, cmg, vita libert\xe9, magic form, moving, elancia, gymlib, urban sports, classpass, ucpa, climb up, arkose, five, le five, urban soccer, urbansoccer, \xe9conofitness, nautilus plus, jims\nphone subs housing =25: orange_mobile, sfr, red by sfr, red sfr, bouygues, bouygues telecom, b&you, free, freebox, sosh, prixtel, la poste mobile, nrj mobile, lycamobile, lebara, syma, coriolis, livebox, bbox, proximus, telenet, voo, mobile vikings, swisscom, salt, sunrise, videotron, vid\xe9otron, bell, rogers, fizz, telus, koodo\npower housing =75: edf, engie, totalenergies \xe9lectricit\xe9, eni gaz, ekwateur, enercoop, ilek, octopus energy, octopus, vattenfall, mint \xe9nergie, ohm \xe9nergie, luminus, hydro-qu\xe9bec, hydro qu\xe9bec, hydro, enedis, grdf, romande \xe9nergie\nhousing =45: veolia, v\xe9olia, suez, saur, eau de paris, foncia, nexity, citya, verisure, homiris, seloger, shurgard, une pi\xe8ce en plus, homebox\ninsurance car housing =60: maif, macif, matmut, maaf, gmf, groupama, axa, allianz, generali, mma, direct assurance, l'olivier, olivier assurance, lovys, luko, leocare, aviva, abeille assurances, pacifica, ag insurance, ethias, la mobili\xe8re, mobili\xe8re, helvetia, desjardins, intact, amaguiz, eurofil\ninsurance health =60: harmonie mutuelle, mgen, malakoff humanis, ag2r, apicil, april, swiss life, css, groupe mutuel, helsana, assura, partenamut, solidaris\npost office home =8: la poste, colissimo, mondial relay, relais colis, chronopost shop2shop, dhl, ups, fedex, dpd, gls, bpost, postes canada, vinted go\ngifts gov =20: croix-rouge, croix rouge, restos du c\u0153ur, restos du coeur, secours populaire, secours catholique, emma\xfcs, t\xe9l\xe9thon, m\xe9decins sans fronti\xe8res, unicef, wwf, greenpeace, handicap international, action contre la faim, ligue contre le cancer, les petits fr\xe8res des pauvres, fondation abb\xe9 pierre, fondation de france, gofundme, helloasso, ulule, kisskissbankbank, wikip\xe9dia, wikipedia\ngifts =25: interflora, aquarelle.com, florajet, etsy, smartbox, wonderbox, bergamotte, monsieur marguerite, happy, au nom de la rose\nfun =12: ugc, path\xe9, path\xe9 gaumont, gaumont, mk2, cgr, kinepolis, kin\xe9polis, megarama, cineplex, cin\xe9-pass, louvre, le louvre, mus\xe9e d'orsay, orsay, tour eiffel, versailles, ch\xe2teau de versailles, ticketmaster, fnac spectacles, billetreduc, dice, shotgun, fdj, la fran\xe7aise des jeux, fran\xe7aise des jeux, winamax, betclic, unibet, parions sport, zeturf, loto qu\xe9bec\nfun travel =90: disneyland, disneyland paris, parc ast\xe9rix, puy du fou, futuroscope, europa-park, walibi, pairi daiza\nsavings =100: trade republic, boursorama_bourse, degiro, etoro, coinbase, binance, yomoni, nalo, goodvest, linxea, bourse direct, scalable, ledger, wealthsimple\n? =30: amazon, ebay, leboncoin, le bon coin, aliexpress, ali express, temu, wish, rakuten, marketplace, klarna, alma, brocante, vide-grenier, vide-greniers, puces, march\xe9 aux puces, friperie, ressourcerie, recyclerie, centre commercial, boutique, magasin, achat en ligne, shopping, trucs, choses, achats, truc, bricoles, babioles, b\xeatises, caprice, divers, petite folie, march\xe9 de no\xebl\nfood =38: okay, albert heijn, albert-heijn, louis delhaize, shop and go, shop & go, shop&go, carrefour hyper, bio-planet, bio planet, sequoia, f\xe4rm, makro, renmans, spar colruyt, coop pronto, coop city, migrolino, migros take away, manor food, globus, landi super, aligro, prodega, topcc, satellite denner, avec shop, k kiosk food, alnatura, iga extra, metro plus, adonis, march\xe9 adonis, pa supermarch\xe9, rachelle b\xe9ry, avril supermarch\xe9, walmart, wal-mart, sobeys, mayrand, march\xe9 jean-talon, march\xe9 atwater, bonichoix, boni choix, kim phat, giant tiger, tigre g\xe9ant, alcampo, hello fresh, hellofresh\nfood =8: valrhona, neuhaus, godiva, galler, pierre marcolini, laderach, l\xe4derach, spr\xfcngli, favarger, le pain quotidien, panos, boulangerie paul, premi\xe8re moisson, ace bakery, valentine \xe9picerie, boni soir, bonisoir, sept-onze, 7-eleven, seven eleven, press shop, night and day, night & day, relay shop\neat =14: lunch garden, panos sandwich, pizza hut belgique, delitraiteur, ellis gourmet burger, ellis burger, be burger, manhattn's, bavet, balls and glory, wasbar, le pain quotidien resto, holy cow, holycow, black tap, coop restaurant, migros restaurant, manora, brezelk\xf6nig, tibits, hitzberger, dieci, molino, saint-hubert, saint hubert, st hubert, la cage, la cage aux sports, la cage brasserie sportive, la belle province, lafleur, normandin, benny & co, r\xf4tisserie benny, harvey's, wendy's, tha\xef express, thai express, sushi shop qu\xe9bec, boustan, basha, madisons, b\xe2ton rouge, pacini, mikes, east side mario's, chez ashton, ashton, frite alors, poulet rouge, copper branch, juliette et chocolat, all\xf4 mon coco, eggspectation, tutti frutti, l'\u0153ufrier, five guys, wingstop, o'burger, nabab, waffle factory, ikea resto\neat =6: second cup, van houtte, mccaf\xe9, starbucks coffee, presse caf\xe9, java u, caf\xe9 d\xe9p\xf4t, davids tea, david's tea, dairy queen, cr\xe9my, chocolats favoris, pinkberry, australian ice cream, australian home made ice cream, pain quotidien\ncare =22: ici paris, di beauty, medi-market, medimarket, import parfumerie, marionnaud suisse, douglas, l'occitane en provence, shoppers drug mart, lise watier, dans un jardin, the ordinary, bath and body works, bath & body works\nclothes =48: c&a belgique, bel&bo, bel et bo, e5, e5 mode, mayerline, lola & liza, essentiel antwerp, xandres, wibra mode, tally weijl, chicor\xe9e, pkz, bong\xe9nie, bongenie, grieder, v\xf6gele, charles v\xf6gele, blackout, zebra, la maison simons, marshalls, l'\xe9quipeur, mark's, reitmans, rw&co, garage clothing, ard\xe8ne, aritzia, frank and oak, urban planet, old navy, la baie, la baie d'hudson, hudson's bay, lululemon, roots, bikini village, la vie en rose, village des valeurs, renaissance, kringwinkel, les petits riens, petits riens, uniqlo suisse, humana\nshoes clothes =70: shoe discount, brantano, avance chaussures, v\xf6gele shoes, dosenbach chaussures, browns, panda chaussures, softmoc, globo, call it spring\nsport clothes fun =55: athleteshop, a.s.adventure, as adventure, a.s. adventure, snow leader, sportxx, sport xx, transa, mountain equipment, mountain equipment coop, mec, la cord\xe9e, sail, altitude sports, sport expert, atmosphere, d\xe9cathlon suisse, b\xe4chli\ntech =90: fust, microspot, melectronics, m-electronics, steg, brack, galaxus, conrad, exellent, eldi, krefel, media markt belgique, la source, the source, future shop, canada computers, brault et martineau, brault & martineau, corbeil, visions electronics, bureau en gros informatique\ndecor home furniture =35: casa d\xe9co, dille & kamille, dille et kamille, hema belgique, xenos, blokker, s\xf8strene, interio, micasa, butlers, bouclair, homesense, home sense, linen chest, stokes, ares cuisine\nhome food =10: euroshop, euro shop, dollar tree, dollar plus, tout pour un dollar, l'aubainerie, rossy, hart, big bazar, zeemann\nfurniture home =120: weba, meubles toff, sofaco, leen bakker, kwantum, gautier, m\xf6max, conforama suisse, livique, toptip, lipo, xxxlutz, the brick, tanguay, ameublements tanguay, dormez-vous, dormez vous, article meubles, mobilia, maison corbeil\ntools home garden housing =42: bauhaus, coop brico, coop brico und hobby, coop bau und hobby, coop bau+hobby, bau+hobby, do it, do it garden, doit garden, migros do it, hornbach, landi jardin, brico planit, brico plan-it, bricoplanit, horta, floralux, patrick morin, bmr, canac, r\xe9no d\xe9p\xf4t, reno-depot, reno depot, home hardware, timber mart, botanix\nbooks fun school =18: standaard boekhandel, standaard, filigranes, tropismes, slumberland, fnac livres, payot librairie, orell f\xfcssli, librairie basta, zytglogge, coles, chapters, librairie renaud-bray, librairie raffin\nfuel car transit =50: migrol, migrol station, coop pronto essence, socar, ruedi r\xfcssel, agrola, esso express, dats 24, dats24, gabriels, octa+, lukoil, g&v, texaco, crevier, harnois, couche-tard essence, irving, sonic, olco, circle k\ntransit =12: sncb, nmbs mobile, brupass, villo, cambio, poppy, blue-bike, de lijn ticket, flibco, collecto, taxis verts, bls, sob, postauto, car postal, carpostal, cars postaux, tl, transports lausannois, tpf, tpn, transn, unireso, publibike, pick-e-bike, mobility, mobility carsharing, donkey republic, bixi, exo train, rtc, rtl, stl, amigo express, via rail, orl\xe9ans express, taxi coop, t\xe9o taxi, communauto auto\ntravel transit fun =170: brussels airlines vol, tui, tui fly, sunweb, neckermann, ryanair vol, swiss airlines, kuoni, hotelplan, interhome, ebookers, air creebec, porter, porter airlines, sunwing, westjet, flair, vacances transat, voyages \xe0 rabais, redtag, s\xe9paq, sepaq, youth hostel, reka, parcs canada\nkids clothes =32: jbc enfants, dreambaby, dream baby, p'tit chou, baby walz, souris mini, deux par deux, west coast kids\ntoys kids fun gifts =30: fun belgique, dreamland jouets, broze, franz carl weber jouets, king jouet suisse, toupie, benjo, mastermind toys, au jeu de l'oie\npets =35: maxi-zoo, aveve, tom&co, fressnapf, meiko, pet smart, petsmart, global pet foods, chico, boutique d'animaux chico\nhealth care =25: pharmacie multipharma, lloyds pharma, newpharma, farmaline, pharmacie populaire, pharmacieplus, pharmacie sun store, coop vitality, benu, brunet, proxim, uniprix, acc\xe8s pharma\nhealth =120: hans anders, pearle opticiens, grand optical belgique, visilab, mcoptic, kochoptik, new look, iris lunettes, greiche & scaff, greiche et scaff, bonlook, dent suisse, ardentis, mutualit\xe9 chr\xe9tienne, mutualit\xe9 socialiste\ninsurance car housing =75: ag assurances, baloise, b\xe2loise, dvv, kbc assurances, vivium, p&v, corona direct, yuzzu, belfius assurances, vaudoise, vaudoise assurances, zurich assurances, smile direct, simpego, desjardins assurances, intact assurance, belairdirect, la capitale, ssq, beneva, saaq, promutuel, touring, touring secours, tcs, caa, caa-qu\xe9bec, vab\ninsurance health =320: visana, swica, sanitas, concordia, kpt, atupri, sympany, okk, \xf6kk, philos, intras, mutuel assurance, wincare, sanagate, compact assurance maladie, eGK\nphone subs housing =40: proximus mobile, scarlet, voo mobile, hey telecom, hey!, digi belgique, telenet mobile, wingo, yallo, m-budget mobile, migros mobile, coop mobile, coopmobile, lebara suisse, aldi suisse mobile, quickline, upc, net+, netplus, fido, bell mobilit\xe9, virgin plus, virgin mobile, public mobile, freedom mobile, cogeco, distributel, ebox, oxio, lucky mobile\nsubs fun =14: rtl play, streamz, bruzz, blue tv, play suisse, club illico, tou.tv extra, sportsnet, rds direct, la libre, la derni\xe8re heure, l'\xe9cho, l'avenir, 24 heures, tribune de gen\xe8ve, la libert\xe9, journal de montr\xe9al, oh dio, rossel, nrc\npower housing =95: total energies belgique, eneco, bolt \xe9nergie, cociter, sibelga, fluvius, luminus \xe9lectricit\xe9, vivaqua, swde, cile, farys, sig, groupe e, services industriels, bkw, ewz, viteos, gaz m\xe9tro, \xe9nergir, energir\nsport fun =38: jims fitness, basic fit belgique, aspria, activ fitness, let's go fitness, let's go, fitness park suisse, non-stop gym, nonstop gym, update fitness, migros fitness, kieser, kieser training, \xe9nergie cardio, nautilus, pro gym, world gym, orangetheory, bota bota, allez up, bloc shop\nfun =16: utopolis, imagix, cin\xe9plex, cin\xe9mas guzzo, guzzo, cin\xe9ma beaubien, plopsaland, plopsa, bobbejaanland, technopolis, bellewaerde, aqualibi, europa park, aquaparc, aquatis, conny-land, la ronde, village vacances valcartier, granby, zoo de granby, biod\xf4me, aquaboulevard, ticketcorner, starticket, evenko, billetterie, betfirst\n"),r=B.c("(?<![a-z'])[dl]'(?=[a-z])",!0,!1,!1),q=F.dO("de du des la le les l d a au aux un une pour mon ma mes ton ta"),p=F.dO("restaurant resto restau bar cantine brasserie bistrot bistro italien chinois indien japonais mexicain pizzeria grill buffet terrasse libanais thai vietnamien\n"),o=F.dO("abonnement forfait billet billets place places entree entrees appli facture ticket tickets jeu jeux cours cotisation commande repas diner dejeuner courses course vetement mensualite truc trucs colis achat carte station plein livraison sandwich box boutique magasin\n"),n=F.dO("voyage vacance voiture bar marche entree place bebe chien chat maison jeu telephone portable mobile jardin table bureau cheval cours truc chose achat courses course repas dejeuner diner manger sortie soiree fete billet ticket colis cuisine coupe facture famille creme ecole universite fac anniversaire mariage terrasse switch basse assurance boite papier menage eau regle station verre pot coup sac boisson panier couverture serviette serviettes haut formule menu chambre livre carnet magasin boutique garage anniversaires noel visite film\n"),m=B.c("^(?:mes )?(?:shopping|achats?)(?: en ligne)?$|^compras$",!0,!1,!1),l=B.a4("F<nj>"),k=x.N
l=B.bt(["pets",B.d([F.dC("Chien","chiens?|chienne|hund|dog","laisse|chiot|canin|promen"),F.dC("Chat","chats?|chatte|katze|cat","litiere|griffoir|chaton"),F.dC("Cheval","cheval|chevaux|equitation|pferd|horse","marechal|foin|selle"),F.dC("Aquarium","poissons|aquariums?","poisson"),F.dC("Oiseaux","oiseaux?","oiseau|cage")],l),"car",B.d([F.dC("Voiture","voiture|auto|bagnole","roue|pneu|garag|mecan|vidange|frein|controle tech|pare|peage|parking|stationn|amende|ecole|lavage|batterie|revision"),F.dC("Moto",v,v),F.dC("V\xe9lo","velos?","velo"),F.dC("Parking","parking|stationnement","stationn|horodat|parcm")],l),"transit",B.d([F.dC("Bus et train","metro|bus|trains?|sncf|tram","metro|bus|train|tram|ticket|billet|navigo|rer|ter|tgv"),F.dC("Taxi","taxis?|uber|vtc","taxi|uber|vtc|bolt|heetch")],l),"health",B.d([F.dC("Dentiste","dentiste","dent|detart|carie|devital|orthodon|bague|implant|couronne"),F.dC("M\xe9decin","medecins?|docteur","medec|docteur|general|consult|kine|cliniq|hopital|psy|gyneco|pediat|dermat|osteo"),F.dC("Pharmacie","pharmacie|medicaments","pharma|medicament|sirop|ordonnan|ibuprof|doliprane|paracet|aspirin|vitamin|antibio|cachet")],l)],k,B.a4("z<nj>"))
k=B.bv($.dU2(),k)
k.C(0,$.dbx())
return F.aRZ(u,p,r,l,k,q,o,m,s,A.epl(),t,n)})
w($,"f3X","dU2",()=>F.dO("je tu il elle on nous vous ils elles me te se moi toi lui eux leur leurs y en mon ma mes ton ta tes son sa ses notre nos votre vos j m t s n c d l qu\nun une des du de le la les au aux ce cet cette ces ca cela ceci celui celle ceux celles autre autres meme memes certain certains quelque quelques quelqu_un rien\na dans sur sous avec sans par pour chez vers entre contre depuis jusque jusqu jusqu_a pendant selon comme hors devant derriere avant apres pres cote\net ou ni mais donc or car que qui quoi dont si non oui ne pas plus moins tres trop tant aussi encore puis ensuite alors enfin deja toujours jamais bien mal peu beaucoup tout toute tous toutes chaque seulement juste environ presque quasiment vraiment carrement surtout plutot\nai as avons avez ont avais avait avions avaient aurai aura eu eus suis es est sommes etes sont etais etait etions etaient ete etre sera seront serait ayant fait fais faire faites faisait faisais fallu faut\ndepense depenses depenser paye paie_v payer payes payee payees paya regle_v regler achete achetes achetee acheter achat_v coute coutait coutaient coutent couter coutaient valait vaut vaux laisse_v laisser claque craque pris prise prends prend prendre prenait mange_v bu boire\nalle allee allees alles aller vais va vas allons allait venu venue venir viens vient revenu revenue rentre rentree reviens passe_v passee ramene ramener emmene amene rapporte\nmis mise mets met mettre metsmoi note_v noter ajoute ajouter ajoutes enregistre enregistrer inscris inscrire marque marquer rajoute rajouter compte_v veux voudrais voulais veut vouloir besoin ai_besoin peux peut pourrais pourrait pouvez puis_je dois\ncommande commandes commander reserve reserver sorti sortie_v sortis sortir sort recupere recuperer trouve_v\naujourd_hui hier avant_hier demain apres_demain matin midi soir soiree_v nuit apres_midi jour jours journee semaine semaines mois an ans annee annees maintenant tot tard moment instant tout_a_l_heure fois dernier derniere derniers dernieres prochain prochaine premier premiere premiers premieres deuxieme second seconde troisieme quatrieme\nlundi mardi mercredi jeudi vendredi samedi dimanche wk\njanvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre\neuro euros eur centime centimes cents cent_ balles balle dollar dollars franc francs piastres piastre livres_sterling total totale totaux tout_compris somme montant prix tarif quantite\neuh heu hein ben bah bon bonne ah oh eh hop ok okay d_accord salut bonjour bonsoir merci stp svp s_il ecoute tiens regarde voyons voila alors_ disons dis dire pardon attends attend exact exactement crois pense suppose imagine genre peutetre peut_etre sais sait parait franchement sinon bref quoi_ du_coup voila_ zut mince merde putain oups ouf ouais nan nickel super_\nnouveau nouvelle nouveaux nouvelles neuf neufs neuve neuves vieux vieille vieilles ancien ancienne grand grande grands grandes petit petite petits petites gros grosse cher chere chers cheres beau belle beaux bonne bons bonnes joli jolie paire paires deux_\nou_ quand combien ici la_ labas ailleurs dehors dedans loin\nlieu endroit coin mari femme copain copine coloc colocs blonde chum char_ pis interac bancontact retour\npersonne personnes gens monde pote potes ami amis amie amies collegue collegues\ncarte cb bleue credit visa mastercard\nunite unites piece pieces paquet paquets boite_ bouteille bouteilles sachet barquette tranche tranches kilo kilos litre litres gramme gramme grammes pack packs part parts morceau\nargent fric sous_ thune tunes acheter_\n"))
w($,"fg0","dbx",()=>F.dO("donne donnee donnes donner donnent envoye envoyer envoie envois_v transfere transferer transferes vire virer virement virements prete pretee preter emprunte emprunter rembourse remboursee rembourser remboursent rendu rendue rendre rends rend rendent doit devait offert offerte offrir offre encaisse encaisser touche toucher gagne gagner vendu vendue vendus vendre vends vend trouve recu recois recoit recevoir verse versee verser perdu perdre loue louer repare reparer renouvele invite inviter visite_v vu vue utilise souscrit\nretire retiree retirer retire_v retrait retraits retires distributeur dab depose deposer depot recharge_v recharger recharge charge charger bouge bouger deplace deplacer passe passer mets basculer bascule economise economiser epargne_v epargner garde garder place_v placer investi investir investis remis remettre partage partager divise diviser separe fete_v feter rempli remplir reduction remise rabais solde promo offre_v pourboire total paiement mensuel mensuelle prelevement preleve prelevee reservation change_v fini\n"))
w($,"ffT","e38",()=>B.c("(?<![a-z'])(?:salaire|ma paie|la paie|treizieme mois|(?:m|me|nous) (?:a |ont |avait |avaient |est |doit |ai )?(?:fait )?(?:deja )?(?:paye|payee|payes|donne|donnent|rembourse|remboursee|remboursent|rendu|rend|rendent|verse|versent|vire|envoye|envoie|transfere|prete|offert|refile|file|glisse|avance_v|devait|doit|rapporte|depose|remis|e_transfere)(?! (?:un |une )?(?:reduction|remise|rabais))|(?:m|nous) (?:a |ont )?(?:fait|envoye) (?:un )?(?:virement|paypal|lydia|wero|twint)|(?:remboursement|remboursements|cashback|avoir de)|rembourse(?:e|es|s)? (?:par|de)|(?:j ai |on a |nous avons )?(?:vendu|vendue|vendus|vendues|revendu|touche|encaisse|gagne|recu|recupere \\$?\\d+)|vente (?:de|du|des|d)|vente (?=[a-z])|(?:je )?(?:vends|recois|touche|gagne)|rentree d?argent|gain|gains|heritage|herite|bourse|chomage|allocations?|allocs|apl|paye (?=\\$?\\d+ (?:$|%|par |ce |cette |du ))|dividendes?|(?:un |le )?virement (?:interac )?(?:recu|de(?= (?!\\$?\\d|loyers?|charges|salaires? a|la |mon |ma )))|entree argent|rentree argent|revenus?|trouve \\$?\\d+|(?:mutuelle|secu|securite sociale|caisse maladie|assurance|caf|inami) (?:(?:m|me|nous) )?(?:a |va )?(?:rembourse|rembourser|verse|rend|rendu)|(?:j ai |on a )?(?:rendu|retourne|ramene|renvoye) (?:un|une|le|la|les|des|mon|ma|mes)(?= [a-z]))(?![a-z])",!0,!1,!1))
w($,"ffZ","e3d",()=>B.c("(?<![a-z'])(?:lui|leur) (?:ai |a |avons |dois |doit )?(?:deja )?(?:donne|rendu|rembourse|paye|prete|laisse|envoye|vire|fait|offert|devais|dois|verse|avance|refile|file)|(?!.* (?:m|nous) (?:a|ont) (?:ete )?(?:rembourse|rendu|donne))(?:j ai|on a|nous avons|je|j avais) (?:deja )?(?:donne|rendu(?! (?:un|une|le|la|les|des|mon|ma|mes) [a-z])|rembourse|prete|envoye|offert|vire|verse|avance|rends|prends)(?! par)|(?:m|nous) (?:a |ont )?(?:coute|coutent|pris|preleve|facture|debite|demande)|depense|dit que",!0,!1,!1))})()};
(a=>{a["dq95s2I7iryKXzb6ovtITxtsTCc="]=a.current})($__dart_deferred_initializers__);