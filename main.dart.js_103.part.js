((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,E,K,A={
My(d){var w
switch(d){case"premier":w=1
break
case"dernier jour":w=31
break
default:w=B.b2(B.E(d,"_",""),null)
break}return w!=null&&w>=1&&w<=31?w:null},
pZ(d,e,f){var w=B.a9(B.ak(d,e+1,0,0,0,0,0))
return B.ak(d,e,f>w?w:f,0,0,0,0)},
dn1(d,e){var w=A.pZ(B.C(d),B.H(d),e)
return w.dA(d)?A.pZ(B.C(d),B.H(d)+1,e):w},
doE(d,e){var w,v,u,t=B.c("(?<![^ ])(?:"+(y.d+$.d0G()+"(?: (?:de )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).p(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ak(B.ar(w,null),12,31,0,0,0,0)}v=C.kR.h(0,w[1])
v.toString
w=w[2]
u=B.b2(w==null?"":w,null)
if(u==null)u=v<B.H(e)?B.C(e)+1:B.C(e)
return B.ak(u,v+1,0,0,0,0,0)},
eqC(d,e){var w,v,u,t,s=B.ak(B.C(e),B.H(e),B.a9(e),0,0,0,0)
A.emO(d,s)
w=new A.cJZ(s)
v=new A.cKm()
u=new A.cKl(d)
u.$2("a (?:demain|plus tard|bientot|tout a heure)",new A.cK_())
u.$2("(?:de |depuis )?avant_hier(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cK0(v))
u.$2("(?:de |depuis )?hier(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?|la veille",new A.cK1(v))
u.$2("(?:pour )?apres_demain(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cKc(v))
u.$2("(?:de |des |depuis )?aujourd_hui(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?|(?:de )?(?:ce (?:matin|midi|soir|jour)|cet apres_midi|cette (?:nuit|apres_midi))|tout de suite|a instant|(?:il y a |ya )(?:peu|un (?:instant|moment))|autre jour|(?:il y a |ya )quelques jours|ce week end|ce week-end|ce weekend",new A.cKe(v))
u.$2("(?:le|au|en|dans la|a) (?:matin|soir|soiree|matinee|apres_midi|midi|journee)(?! (?:au|a))",new A.cKf())
u.$2("(?:pour )?demain(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cKg(v))
u.$2("(?:il y a |ya |y a |ca fait )(?:environ |bien |deja )?(un|une|\\d{1,3}) (jours?|semaines?|mois)",new A.cKh(v,w,s))
u.$2("(?:le |du )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) de la semaine (?:dernier|derniere|passe|passe_v|passee)|(?:la |de la )?semaine (?:dernier|derniere|passe|passe_v|passee) ,? ?(?:le )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)",new A.cKi(v,s))
u.$2("(?:de )?la semaine (?:dernier|derniere|passe|passe_v|passee)",new A.cKj(v))
u.$2("(?:le |du |ce )?(?:week-end|week end|weekend|wk) (?:dernier|derniere|passe|passe_v|passee)",new A.cKk(v,s))
u.$2("(?:le |pour )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) (?:prochain|qui vient|de la semaine prochaine)",new A.cK2(s,v))
u.$2("(?:pour )?la semaine prochaine",new A.cK3(v))
u.$2("(?:pour )?le mois prochain|ce mois(?: ci)?",new A.cK4(v))
t=$.d0G()
u.$2("(?:le |du |de |au )?(?:(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) )?(?:le )?(\\d{1,2}_?|premier|dernier jour) "+t+"(?: (20\\d\\d))?",new A.cK5(s,v,w))
u.$2(y.d+t+" )?20\\d\\d",new A.cK6())
if(!E.a.u(d.a,new A.cK7())){u.$2("(?:du |le )?mois (?:dernier|derniere|passe|passe_v|passee)",new A.cK8(v,w,s))
u.$2("(?<!depuis |jusqu |jusqu en )(?:(?:au |a la |en )?(debut|mi|milieu|fin)(?: du mois)? (?:de )?|en |au mois de |de |du mois de )"+t,new A.cK9(s,v,w))}u.$2("(?:dans|d ici|ici) (un|une|\\d{1,2}) (jours?|semaines?)",new A.cKa(v))
u.$2("(?:(?:le|de|du|ce|depuis) )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)(?: (?:dernier|derniere|passe|passe_v|passee))?(?: (?:matin|midi|soir|apres_midi|a midi|au soir|en fin de journee|dans la (?:matinee|soiree|journee|nuit)|en (?:soiree|matinee|journee)))?",new A.cKb(s,v))
u.$2("(?:le|du) (\\d{1,2}_?|premier(?= (?:du mois|$)))(?: du mois)?(?! (?:percent|c|est|etait|etaient|sont|pas|plus|moins|x|mois|ans)(?= |$))",new A.cKd(d,s,v,w))},
emO(d,e){var w,v,u=new A.cBT(e),t=new A.cBO(d),s=new A.cBK(u,e)
t.$2("(?:(?:c est |c etait |est |n est |ce n est )?pas (?:un |une |en )?(?:(?:depense |paiement |operation )?(?:recurrente?|fixe|mensuel(?:le)?|abonnement|regulier)|tous les mois|chaque mois))|(?:c est |c etait )?(?:juste|seulement|que|uniquement) (?:pour )?(?:une (?:seule )?fois|cette fois(?: ci)?|ce mois(?: ci)?)(?! par)|une seule fois|(?:c est |c etait )?(?:une depense |un paiement |un achat )?(?:ponctuel(?:le)?|unique|exceptionnel(?:le)?)",new A.cAF())
w=$.d0G()
t.$2("(?:(?:une fois )?(?:chaque mois|tous les mois|par mois|au mois)|mensuel(?:le|lement|s|les)?|mensualite)(?: ,)?(?: (?:toujours|a partir|des))? (?:le |du |au )(\\d{1,2}_?|premier|dernier jour)(?! (?:euros|"+w+"))",new A.cAG(s))
t.$2("(?:preleve(?:e|s)? |paye |toujours )?(?:(?:tous |toutes )?(?:le |les |au )(\\d{1,2}_?|premier|dernier jour) (?:de chaque mois|du mois(?! (?:dernier|derniere|passe|passe_v|passee))|de mois|tous les mois|chaque mois|mensuellement|par mois)|chaque (\\d{1,2}_?|premier|dernier jour) du mois)",new A.cAH(s))
t.$2("(?:a la |en |a |chaque |tous les |toutes les )(?:fins?) (?:de |du |de chaque )mois|(?:en )?fin de chaque mois",new A.cAI(s))
t.$2("(?:au |en |chaque |tous les )(?:debuts?) (?:de |du |de chaque )mois",new A.cAJ(s))
t.$2("tous les (\\d{1,2}) mois (?:le )(\\d{1,2}_?|premier|dernier jour)",new A.cAK(s))
s=new A.cC8(e,u)
t.$2("(?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)(?: ,)? (?:le |en |au )?(?:(\\d{1,2}_?|premier|dernier jour) )?"+w,new A.cAM(s))
t.$2("(?:le |en )?(?:(\\d{1,2}_?|premier|dernier jour) )?"+w+"(?: ,)? (?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)",new A.cAN(s))
t.$2("(?:chaque|tous les) (\\d{1,2}_?|premier|dernier jour) "+w,new A.cAO(s))
s=new A.cC2(e)
t.$2("(?:toutes les (\\d{1,2}) semaines ,? ?(?:le )|(?:chaque|toutes les) semaines? ,? ?(?:le )|par semaine ,? ?(?:le )|hebdomadaire(?:ment)? (?:le )|tous les |les |chaque )(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)s?",new A.cAP(u,s))
t.$2("un (lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) sur (2|deux)",new A.cAQ(u,s))
t.$2("(?:tous|toutes) les (\\d{1,2}) (jours|semaines|mois|ans)",new A.cAR(u))
C.dOw.aQ(0,new A.cAS(t,u))
t.$2("% (?:, )?(?:(?:toujours|a partir|des|preleve) )*(?:le |du |au )(\\d{1,2}_?|premier|dernier jour)(?! (?:"+w+"|percent))",new A.cAT(u,e))
t.$2("%(?: (?:, |et |c |est )*%)+",new A.cAU())
v="((?:a partir|des|a compter|en commencant|ca commence|commence)(?: (?:du|de|d|en|le|au))?(?: mois)?(?: (?:de|d))? (?:(demain)|(?:(?:debut )?|(\\d{1,2}_?|premier|dernier jour) )"+w+"(?: (20\\d\\d))?|(?:mois prochain|prochain mois)))"
u=new A.cBX(e,u)
s=new A.cC5()
t.$2("%(?: (?!jusqu)[^ %]+){0,4}? "+v,new A.cAV(u,s))
t.$2(v+"(?: [^ %]+){0,4}? %",new A.cAX(s,u))
u=new A.cBF()
t.$2("% (?:, )?(?:jusqu(?:e|en|a| (?:a|en|au))?|se termine en|finit en|s arrete en|fin en)(?: (?:a|au|en))?(?: la)?(?: fin(?: du mois)?)?(?: de)? (?:"+E.c.F(w,"(","(?:")+"(?: (?:de )?20\\d\\d)?|20\\d\\d)",new A.cAY(u,e))
t.$2("% (?:, )?(?:pendant|pour|sur) (\\d{1,2}) (mois|ans|semaines)",new A.cAZ(e,u))},
cJZ:function cJZ(d){this.a=d},
cKm:function cKm(){},
cKl:function cKl(d){this.a=d},
cK_:function cK_(){},
cK0:function cK0(d){this.a=d},
cK1:function cK1(d){this.a=d},
cKc:function cKc(d){this.a=d},
cKe:function cKe(d){this.a=d},
cKf:function cKf(){},
cKg:function cKg(d){this.a=d},
cKh:function cKh(d,e,f){this.a=d
this.b=e
this.c=f},
cKi:function cKi(d,e){this.a=d
this.b=e},
cKj:function cKj(d){this.a=d},
cKk:function cKk(d,e){this.a=d
this.b=e},
cK2:function cK2(d,e){this.a=d
this.b=e},
cK3:function cK3(d){this.a=d},
cK4:function cK4(d){this.a=d},
cK5:function cK5(d,e,f){this.a=d
this.b=e
this.c=f},
cK6:function cK6(){},
cK7:function cK7(){},
cK8:function cK8(d,e,f){this.a=d
this.b=e
this.c=f},
cK9:function cK9(d,e,f){this.a=d
this.b=e
this.c=f},
cKa:function cKa(d){this.a=d},
cKb:function cKb(d,e){this.a=d
this.b=e},
cKd:function cKd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cBT:function cBT(d){this.a=d},
cBO:function cBO(d){this.a=d},
cBK:function cBK(d,e){this.a=d
this.b=e},
cAF:function cAF(){},
cAG:function cAG(d){this.a=d},
cAH:function cAH(d){this.a=d},
cAI:function cAI(d){this.a=d},
cAJ:function cAJ(d){this.a=d},
cAK:function cAK(d){this.a=d},
cC8:function cC8(d,e){this.a=d
this.b=e},
cAM:function cAM(d){this.a=d},
cAN:function cAN(d){this.a=d},
cAO:function cAO(d){this.a=d},
cC2:function cC2(d){this.a=d},
cAP:function cAP(d,e){this.a=d
this.b=e},
cAQ:function cAQ(d,e){this.a=d
this.b=e},
cAR:function cAR(d){this.a=d},
cAS:function cAS(d,e){this.a=d
this.b=e},
cA9:function cA9(d,e){this.a=d
this.b=e},
cAT:function cAT(d,e){this.a=d
this.b=e},
cAU:function cAU(){},
cA7:function cA7(){},
cA8:function cA8(){},
cBX:function cBX(d,e){this.a=d
this.b=e},
cC5:function cC5(){},
cAV:function cAV(d,e){this.a=d
this.b=e},
cAX:function cAX(d,e){this.a=d
this.b=e},
cBF:function cBF(){},
cAY:function cAY(d,e){this.a=d
this.b=e},
cAZ:function cAZ(d,e){this.a=d
this.b=e},
eo(d){return B.c(B.aq(d,B.c("\\[(?:\\\\.|[^\\]])*\\]|'",!0,!1,!1),new A.czQ(),null),!1,!1,!1)},
e8Q(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=F.dK("et puis ensuite apres aussi mais"),c3=F.dK("en de du des pour avec a au aux depuis sans chez dans sur"),c4=F.dK("pour a etait etaient est sont fait faisait coute coutait coutaient valait vaut depense paye total environ presque juste seulement ca eu regle_v laisse_v claque"),c5=F.dK("le la les un une des mon ma mes l"),c6=F.dK("j je on nous ensuite puis autre"),c7=B.c("(?:jusqu|jusque|se termine|finit|s arrete)(?: .*)?$",!0,!1,!1),c8=$.e4j(),c9=B.y($.e4h(),x.a)
E.a.A(c9,$.e4o())
c9.push(new B.b(A.eo("(?<=^|\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:pardon|d\xe9sol\xe9e?|plut\xf4t|en\\s+fait|finalement)\\W*$"),new A.aN3()))
c9.push(new B.b(A.eo("(?:(?<![a-z\xe0-\xff\u0153'\u2019])(?:et\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)?(?<![a-z\xe0-\xff\u0153'\u2019])(?:me|m'|nous)\\s*(?:rend|rembourse|doit|paie|paye|donne|a\\s+(?:rendu|rembours\xe9|pay\xe9|donn\xe9))\\s+(?:la\\s+)?moiti\xe9(?![a-z\xe0-\xff\u0153])(?!.*\\d)"),new A.aN4()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:change|remplace|remplacer|changer|corrige)\\s+(?:le\\s+|la\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:en|par|pour)\\s+(?:le\\s+|la\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\W*$"),new A.aN5()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])ma\\s+part[\\s,:]+(?=\\d)"),new A.aNg()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:sur|dans)\\s+(?:ces|les)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?=\\d)"),new A.aNr()))
c9.push(new B.b(A.eo("^(?:non\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)[\\s,]+non[\\s,]+(?:\xe7a\\s+)?(?:c'est|c'\xe9tait)\\s+(?!moi)[^\\d]+\\s+qui\\s+(?:a|l'a|avait)\\s+(?:pay\xe9|r\xe9gl\xe9)\\W*$"),new A.aNs()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+\xe9tait|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+|\\d+)[\\s,]+(?:et\\s+|donc\\s+)*(?:on\\s+(?:a\\s+)?|nous\\s+(?:avons\\s+)?)(?:tout\\s+)?(?:partag\xe9e?|partage|divis\xe9|divise|partageons|split\\w*)(?![a-z\xe0-\xff\u0153])"),new A.aNt()))
c9.push(new B.b(A.eo("(?<=[a-z\xe0-\xff\u0153]\\s)(?:deux|trois|quatre|cinq|six|[2-9])\\s+(?=(?:billets|places|entr\xe9es|tickets)\\s+(?:pour\\s+)?\\d)"),new A.aNu()))
c9.push(new B.b(A.eo("[\\s,]*(?<![a-z\xe0-\xff\u0153'\u2019])(?:que\\s+)?je\\s+(?:regarde|v\xe9rifie|cherche|relis)(?:\\s+(?:le|la|sur\\s+le|sur\\s+la|mon|ma)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+)?(?=[\\s,]+(?:c'est|c'\xe9tait|\xe7a\\s+fait)?\\s*\\d)"),new A.aNv()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:un|une|deux|trois|quatre|\\d)\\s+(?:paires?|paquets?|bo\xeetes?|pi\xe8ces?|bouteilles?)[\\s,]+(?:donc|alors|soit)\\s+(?=\\d)"),new A.aNw()))
c9.push(new B.b(A.eo("(?<=(?:c'\xe9tait|c'est|\xe9tait|co\xfbt\xe9|fait)\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:et\\s+)?pas\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aNx()))
c9.push(new B.b(A.eo("[\\s,]+(?:mais|puis|et|sauf\\s+que)\\s+(?:apr\xe8s\\s+|finalement\\s+)?je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|retourn\xe9e?s?|ramen\xe9e?s?|renvoy\xe9e?s?)\\W*$"),new A.aN6()))
c9.push(new B.b(A.eo("^\\W*(?:(?:en\\s+fait|finalement|mais|non)\\W+)*je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|retourn\xe9e?s?|ramen\xe9e?s?|renvoy\xe9e?s?)\\W*$"),new A.aN7()))
c9.push(new B.b(A.eo("(?<=(?:^|\\s)(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)c'\xe9tait\\s+(?=([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$)"),new A.aN8()))
c9.push(new B.b(A.eo("(?<=^(?:non\\W+)?(?:en fait\\W+)?(?!(?:non|en|fait|et|mais|\xe7a|ca|euh|bon|oui|ah|puis|donc|hier|l\xe0)\\s)[a-z\xe0-\xff\u0153&'\u2019-]+\\s+)c'\xe9tait\\s+(?=([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$)"),new A.aN9()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])dont\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:de|en)\\s+cadeaux?(?![a-z\xe0-\xff\u0153])"),new A.aNa()))
c9.push(new B.b(A.eo("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:\xe0\\s+l'|l')?aller[\\s,]+(?:et\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:au\\s+|le\\s+)?retour(?![a-z\xe0-\xff\u0153])"),new A.aNb()))
c9.push(new B.b(A.eo("(?:^\\W*|(?<![a-z\xe0-\xff\u0153'\u2019]))(?:et\\s+)(?:encore\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:pour\\s+(?:rentrer|revenir|le\\s+retour)|au\\s+retour)\\W*$"),new A.aNc()))
c9.push(new B.b(A.eo("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:par\\s+(?:personne|t\xeate)|chacune?)[\\s,]+(?:et\\s+)?(?:on\\s+(?:\xe9tait|est|\xe9taient)|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?(deux|trois|quatre|cinq|six|\\d)(?![a-z\xe0-\xff\u0153])"),new A.aNd()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+\xe9tait|nous\\s+\xe9tions)\\s+[a-z\\d]+[\\s,]+(?:donc|alors|du\\s+coup)\\s+(?=\\d)"),new A.aNe()))
c9.push(new B.b(A.eo("^\\W*(?:non[\\s,]+)?(?:\xe7a\\s+|mets-le\\s+)?(?:pas\\s+)?(?:dans|en)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+(?:non[\\s,]+)?(?:mais\\s+|plut\xf4t\\s+)?(?=(?:dans|en)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+\\W*$)"),new A.aNf()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:non[\\s,]+)?(?:efface|supprime|enl\xe8ve|annule|oublie)\\s+(?:tout\\s+)?\xe7a[\\s,.]+(?:et\\s+)?(?:(?:mets|note|ajoute)\\s+)?(?:plut\xf4t\\s+)?(?=(?!(?:et|de|du|des|en|\xe0|au|pour|avec|plus|moins|c'\xe9tait)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153][a-z\xe0-\xff\u0153'-]*(?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,3}\\s+\\d|c'\xe9tait\\s+\\d)"),new A.aNh()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:efface|supprime|enl\xe8ve|retire)\\s+(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&-]+(?=\\s+(?!(?:et|de|du|des|en|\xe0|au|pour|qui|avec|a|plus|moins|\xe9tait|\xe9tait|chez|par|c)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153-]{3,}(?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,2}\\s+\\d)"),new A.aNi()))
c9.push(new B.b(A.eo("[\\s,]*(?:et\\s+)?(?<![a-z\xe0-\xff\u0153'\u2019])(?:mets|note)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:pour|\xe0)\\s+(?:le\\s+|la\\s+|l')?([a-z\xe0-\xff\u0153&-]+)\\W*$"),new A.aNj()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:mets|note|ajoute|compte)(?:[- ](?:le|la|\xe7a))?\\s+(?:2|deux)\\s+fois(?![a-z\xe0-\xff\u0153])"),new A.aNk()))
c9.push(new B.b(A.eo("[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:me|m'a)\\s*(?:doit|rend|rendu|rembourse|rembours\xe9|donne|donn\xe9)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+(?:l\xe0[- ]dessus|dessus|sur\\s+\xe7a|de\\s+\xe7a)(?![a-z\xe0-\xff\u0153])"),new A.aNl()))
c9.push(new B.b(A.eo("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+ou\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:mets|disons|plut\xf4t|on\\s+va\\s+dire|allez)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aNm()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])entre\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+et\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:mets|disons|on\\s+va\\s+dire)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aNn()))
c9.push(new B.b(A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:avant|(?:qui\\s+)?(?:co\xfbtaient|co\xfbtait|valait|valaient)|(?:qui\\s+)?(?:\xe9tait|\xe9taient)\\s+\xe0|sold\xe9e?s?\\s+de)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:et\\s+)?(?:maintenant|\xe0|pour|je\\s+l['ea]s?\\s*(?:ai\\s+)?(?:eue?s?|pay\xe9e?s?|prise?s?)(?:\\s+(?:\xe0|pour))?|pay\xe9e?s?|finalement)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?"),new A.aNo()))
c9.push(new B.b(A.eo("^(.*[a-z\xe0-\xff]{3,}.*\\s)([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+au\\s+lieu\\s+de\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aNp()))
c9.push(new B.b(A.eo("^((?:.*?\\s)?(?:chez|\xe0)\\s+|\\W*)([a-z\xe0-\xff&]+)\\s+et\\s+(?:chez\\s+)?(?:le\\s+|la\\s+)?([a-z\xe0-\xff&]+)[\\s,]+(?:pour\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+et\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$"),new A.aNq()))
w=A.eo("[\\s,.]*(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et\\s+)?(?:avec|ajoute|mets|rajoute|\xe9cris)\\s+(?:une\\s+|la\\s+|en\\s+|comme\\s+)?)?(?:note|commentaire|remarque)(?:\\s*:|\\s+(?:qui\\s+dit|disant))?\\s+(?!(?:le|la|\xe7a|moi|que|pas|\\d)(?![a-z\xe0-\xff\u0153]))(.+)$")
v=A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:une\\s+|la\\s+|en\\s+)notes?(?![a-z\xe0-\xff\u0153])")
u=A.eo("(?<=\\d(?:\\s*\u20ac|\\s+euros?)?)[\\s,.]+(?:(?:et|mais|ah|oh|zut|oups)\\s+)*(?=(?:je\\s+me\\s+suis\\s+tromp\xe9e?|je\\s+corrige|correction)[\\s,]+(?:c'\xe9tait|c'est|\xe7a\\s+fait)?\\s*\\d)")
t=A.eo("(?:^|[\\s,.]+)(?:et\\s+|donc\\s+|soit\\s+)?(?:(?:au\\s+|en\\s+)?total|en\\s+tout|(?:\xe7a|ce\\s+qui)\\s+(?:fait|faisait)|soit)(?:\\s+(?:au\\s+total|en\\s+tout|fait|c'est|de|un\\s+total\\s+de))*[\\s,:]+([\u20ac$]?\\d[\\d.,]*)(?:\\s*\u20ac|\\s+euros?)?(?:\\s+(?:au\\s+total|en\\s+tout|le\\s+tout))?\\W*$")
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
h=B.aM(["especes","liquide","cash","paypal","pay pal","compte courant","compte epargne","livret a","carte de credit","argent liquide"],x.N)
g=A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:de|du|depuis|avec|par|via|sur|en)\\s+(?:le\\s+|la\\s+|mon\\s+|ma\\s+)?(paypal|revolut|lydia|sumeria|n26|bnp(?:\\s+paribas)?|soci\xe9t\xe9 g\xe9n\xe9rale|cr\xe9dit agricole|cr\xe9dit mutuel|lcl|banque postale|boursorama|boursobank|fortuneo|hello bank|monabanq|nickel|wise|vivid|bunq|klarna|apple pay|google pay|twint|payconiq|wero|paylib|tirelire|portefeuille|livret(?:\\s+[a-z](?![a-z\xe0-\xff\u0153]))?|(?:compte|carte)\\s+(?!de|du|et|\xe0|en|avec|par|pour|courant|bancaire|bleue|chez)[a-z\xe0-\xff]{3,})(?![a-z\xe0-\xff\u0153])")
f=$.e4i()
e=$.e4n()
d=B.c("(?<![a-z])(?:\\$?\\d+ (?:de(?: la part de)? |du |des )(?:mon |ma |mes |le |la |les |un |une )*(?:mere|pere|maman|papa|mamie|papy|papi|mamy|grand mere|grand-mere|grand pere|grand-pere|grands parents|grands-parents|parents|tante|tonton|oncle|soeur|frere|femme|mari|copain|copine|conjoint|conjointe|belle mere|belle-mere|beau pere|beau-pere|fils|fille|cousin|cousine|patron|patronne|chef|cheffe|ami|amie|voisin|voisine|collegue|client|cliente|locataire|impots|employeur|boite|caf|secu|securite sociale|mutuelle)|(?:de(?: la part de)? |du |des )(?:mon |ma |mes |le |la |les )*(?:mere|pere|maman|papa|mamie|papy|papi|mamy|grand mere|grand-mere|grand pere|grand-pere|grands parents|grands-parents|parents|tante|tonton|oncle|soeur|frere|femme|mari|copain|copine|conjoint|conjointe|belle mere|belle-mere|beau pere|beau-pere|fils|fille|cousin|cousine|patron|patronne|chef|cheffe|ami|amie|voisin|voisine|collegue|client|cliente|locataire|impots|employeur|boite|caf|secu|securite sociale|mutuelle) \\$?\\d+)(?![a-z])",!0,!1,!1)
a0=B.c("(?<![a-z])(?:(?:m|nous) (?:a |ont )(?:paye|payee|payes|vire|verse)|(?:suis|ai) (?:ete )?payee?|touche (?:ma |mon )?(?:paie|paye|salaire)?|^paye (?=\\$?\\d+ (?:$|%))|encaisse)(?![a-z])",!0,!1,!1)
a1=B.c("(?<![a-z])(?:failli (?:acheter|prendre|payer|depenser)|(?:j |on )?(?:allais|allait) (?:acheter|prendre|payer)|(?:n )?(?:ai|a|avons) (?:rien|pas) (?:achete|depense|paye|pris)|au lieu de payer|(?:avant|normalement|d habitude|habitude) (?:ca )?(?:coutait|coute|c etait)|coutait|coutaient|aurait coute|aurais paye)(?![a-z])",!0,!1,!1)
a2=B.c("(?<![a-z])(?:pourboires?|tip)(?![a-z])",!0,!1,!1)
a3=$.dcD()
a4=B.c("(?<![a-z])(?:retire|retire_v|retirer|retrait|retraits|repris(?= .*@)|distributeur|dab|bancomat|postomat|guichet|tire(?= \\$?\\d)|sorti (?=.*(?:distributeur|dab|especes|liquide|@)))(?![a-z])",!0,!1,!1)
a5=B.c("(?<![a-z])(?:depose|deposee?s?|deposer|depot|remis a la banque)(?![a-z])",!0,!1,!1)
a6=B.c("(?<![a-z])(?:recharge|recharge_v|recharger|rechargement|charge|alimente|alimenter)(?![a-z])",!0,!1,!1)
a7=B.c("(?<![a-z])(?:passe|passe_v|passer|vire|virer|virement|transfere|transferer|transfert|bouge|bouger|deplace|deplacer|bascule|basculer|envoie|envoye|envoyer|mets|mis|mettre|verse|verser|versement|met|change|change_v|garde|garder|economise|economiser|epargne_v|epargner|epargne|place|place_v|placer|investi|investir|ajoute|retire|retire_v|retirer|retrait|sorti|sors|sortir|pris|prends|prendre|remis|remettre|repris|reprends|glisse|transvase|depose)(?![a-z])",!0,!1,!1)
a8=B.c("(?<![a-z])(?:economise|economiser|epargne_v|epargne|epargner|mis de cote|mets de cote|mettre de cote|garde de cote|de cote)(?![a-z])",!0,!1,!1)
a9=B.c("(?:^| )(?:(?:un |une )?autres?(?= \\$?\\d)|encore (?=\\$?\\d)|encore une fois|a nouveau|de nouveau|la meme chose|le meme|la meme|pareil(?: \\^)?|meme chose|rebelote)(?= |$|(?<= ))",!0,!1,!1)
b0=B.c("(?:^| )(?:les deux|tous|toutes|tout|le tout)(?: (?:c|c est|etait|etaient|est|sont|ont ete|paye|payes|payee|payees|regle_v|achete|achetes|en|avec|par|de|du|sur|le|la|mon|ma))* [\\^@%](?= |$)",!0,!1,!1)
b1=B.c("^(?:(?:et|mais|ah|dis|alors|donc|euh|au fait) )*(?:(?:c est|c etait|ca c est|ca c etait|ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_) (?:(?:etait|est|a|fait|faisait|coute) )*(?:\\^|@|%|!|hier|en @|avec @|par @|un cadeau|une depense|un revenu|une rentree|pour|pas|plutot|paye|chez|dans|du|de|des|en|mensuel|exact) ?|(?:c etait|c est|ca fait|ca faisait|ca a coute) \\$?\\d+ (?:$|en fait|pas|et non)|(?:les deux|tous|toutes|tout) (?:\\^|@|c|etait|etaient|est|sont|en|avec|par|de|du|paye|faux|chez|en @|mensuel|ca|sauf)|(?:efface|effacer|supprime|supprimer|enleve|enlever|retire(?! \\$?\\d)|annule|annuler|oublie|laisse tomber|vire(?= (?:le|la|les|ca) )|raye|garde (?:juste|seulement|que|uniquement))(?: (?:le|la|les|ca|moi))? |(?:change|changer|modifie|corrige|mets(?: le| la| les| ca)|range|classe|passe (?:le|la|ca)(?= )|note (?:le|la|ca)|marque (?:le|la|ca))(?: (?:le|la|les|ca|moi))? |(?:paye |on a paye |on l a |on a |a )?(?:partage|partager|divise|diviser|split)(?: |$)|(?:juste |seulement )?(?:la )?moitie |\\$?\\d+ (?:de plus|en plus|de moins|en moins) $|(?:plus|moins) \\$?\\d+ $|(?:rajoute|ajoute|enleve|retire) \\$?\\d+ (?:$|de plus|de moins)|(?:dont|dedans|la_ dedans|la_ dessus|dessus|sur ca|parmi) |\\$?\\d+ (?:dedans|la_ dessus|c etait (?:pour|du|de|des)|etaient (?:pour|du|de|des)|de ca)|(?:le|la|celui|celle|autre) ?(?:premiere?|deuxieme|seconde?|troisieme|derniere?|autre|avant dernier)?(?<=\\S) (?:c(?= )|etait|est|a coute|en|avec|\\^|@))",!0,!1,!1)
b2=F.dK("de du des efface supprime enleve retire annule change corrige modifie mets range en par avec pour garde juste seulement que qu a au le la les ne n pas oublie moins sauf tout tous toutes deux partage divise paye chez c ce qui")
b3=B.c("^(?:(?:et|mais|bon|alors|donc|aussi|euh|ah|ok|oui|s il te plait|stp|tu peux|peux tu|tu pourrais|pardon|au fait|du coup|du_coup|puis) )+(?=.)",!0,!1,!1)
b4=B.c("(?:^| )(?:les deux|tous(?! les)|toutes(?! les)|le tout|tout(?: ca)?(?: les (?:depenses|achats|operations))?|tous les (?:achats|trucs)|toutes les (?:depenses|operations|choses))(?= |$)",!0,!1,!1)
b5=B.c("(?:^| )(?:(?:efface|effacer|supprime|supprimer|enleve|enlever|retire|retirer|annule|annuler|raye|vire|oublie|laisse tomber|jette)(?: (?:le|la|les|ca|moi))?|(?:ne )?(?:le |la |l |les )?(?:note|compte|mets|ajoute|enregistre)(?: (?:le|la|les|ca))? pas|(?:ca )?compte pas|a (?:supprimer|enlever|effacer)|(?:je |j )?(?:l |les )?(?:ai |avais |est |etait )?deja (?:note_?v?|notee?|mise?|enregistree?|comptee?|la_))(?= |$)",!0,!1,!1)
b6=B.c("^(?:non )?(?:annule(?: (?:ca|tout ca|la (?:suppression|modification|derniere (?:action|modification))))?|reviens(?: en arriere)?|retour(?: en arriere)?|remets(?: (?:le|la|les|ca))?(?: comme avant)?|comme (?:c etait )?avant|(?:ne )?(?:le |la |les |l )?(?:efface|supprime|change|enleve)(?: (?:le|la|les|ca))? pas|recupere(?: (?:le|la|les|ca))?)$",!0,!1,!1)
b7=B.c("^(?:on recommence(?: (?:tout|a zero))?|recommence(?:r)?(?: (?:tout|a zero))?|(?:repars|repartir|on repart) (?:de|a) zero|(?:efface|supprime|enleve|annule|oublie|vide)(?: (?:tout|la liste|tout ca))|tout effacer|tout supprimer|efface tout)$",!0,!1,!1)
b8=B.D(x.g,x.i)
for(b9=C.dQN.gds(),b9=b9.ga1(b9);b9.q();){c0=b9.gE()
c1=c0.a
b8.l(0,B.c("(?:^| )(?:"+(c1==="autre"?"":"(?:le|la|du|au|celui|celle|a|de|des)(?: (?:depense|achat|montant|truc|operation))? ")+")"+c1+"(?: (?:depense|achat|montant|truc|operation|entree|chose))?(?= |$)",!0,!1,!1),c0.b)}b8.l(0,B.c("(?:^| )avant ?-?derniere?(?= |$)",!0,!1,!1),D.lr)
b8.l(0,B.c("(?:^| )autre(?= (?:c|etait|est|en|avec|a|\\^|@)(?= |$)|$)",!0,!1,!1),D.lr)
return new A.a9w(new F.HK(c2,c3,c4,c5,c6),c7,c8,c9,w,v,u,t,s,q,p,o,n,r,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,B.c("(?:^| )(?:celui|celle|ceux|celles|achat|depense|truc|les|le|la) (?:de |a |des )(\\$?\\d+)(?= |$)",!0,!1,!1),B.c("(?:^| )ref (?:(?:en fait|en realite|finalement|aussi|juste|le|la|les|l|n|je|j|ca|c|ce|il|elle|on|ai|a|!) )*(?:etait|etaient|est|sont|ete|coute|coutait|fait|faisait|paye|payee|payes|a \\d|a \\$|pour \\d|pas|avec @|en @)(?= |$)|^(?:change|corrige|mets|modifie|passe|range|marque|remplace|rectifie|classe) ",!0,!1,!1),B.c("(?: |^)(?:sauf|a part|excepte|hormis|a exception de|mais pas)(?: (?:le|la|les|celui|celle|du|de|des|chez))* ([a-z].+)$",!0,!1,!1),B.c("^(?:garde|laisse|laisse_v|conserve|ne garde|note)(?: moi)? (?:juste|seulement|que|uniquement)|^(?:juste|seulement|uniquement) (?!la moitie|ma part)",!0,!1,!1),B.c("^(?:et )?(?:pour )?(?:ref ?)+(?:(?:c est|c etait|c|etait|est) )*(?:aussi|pareil|la meme chose|meme chose|egalement|non plus)$|^(?:aussi|pareil|pareil pour|meme chose pour|egalement) (?:ref ?)+$",!0,!1,!1),B.c("^(?:(?:c est|c etait|ca c est|ca c etait|ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_) (?:(?:est|etait|a|fait|faisait|coute|m|en|pas|plutot|aurait du|devrait etre|devait etre|ete|plus exactement|exactement) )*(?=.)|(?:etait|etaient|est|sont)(?= )|(?:mets|change|corrige|modifie|passe|note|marque|range|classe|augmente|baisse|monte|descends|compte)(?: (?:le|la|les|ca|moi))(?= )|(?:change|corrige|modifie|augmente|baisse) |(?:(?:j ai |je )?(?:paye |juste |seulement |que )*ma part|(?:je |j |on )(?:l |les )(?:ai |a )(?:paye|payee|payes|regle_v|achete|achetee|achetes|pris|prise|fait)|(?:paye|payee|payes|regle_v|achete|achetee|reglee)(?= (?:en @|avec|par|@|\\^|chez|sur @)))|(?:paye|j ai paye|on a paye|regle_v|j ai regle_v|j ai) (?:(?:en|avec|par|sur) @|\\^)|(?:en fait|finalement) (?:c|ca))",!0,!1,!1),B.c("(?<![^ ])(?:ca|cela|c|ce|celui ci|celle ci|celui la_|celle la_|(?:mets|change|corrige|modifie|passe|note|marque|range|classe|augmente|baisse|monte|compte)(?: (?:le|la|les|ca|moi))?|je|j|on|l)(?![^ ])",!0,!1,!1),$.e4m(),A.eo("^\\W*(?:et\\s+)?maintenant(?:\\s+(?:c'est|ce\\s+sont|\xe7a\\s+co\xfbte|je\\s+paie))?(?=\\s+\\d)|(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et|mais|selon|d'apr\xe8s|sur|avec|en|regardant|je\\s+regarde|je\\s+vois|j'ai\\s+vu|je\\s+(?:re)?trouve|j'ai\\s+(?:re)?trouv\xe9)\\s+)*(?:la\\s+|le\\s+|l'|mon\\s+|ma\\s+)(?:total\\s+(?:du\\s+|de\\s+la\\s+))?(?:appli|application|app|site|page|compte|relev\xe9|relev\xe9\\s+de\\s+compte|banque|ticket|ticket\\s+de\\s+caisse|re\xe7u|papier|t\xe9l\xe9phone|facture|caissi\xe8re|caissier|serveuse|serveur|vendeuse|vendeur|patronne|caisse|machine|terminal|carte|pompe|compteur|addition|note|\xe9cran)(?!\\s+(?:de|du|d')\\s*[a-z\xe0-\xff])(?:\\s+(?:me\\s+)?(?:dit|disait|affiche|affichait|indique|indiquait|marque|marquait|montre|a\\s+pris|a\\s+d\xe9bit\xe9|a\\s+affich\xe9|a\\s+dit|je\\s+vois|j'ai\\s+vu|il\\s+y\\s+a|il\\s+y\\s+avait|y\\s+a|c'est\\s+marqu\xe9|c'est\\s+\xe9crit|c'est\\s+not\xe9))?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:\xe0\\s+la\\s+caisse\\s+)?(?:(?:ils|elles|il|elle|on)\\s+)(?:(?:m'|me\\s+|l'|en\\s+)?(?:ont|a)\\s+)(?:pris|d\xe9bit\xe9|compt\xe9|factur\xe9|demand\xe9|pr\xe9lev\xe9|fait\\s+payer)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai|on\\s+a)\\s+\xe9t\xe9\\s+(?:d\xe9bit\xe9|factur\xe9|pr\xe9lev\xe9)e?s?(?:\\s+de)?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:je\\s+crois\\s+que\\s+)?j'ai\\s+(?:dit|fait)\\s+une\\s+(?:b\xeatise|erreur|connerie))(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+)?(?:(?:me\\s+suis|m'\xe9tais)\\s+(?:tromp\xe9e?|plant\xe9e?)|me\\s+trompe|(?:j')?ai\\s+confondu)(?:\\s+(?:de|dans|sur)\\s+(?:le\\s+|la\\s+)?(?:montant|prix|chiffre|somme|num\xe9ro))?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai|j'avais)\\s+(?:mal\\s+(?:lu|vu|dit|not\xe9|retenu|entendu|compris|regard\xe9)|dit\\s+n'importe\\s+quoi)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+)?(?:ne\\s+)?(?:me\\s+(?:souvenais|rappelais)\\s+(?:mal|plus|pas\\s+bien)|savais\\s+plus)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+(?:croyais|pensais)\\s+que\\s+(?:c'\xe9tait|\xe7a\\s+faisait)|je\\s+(?:croyais|pensais))(?:\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?)?(?:[\\s,]+mais)?(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:je\\s+viens\\s+de\\s+(?:v\xe9rifier|regarder|voir)|(?:maintenant\\s+)?(?:que\\s+)?je\\s+(?:v\xe9rifie|regarde)|j'ai\\s+(?:v\xe9rifi\xe9|regard\xe9)|apr\xe8s\\s+v\xe9rification)(?![a-z\xe0-\xff\u0153])|(?<![a-z\xe0-\xff\u0153'\u2019])(?:en\\s+r\xe9alit\xe9|en\\s+vrai|au\\s+final|finalement|plus\\s+exactement|exactement|plut\xf4t|presque|oups|zut|mince|mon\\s+erreur|erreur\\s+de\\s+ma\\s+part|au\\s+taux\\s+du\\s+jour|(?:ils\\s+ont|\xe7a\\s+a)\\s+(?:augment\xe9|baiss\xe9)(?:\\s+les\\s+prix)?|(?:le\\s+)?(?:vrai\\s+)?(?:prix|total|montant)(?:\\s+(?:final|exact|r\xe9el))?\\s+(?:\xe9tait|est|c'\xe9tait|c'est|fait|faisait)(?:\\s+de)?|c'est\\s+(?:marqu\xe9|\xe9crit)|(?:l')?\xe9tiquette\\s+(?:dit|disait|indique|affiche)|[a-z\xe0-\xff\u0153&'\u2019-]+\\s+dit\\s+que)(?![a-z\xe0-\xff\u0153])"),A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:pay\xe9\\s+(?:avec|par)|j'ai\\s+donn\xe9|donn\xe9|billet|retir\xe9|retrait|distributeur|bancomat|au\\s+lieu|avant|monnaie|rendu|rends|rembours\xe9e?s?|rembourse|pourboire|moins|plus|de\\s+plus|r\xe9duction|remise|chacune?|chaque|personnes?|minutes?|heures?|vir\xe9|virement|vers\xe9|salaire|paie|pr\xeat\xe9)(?![a-z\xe0-\xff\u0153])|%"),A.eo("^\\W*(?:(?:non|ah|mais|attends|\xe7a|le\\s+pourboire|la\\s+livraison|la\\s+taxe)[\\s,]+)*(?:(?:c'\xe9tait|c'est|\xe9tait|\xe9taient|est|sont)\\s+)?(?:d\xe9j\xe0\\s+)(?:comprise?s?|incluse?s?|dedans|compt\xe9|compt\xe9e)\\W*$"),$.e4l(),$.e4k(),B.c("(?:^| )(?:echange|inverse|intervertis) (?:les (?:2 |deux )?)?(?:montants|prix|sommes)(?= |$)|^(?:(?:c|est|etait|non|,|!+) )*(?:l )?inverse$",!0,!1,!1),B.c("^(?:et )?(?:encore )?(?:un|une|1) (?:autre|deuxieme|second|seconde) (?:a|pour) \\$?\\d+$",!0,!1,!1),B.c("^(?:(?:c.est|c.etait|non|c) )*(?:l.inverse|inverse|le contraire|contraire|dans autre sens|autre sens|a envers)$",!0,!1,!1),B.c("(?:^| )(?:(?:partag\\w*|divis\\w*|split\\w*|repart\\w*|separ\\w*|a partager|a diviser|on (?:etait|est))(?: (?!en @)\\S+){0,3}? (?:entre|en|par|a)(?: les)? (\\d+)|on (?:etait|est) (\\d+)|entre (\\d+)|(?:juste |seulement )?(?:la )?moitie(?: moitie)?|(?:partag\\w*|divis\\w*|split\\w*)(?: (?:avec|en deux)(?: \\S+){0,2})?)(?= |$)",!0,!1,!1),B.c("^(?:(?:et|le|la|mets|note|ajoute|rajoute|ca) )*(?:encore une fois|(?:encore )?la meme chose|a nouveau|de nouveau|(?:2|deux) fois|encore un|encore une|encore un autre|un autre|une autre|autre|pareil|le meme|la meme|repete(?: ca)?|double(?: le| la| ca)?|refais(?: la meme)?|rebelote)(?: \\^)?$",!0,!1,!1),B.c("\\d (?:de plus|en plus|de pourboire|supplementaires?|de rab)(?= |$)|(?:^| )(?:plus|ajoute|rajoute|ajoutes|avec) (?:encore |les |ca )?\\$?\\d+|pourboire (?:de )?\\$?\\d+|(?:augmente|monte)(?: (?:le|la|ca))? de \\$?\\d+",!0,!1,!1),B.c("\\d (?:de moins|en moins|de reduction|de remise|de rabais)(?= |$)|(?:^| )(?:moins|enleve|retire|deduis|soustrais|retranche)(?: (?:lui|y|en))? (?:encore |les )?\\$?\\d+|(?:reduction|bon|coupon|remise|rabais|avoir) (?:de )?\\$?\\d+|(?:baisse|diminue|reduis|descends)(?: (?:le|la|ca))? de \\$?\\d+",!0,!1,!1),B.c("^[^\\d$]*\\$?\\d+ (?:et |, )?(?:pas|au lieu de|et non|et pas) ",!0,!1,!1),B.c("(?:^| )(?:pas|au lieu de|de|etait|non) (?:de |a )?\\$?\\d+(?: mais)?|\\d (?:a|mais|en|par|plutot) (?:c est |c etait |a )?\\$?\\d+",!0,!1,!1),B.c("(?:^| )(?:exactement|pile|tout rond|plutot|en tout|precisement|au total|en fait|finalement|mets|mettre|disons|devrait etre|aurait du etre)(?= |$)",!0,!1,!1),B.c("^(?:dont|dedans|la_ dedans|la_ dessus|dessus|sur ca|parmi (?:ca|eux)|y compris|inclus|(?:il )?y a(?:vait)?) (?=.*\\d)|^\\$?\\d+ (?:(?:la_ )?dedans|(?:la_ )?dessus|de ca|c etait (?:pour|du|de|des)|(?:etaient|etait|sont) (?:pour|du|de|des))(?= )",!0,!1,!1),B.c("(?:^| )(?:un revenu|revenu|une rentree|rentree|un remboursement|un gain|(?:on |ils )?me (?:l |les )?(?:a|ont) (?:donne|paye|rendu|rembourse)s?|une entree d argent)(?= |$)",!0,!1,!1),B.c("(?:^| )(?:une depense|depense)(?= |$)",!0,!1,!1),B.c("(?:^| )(?:arrondis?(?: (?:le|la|ca))?|arrondi)(?= |$)",!0,!1,!1),B.c("^(?:(?:mets|change|passe|range|classe|note|le|la|les|l|ca|c|est|etait|sont|va|vont|devrait|aller|etre|compte|plutot|ce|moi) )*(?:en|dans|a|au|comme|sous|pour|vers)(?= )",!0,!1,!1),B.c("^(?:(?:appelle|la|le|nomme|elle s|s|appelle|qui|appelee|nommee|ce serait|c|est|plutot|du nom de|pour|mets|avec|nom) )*((?:[a-z][^ ]+)(?: (?:et |de |du )?[a-z][^ ]+)?)$",!0,!1,!1),F.dK("faux fausse mauvais mauvaise trompe trompee erreur correct correcte change modifie corrige range classe rectifie remplace marque passe mets categorie depense achat operation entree entree_ liste devrait devait aurait moitie partage partagee divise divisee split avec reduction rabais remise bon coupon avoir pourboire compris inclus incluse tva exactement precisement pile arrondi arrondis revenu ajoute rajoute augmente baisse monte descends plus moins enleve retire parfait genial super top nickel chouette cool drole faim soif chaud froid pluie attention probleme moment sur doute faute blague vrai verite marrant fatigue important confondu confondue reflechir voir tete nom appelle nomme\naccord souviens rappelle savais semble recu_ montant mieux encore repete double refais dedans dessus dont date restaurant_ laisse tomber oublie zero truc trucs chose choses fini fin suite tranquille belle heure\n"),A.eo("(?<![a-z\xe0-\xff\u0153'])(?:et|ou|de|du|des|en|le|la|les|l'|d'|un|une|mon|ma|mes|avec|par|pour|\xe0|au|aux|depuis|jusqu'\xe0|jusqu'en|sur|sous|entre|chez|dans|que|qui|chaque|tous|toutes|tous les|toutes les|plus|moins|euh|heu|hum|non|pardon|attends|mais|puis|ensuite|apr\xe8s|aussi|j'ai|ai|(?<!livret\\s)a|on|je|nous|me|m'a|c'\xe9tait|c'est|\xe9tait|\xe9taient|est|sont|\xe7a fait|pay\xe9|achet\xe9|d\xe9pens\xe9|pris|efface|supprime|enl\xe8ve|retire|change|corrige|mets|mets-le|mets-la|cr\xe9e|cr\xe9er|ajoute|nouvelle|nouveau|cat\xe9gorie|appel\xe9e|presque|environ|rendu|rembours\xe9|note|ce|cette|ont|lui|leur|dont|pas|en fait|finalement|donn\xe9|re\xe7u|co\xfbt\xe9|m'ont)[\\s.,!?\u2026]*$"),B.c("(?:^| )(?:regroupe(?:r)?|fusionne(?:r)?|rassemble|reunis|en une seule|ensemble en une|mets (?:tout |ca |les )*ensemble|tout ensemble|en un seul)(?= |$)",!0,!1,!1),B.c("^(?:non )?(?:laisse(?: (?:le|la|les|ca|tomber))?|laisse comme ca|garde (?:le|la|les|ca)|plutot pas|finalement non|(?:ne )?(?:le |la |l |les )?(?:efface|supprime|enleve|retire)(?: (?:le|la|les|ca))? pas|remets (?:le|la|les|ca))$",!0,!1,!1),A.eo("^\\W*(?:(?:d\xe8s|et|de|du|des|\xe0|au|en|avec|par|pour|chez|dans|sur|dernier|derni\xe8re|pass\xe9|pass\xe9e|depuis|jusqu'\xe0|jusqu'en|qui)(?:\\s|$)|d'|l'|moins\\s+\\d+\\s*(?:%|pour\\s*cent))"),A.eo("^\\W*(?:(?:euh|heu|ben|bah|et|\xe7a|c'\xe9tait|c'est|fait|faisait|pour|\xe0|a|environ|je|crois|pense|co\xfbt\xe9|genre|disons|moins|que|en|tout|pile|j'ai|pay\xe9|donc|oui|voil\xe0)\\W+)*(?:\u20ac\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euros?|balles)?(?:\\s*(?:et\\s+)?\\d{1,2}(?:\\s*centimes)?)?(?:\\W+(?:je|crois|pense|environ|s'il|te|pla\xeet|\xe0|peu|pr\xe8s|en|tout|pile))*\\W*$"),A.eo("^\\W*(?:(?:\xe0|vers|jusqu'\xe0|d\xe8s|avant|apr\xe8s|il est|pour)\\s+)?(?:\\d{1,2}\\s?h(?:\\s?\\d\\d)?|\\d{1,2}\\s+heures?(?:\\s+\\d\\d)?|(?:une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze)\\s+heures?|(?<=\\s)\\d{1,2}:\\d\\d|midi|minuit)(?:\\s+(?:et|moins)\\s+(?:demie?|quart|le quart|dix|cinq|vingt))?(?:\\s+(?:du matin|du soir|de l'apr\xe8s-midi|avec\\s+\\S+|chez\\s+\\S+|au\\s+\\S+))?\\W*$"),A.eo("^\\W*(?:(?:attends?|une?|minute|seconde|moment|instant|voyons|voir|euh+|heu+|hum+|mm+|hm+|ah|ben|bah|bon|laisse-moi|laisse|moi|r\xe9fl\xe9chir|regarder|je regarde|c'\xe9tait (?:combien|quoi)|quoi d'autre|comment d\xe9j\xe0|ok|d'accord|merci|voil\xe0|c'est tout|c'est bon|rien d'autre|alors)(?![a-z\xe0-\xff'])\\W*)+$|^\\W*(?:(?:oui|non|ch\xe9ri|ch\xe9rie|maman|papa)\\W+)*(?:j'arrive|je te rappelle(?: (?:plus tard|apr\xe8s))?|tu m'entends|qu'est-ce que tu dis)\\W*$|^\\W*(?:(?:au|\xe0|en|sur)\\s+)?(?:le\\s+|la\\s+|l')?(?:quai|pompe|porte|voie|rang|rang\xe9e|si\xe8ge|chambre|\xe9tage|all\xe9e|caisse|sortie|salle|gate|ligne)\\s+(?:num\xe9ro\\s+)?\\d{1,3}(?:\\W+s'il (?:vous|te) pla\xeet)?\\W*$|^\\W*(?:(?:\xe0|pour)\\s+)?(?:la\\s+table\\s+\\d{1,2}(?:\\W+s'il (?:vous|te) pla\xeet)?|table\\s+\\d{1,2}\\W+s'il (?:vous|te) pla\xeet)\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:a|ont|ai|aura|f\xeate|f\xeatent)\\s+(?:d\xe9j\xe0\\s+|ses\\s+|leurs\\s+)?\\d{1,2}\\s+ans\\W*$|^\\W*(?:la |le )?(?:ligne|bus|tram|train|m\xe9tro)\\s+\\d{1,3}\\s+(?:arrive|part|est|passe)(?![a-z\xe0-\xff])[^\u20ac$]*$|^\\W*(?:prends?|prenez|tourne|c'est)\\s+(?:\xe0\\s+)?(?:la |le |l')(?:sortie|quai|porte|num\xe9ro|ligne)\\s+\\d{1,3}\\W*$|^\\W*(?:c'est|voil\xe0)\\s+(?:le|la)\\s+\\d{1,3}\\s+qui\\s+\\D+$|^[^\\d]*(?<![a-z\xe0-\xff])(?:attention|il y a|reste|pr\xeate?s?\\s+dans|revenez\\s+dans)\\s+(?:[a-z\xe0-\xff ]+\\s)?\\d{1,3}\\s+(?:marches|minutes|heures|jours|semaines|gens|personnes|places)\\W*$|^\\W*(?:et |mais )?la prochaine fois(?![a-z\xe0-\xff]).*$|^\\W*(?:le |la )?[a-z\xe0-\xff-]+ (?:est |\xe9tait )?gratuite? aujourd'hui\\W*$|^[^\\d]*(?:mis|mets|mettre) la table\\W*$|^\\W*voiture\\s+\\d{1,2}[\\s,]+(?:place|si\xe8ge)\\s+\\d{1,3}\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])\\d{1,3}\\s+(?:chiffres|kilom\xe8tres|personnes devant|degr\xe9s)(?![a-z\xe0-\xff])\\D*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:p\xe8ses?|p\xe8sent)\\s+\\d{1,3}\\s+(?:kilos?|kg|grammes)\\W*$|^\\W*(?:la )?(?:caisse|porte)\\s+\\d{1,2}\\s+est\\s+\\D*$|^\\W*(?:on|je|il|elle|c')\\s*(?:est|suis|habite)\\s+au\\s+(?:num\xe9ro\\s+)?\\d{1,4}\\W*$|^\\W*(?:une?|deux|trois|quatre|\\d)\\s+(?:comprim\xe9s?|gouttes?|g\xe9lules?|cachets?|fois)\\s+par\\s+jour\\W*$|^[^\\d]*(?<![a-z\xe0-\xff])(?:part|partent|rendez-vous|arrive|arrivent|commence|ouvre|ouvrent|ferme|ferment|voit|retrouve|finit)\\s+(?:\xe0|dans)\\s+\\d{1,2}(?:\\s*(?:[:.h]\\s*\\d\\d|heures?|h|minutes?|min))*(?:\\s+et\\s+(?:quart|demie))?\\W*$"),A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:rendu|remis|rembours\xe9e?s?|rembourse|rend|donn\xe9|d\xe9pens\xe9|pay\xe9|r\xe9gl\xe9|pr\xeat\xe9|offert|gagn\xe9|perdu|encaiss\xe9|touch\xe9|claqu\xe9)(?![a-z\xe0-\xff\u0153]).*\\d|[\u20ac$]\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe0-\xff\u0153'\u2019])(?:euros?|balles|centimes)(?![a-z\xe0-\xff\u0153])|\\d\\s*(?:%|pour\\s*cents?(?![a-z\xe0-\xff\u0153]))|^\\W*(?:et|aussi|puis)\\s+(?:(?:pour|de|du|des|en|le|la|les|un|une|chez|au)\\s+|l'|d')*[a-z\xe0-\xff\u0153-]{4,}\\s+\\d[\\d.,]*\\W*$"),A.eo("(?<![a-z\xe0-\xff\u0153'\u2019])(?:le|du)\\s+(?:\\d{1,2}|1er)\\W*$"))},
czQ:function czQ(){},
a9w:function a9w(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1){var _=this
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
_.aI=b7
_.bg=b8
_.L=b9
_.ag=c0
_.a9=c1
_.an=c2
_.am=c3
_.aD=c4
_.aF=c5
_.aq=c6
_.au=c7
_.aS=c8
_.be=c9
_.cH=d0
_.cU=d1
_.cB=d2
_.cF=d3
_.bf=d4
_.b0=d5
_.cL=d6
_.dr=d7
_.cM=d8
_.aY=d9
_.dz=e0
_.eo=e1
_.dU=e2
_.dM=e3
_.P=e4
_.dX=e5
_.O=e6
_.ae=e7
_.a_=e8
_.bx=e9
_.by=f0
_.cE=f1
_.cS=f2
_.ep=f3
_.fJ=f4
_.fR=f5
_.di=f6
_.dd=f7
_.f6=f8
_.hU=f9
_.hh=g0
_.hH=g1},
aN3:function aN3(){},
aN4:function aN4(){},
aN5:function aN5(){},
aNg:function aNg(){},
aNr:function aNr(){},
aNs:function aNs(){},
aNt:function aNt(){},
aNu:function aNu(){},
aNv:function aNv(){},
aNw:function aNw(){},
aNx:function aNx(){},
aN6:function aN6(){},
aN7:function aN7(){},
aN8:function aN8(){},
aN9:function aN9(){},
aNa:function aNa(){},
aNb:function aNb(){},
aNc:function aNc(){},
aNd:function aNd(){},
aNe:function aNe(){},
aNf:function aNf(){},
aNh:function aNh(){},
aNi:function aNi(){},
aNj:function aNj(){},
aNk:function aNk(){},
aNl:function aNl(){},
aNm:function aNm(){},
aNn:function aNn(){},
aNo:function aNo(){},
aNp:function aNp(){},
aNq:function aNq(){},
dT(d){return B.c(d,!1,!1,!1)},
Mw(d){var w=B.b2(d,null)
return w==null?E.a.bn(C.des,d.toLowerCase()):w},
jW(d){var w=B.c("[\u20ac$]",!0,!1,!1),v=B.E(d,w,"")
if(E.c.j(v,",")){w=B.E(v,".","")
w=B.E(w,",",".")}else{w=B.c("\\.(?=\\d{3}(?!\\d))",!0,!1,!1)
w=B.E(v,w,"")}return B.cH(w)},
ME(d,e,f,g){var w,v=A.jW(e)-A.jW(f)
if(v>0){w=E.h.az(v,2)
w=B.E(w,".",",")+g}else{w=d.h(0,0)
w.toString}return w},
cwO(d,e){var w=E.h.az(A.jW(d)*(100-B.ar(e,null))/100,2)
return B.E(w,".",",")},
elX(d){var w=B.c("[,\\s]+",!0,!1,!1)
return new B.k(B.d(E.c.X(B.E(d,w," ")).split(" "),x.s),new A.cvy(),x.U).gC(0)},
cvy:function cvy(){},
cKn:function cKn(){},
cKo:function cKo(){},
cKp:function cKp(){},
cKA:function cKA(){},
cKL:function cKL(){},
cKW:function cKW(){},
cL4:function cL4(){},
cL5:function cL5(){},
cL6:function cL6(){},
cL7:function cL7(){},
cL8:function cL8(){},
cKq:function cKq(){},
cKr:function cKr(){},
cKs:function cKs(){},
cKt:function cKt(){},
cKu:function cKu(){},
cKv:function cKv(){},
cKw:function cKw(){},
cKx:function cKx(){},
cKy:function cKy(){},
cKz:function cKz(){},
cKB:function cKB(){},
cKC:function cKC(){},
cKD:function cKD(){},
cKE:function cKE(){},
cKF:function cKF(){},
cKG:function cKG(){},
cKH:function cKH(){},
cKI:function cKI(){},
cKJ:function cKJ(){},
cKK:function cKK(){},
cKM:function cKM(){},
cKN:function cKN(){},
cKO:function cKO(){},
cKP:function cKP(){},
cKQ:function cKQ(){},
cKR:function cKR(){},
cKS:function cKS(){},
cKT:function cKT(){},
cKU:function cKU(){},
cKV:function cKV(){},
cKX:function cKX(){},
cKY:function cKY(){},
cKZ:function cKZ(){},
cL_:function cL_(){},
cL0:function cL0(){},
cL1:function cL1(){},
cL2:function cL2(){},
cL3:function cL3(){},
dnT(d,e){var w,v,u,t,s,r,q,p=new A.cEu(d)
if(J.q(p.$1(e),"quatre")&&J.azS(p.$1(e+1),"vingt")){w=e+2
v=80}else{v=C.XF.h(0,p.$1(e))
w=v!=null?e+1:e}u=new A.cEv(p)
t=new A.cEw()
if(v==null){s=u.$1(w)
return s==null?null:new B.b(w+t.$1(s)-e,s)}r=v===60||v===80?19:9
q=J.q(p.$1(w),"et")?1:0
p=w+q
s=u.$1(p)
u=!1
if(s!=null)if(s>0)if(s<=r)u=q===0||s===1||s===11
if(u)return new B.b(p+t.$1(s)-e,v+s)
return new B.b(w-e,v)},
d6E(d,e){var w,v,u,t,s=A.dnT(d,e),r=!1
if(s!=null){w=s.b
if(w>1)if(w<20){w=e+s.a
if(w<d.length){r=d[w]
r=r==="cent"||r==="cents"}}}if(r){v=s.b*100
u=e+s.a+1}else{if(e<d.length&&d[e]==="cent")u=e+1
else return s
v=100}t=A.dnT(d,u)
return t==null||t.b===0?new B.b(u-e,v):new B.b(u+t.a-e,v+t.b)},
eoe(d,e){var w,v,u,t,s=new A.cEQ(d)
if(s.$1(e)){w=A.d6E(d,e+1)
return w==null||w.b>=1000?K.a1T:new B.b(1+w.a,1000+w.b)}v=A.d6E(d,e)
if(v==null)return null
u=v.a
t=e+u
if(s.$1(t)&&v.b>1){w=A.d6E(d,t+1)
if(w!=null&&w.b<1000)return new B.b(u+1+w.a,v.b*1000+w.b)
return new B.b(u+1,v.b*1000)}return v},
elH(d,e,f){var w,v=d.toLowerCase(),u=C.dRp.h(0,v)
if(u==null)u=G.dr(v)
if(d!=="Metro")w=v==="metro"&&$.hn==="CAD"
else w=!0
if(w)return"metro_super"
if(e==="chez"&&C.Xz.af(u)){w=C.Xz.h(0,u)
w.toString
return w}A:{if("boulanger"===u&&d[0]==="B"&&e.length!==0){w="boulanger_shop"
break A}if("orange"===u){w=e==="une"?"orange_fruit":"orange_mobile"
break A}if("paris"===u&&e!=="ici"&&e!=="mes"&&e!=="des"&&!E.c.ad(f,"sport")){w="paris_ville"
break A}if("gaz"===u&&$.hn==="CAD"){w="gaz_auto"
break A}if("casino"===u&&e!=="au"&&e!=="le"){w="casino_super"
break A}if("printemps"===u&&e==="au"&&!E.c.ad(f,B.c("derni|pass|proch",!0,!1,!1))){w="printemps_shop"
break A}w=u
break A}return w},
eqE(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.c("[\u2018\u2019\xb4`]",!0,!1,!1)
g=B.E(d,g,"'")
w=B.c('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1,!1)
g=B.aq(B.aq(B.E(g,w," "),B.c("(?<![\\d.,])(\\d{1,3})[\\u00a0\\u202f](?=\\d{3}(?!\\d))",!0,!1,!1),new A.cLa(),h),B.c("(?<![\\d.,])(\\d) (?=\\d{3}(?!\\d))|(?<![\\d.,])(\\d{2,3}) (?=000(?!\\d))",!0,!1,!1),new A.cLb(),h)
w=B.c("[\xa0\u202f]",!0,!1,!1)
v=B.E(g,w," ")
g=$.e18()
g=B.E(v,g,"centimes")
w=$.dTK()
v=B.E(g,w," ")
for(g=$.dYa(),w=g.length,u=0;u<g.length;g.length===w||(0,B.p)(g),++u){t=g[u]
v=B.aq(v,t.a,t.b,h)}g=$.e1c()
v=B.aq(B.E(v,g," "),$.dUP(),new A.cLc(),h)
g=$.e_d().ba(0,v)
s=B.y(g,B.J(g).i("w.E"))
r=B.d([],x.t)
q=new A.cL9(s)
for(g=B.bh(s,0,x.F),w=J.an(g.a),g=g.b,t=new B.bQ(w,g);t.q();){p=t.c
p=p>=0?new B.b(g+p,w.gE()):B.a4(B.aY())
o=p.a
n=p.b
p=n.b
m=p[0]
m.toString
l=E.c.X(m)
if(p[2]!=null)A.em8(r,n,l)
else{p=B.c("^[.,;:!?]$",!0,!1,!1)
if(p.b.test(l))r.push(new G.az(D.br,l,B.ev(",;:",l,0)?",":".",0,h,!1,!1,!1,0,h,!1,h,!1,!1))
else{if(B.c("^[dl]'(?=.)",!1,!1,!1).p(l)!=null){k=E.c.aa(l,2)
j=B.aE(r)
if(l[0].toLowerCase()==="l"||j==null||j.a!==D.ao||j.w)l=k}else k=l
i=A.elH(k,q.$1(o-1),q.$1(o+1))
p=B.c("_(?:Station|Resto)$",!0,!1,!1)
p=B.h7(l,p,"",0)
p=B.E(p,"_"," ")
r.push(G.he(p,i,$.Nv().b.j(0,i)||i==="&"))}}}return new G.l5(A.eog(A.eol(A.eor(A.em0(r)))))},
em0(d){var w,v,u,t,s,r,q,p,o,n=B.d([],x.t)
for(w=B.bh(d,0,x.D),v=J.an(w.a),w=w.b,u=new B.bQ(v,w);u.q();){t=u.c
t=t>=0?new B.b(w+t,v.gE()):B.a4(B.aY())
s=t.a
r=t.b
t=!1
if(r.c==="neuf")if(s>0){q=s-1
p=d[q]
if(p.a===D.ao)if(!p.w)if(!C.A7.af(p.c))if(!C.XF.af(d[q].c)){q=s+1
if(q<d.length)if(d[q].a!==D.U){p=B.c("^(?:a|pour|chez)$",!0,!1,!1)
o=d[q]
if(!p.b.test(o.c)){if(d[q].a===D.br){t=s+2
t=t<d.length&&d[t].a===D.U}}else t=!0}else t=!0}}if(t)n.push(G.he(r.b,"neufs",!0))
else n.push(r)}return n},
eog(d){var w,v,u,t,s,r,q,p,o,n,m,l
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
if(q)E.a.e3(d,r)
m=r<d.length?d[r]:null
if(s&&d[v-1].c==="entre")continue
s=m==null
l=s?null:B.c("^(premier|dernier)e?s",!0,!1,!1).p(m.c)
if(l!=null){s=v+3
r=G.fX(E.a.b5(d,o,s))
E.a.dj(d,o,s,B.d([G.he(r,(l.b[1]==="premier"?"first":"last")+"_"+B.e(t.e),!0)],w))
continue}if(!s){s=m.a
q=!0
if(s!==D.U)if(!(s===D.ao&&!m.w)){s=B.c("^(?:de|du|des|mois|semaines?|jours|ans|trimestres)$",!0,!1,!1)
q=m.c
s=s.b.test(q)}else s=q
else s=q}else s=!1
if(s)continue
E.a.dj(d,o,r,B.d([G.he(G.fX(E.a.b5(d,o,r)),"tous",!0)],w))}return d},
em8(d,e,f){var w,v,u,t,s,r,q,p=null,o=e.b,n=o[2]
n.toString
w=o[4]
v=w==null?p:E.c.X(w).toLowerCase()
if(v==="%"){d.push(I.tg)
return}u=B.c("[.,:'](\\d{1,2})$",!0,!1,!1).p(n)
w=!1
if(v!=null)if(v!=="k")w=u==null||v!=="e"
if(w){d.push(G.he(f,n+"_",!0))
return}t=o[1]!=null||o[3]!=null||v==="e"
o=u==null
if(o)w=n
else w=E.c.R(n,0,u.b.index)
s=B.c("[.,']",!0,!1,!1)
r=B.E(w,s,"")
w=r.length
if(w>7){d.push(G.he(f,"long_number",!0))
return}q=B.ar(r,p)*100
if(!o){s=u.b[1]
s.toString
q+=B.ar(E.c.nP(s,2,"0"),p)}if(v==="k")d.push(G.eS(D.U,f,q*1000,0,!1,"",!0,!1,!1,p,p,p,!0))
else if(!o||w!==n.length)d.push(G.eS(D.U,f,q,0,!1,"",!0,!1,!1,p,p,p,!0))
else d.push(G.eS(D.U,f,q,0,!1,"",t,!1,!1,p,B.ar(r,p),p,!1))},
eor(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=B.d([],x.t)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.ao){h.push(u)
continue}t=B.aE(h)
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
v=p}h.push(new G.az(D.U,t.b+" mille","",q*100,q,!1,!0,!1,0,i,!1,i,!1,!1))
continue}n=B.d([],w)
m=v
for(;;){if(!(m<d.length&&d[m].a===D.ao))break
n.push(d[m].c);++m}l=A.eoe(n,0)
if(l==null){h.push(u)
continue}k=l.a
q=l.b
r=v+k
j=r<d.length?d[r].c:""
if(q<2&&k===1&&s!=="zero"){s=$.azE()
if(!(s.b.test(j)&&j!=="e")){s=$.dbv()
s=s.b.test(j)||j==="virgule"}else s=!0
if(!s){h.push(u)
continue}}h.push(new G.az(D.U,G.fX(E.a.b5(d,v,r)),"",q*100,q,!1,q>=100,!1,0,i,!1,i,!1,!1))
v+=k-1}return h},
eol(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4="^quarts?$",a5="^[a-z]",a6=B.d([],x.t),a7=new A.cF_(b0),a8=new A.cF8(b0),a9=new A.cF3()
for(w=0;w<b0.length;++w){v=b0[w]
if(v.a!==D.U){a6.push(v)
continue}u=v.e
if(u==null){a6.push(v)
u=$.azE()
t=w+1
s=a7.$1(t)
if(u.b.test(s))w=t
continue}s=$.dbv()
r=w+1
q=a7.$1(r)
s=s.b
if(s.test(q)){a6.push(a9.$2(v.b,u))
w=r
continue}if(!v.f){q=$.azE()
p=a7.$1(r)
o=q.b.test(p)}else o=!0
q=$.azE()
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
if(A.dmV(b0,w))a0=A.dnH(b0,d==="de"||d==="en"?l+2:t)
else a0=!1
p=!1
switch(a7.$1(r)){case"virgule":p=!0
break
case"et":if(!i){f=B.c(a5,!0,!1,!1)
a1=G.dr(v.b)
if(f.b.test(a1)){f=B.c(a5,!0,!1,!1)
a1=G.dr(j.b)
if(f.b.test(a1))if(!o)if(s>=25)if(E.e.S(s,5)===0||E.e.S(s,10)===9)if(!J.q(a7.$1(n),"entre"))p=!(A.dmV(b0,w)&&A.dnH(b0,t))}}else p=!0
break
default:if(!(i&&o)){if(h)if(!e)if(!J.q(a7.$1(n),"pas"))if(!g||!o){if(!o){n=B.c(a5,!0,!1,!1)
f=G.dr(v.b)
n=n.b.test(f)
f=B.c(a5,!0,!1,!1)
a1=G.dr(j.b)
n=n===f.b.test(a1)}else n=!0
if(n){n=$.e2M()
if(!n.b.test(d)){if(a0){p=B.c(a5,!0,!1,!1)
n=G.dr(v.b)
if(p.b.test(n)){p=B.c(a5,!0,!1,!1)
n=G.dr(j.b)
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
continue}}a6.push(o?new G.az(D.U,v.b,"",v.d,u,!0,v.r,!1,0,a3,!1,a3,!1,!1):v)
w=r-1}return a6},
dmV(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.U||u===D.br)return!1
if(u===D.ao&&!v.w)return!0}return!1},
dnH(d,e){var w,v,u=d.length
if(e<u){w=d[e]
w=w.a!==D.ao||w.w}else w=!0
if(w)return!1
v=e
for(;;){if(!(v<u&&d[v].a!==D.br))break
if(d[v].a===D.U)return!1;++v}return!0},
cEu:function cEu(d){this.a=d},
cEv:function cEv(d){this.a=d},
cEw:function cEw(){},
cEQ:function cEQ(d){this.a=d},
cvz:function cvz(){},
cvA:function cvA(){},
cvL:function cvL(){},
cvW:function cvW(){},
cw6:function cw6(){},
cwh:function cwh(){},
cws:function cws(){},
cwA:function cwA(){},
cwB:function cwB(){},
cwC:function cwC(){},
cvB:function cvB(){},
cvC:function cvC(){},
cvD:function cvD(){},
cvE:function cvE(){},
cvF:function cvF(){},
cvG:function cvG(){},
cvH:function cvH(){},
cvI:function cvI(){},
cvJ:function cvJ(){},
cvK:function cvK(){},
cvM:function cvM(){},
cvN:function cvN(){},
cvO:function cvO(){},
cvP:function cvP(){},
cvQ:function cvQ(){},
cvR:function cvR(){},
cvS:function cvS(){},
cvT:function cvT(){},
cvU:function cvU(){},
cvV:function cvV(){},
cvX:function cvX(){},
cvY:function cvY(){},
cLa:function cLa(){},
cLb:function cLb(){},
cLc:function cLc(){},
cL9:function cL9(d){this.a=d},
cF_:function cF_(d){this.a=d},
cF8:function cF8(d){this.a=d},
cF3:function cF3(){},
eiz(d,e,f,g){var w,v,u,t=B.K(x.N)
for(w=g.split(","),v=w.length,u=0;u<v;++u)t.B(0,E.c.X(w[u]))
w=$.AR()
t.A(0,w.h(0,d).b)
return new F.uk(e,t,w.h(0,d).c)},
eqD(d){var w=d.length,v=w>4
if(v&&E.c.bK(d,"eaux"))return E.c.R(d,0,w-1)
if(v&&E.c.bK(d,"eux"))return E.c.R(d,0,w-1)
if(w>5&&E.c.bK(d,"aux"))return E.c.R(d,0,w-2)+"l"
return w>3&&E.c.bK(d,"s")?E.c.R(d,0,w-1):d},
dmz(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="(?<![\\w\xe0-\xff])[dl]'(?=[a-z\xe0-\xff\u0153])",j=x.s,i=B.d([],j)
for(w=E.c.X(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=E.c.bn(t,":")
r=E.c.R(t,0,s)
q=B.d([],j)
for(s=E.c.aa(t,s+1).split(","),p=s.length,o=0;o<p;++o){n=s[o]
m=B.c(k,!0,!1,!1)
m=B.d([B.E(n,m,"")],j)
if(B.ev(n,"-",0)){l=B.c(k,!0,!1,!1)
l=B.E(n,l,"")
m.push(B.E(l,"-"," "))}E.a.A(q,m)}i.push(r+":"+E.a.ac(q,","))}return E.a.ac(i,"\n")}},C,L,H,M,G,D,N,F,I
J=c[1]
B=c[0]
E=c[2]
K=c[43]
A=a.updateHolder(c[17],A)
C=c[44]
L=c[46]
H=c[38]
M=c[37]
G=c[25]
D=c[40]
N=c[45]
F=c[23]
I=c[42]
A.a9w.prototype={
geE(){return $.Nv()},
f3(d){return A.eqE(d)},
wG(d){var w=G.dr(d)
return G.he(d,w,$.Nv().b.j(0,w)||w==="&")},
tE(d,e){return A.eqC(d,e)},
Th(d,e){return A.doE(d,e)},
PJ(d){var w,v=B.c("(?<![^ ])(?:(?:le |au |du )?(\\d{1,2}_?|premier|dernier jour))(?![^ ])",!0,!1,!1).p(d)
if(v==null)w=null
else{w=v.b[1]
w.toString
w=A.My(w)}return w},
I8(d){var w=B.c("(?:s|[ae]ux)$",!0,!1,!1)
return w.b.test(d)},
Gu(d){return B.f8(d)+"[sx]?"},
JO(d){var w,v=B.d([],x.s),u=d.length
if(u>4){w=B.c("(?:s|eaux)$",!0,!1,!1)
w=w.b.test(d)}else w=!1
if(w)v.push(E.c.R(d,0,u-1))
return v},
gk6(d){return this.a},
gTi(){return this.b},
gRw(){return this.c},
gSW(){return this.d},
gRC(){return this.e},
gJq(){return this.r},
gT6(){return this.w},
gRq(){return this.x},
gQ6(){return this.y},
gRF(){return this.z},
gQw(){return this.Q},
gRf(){return"categorie"},
gRx(){return this.at},
gTp(){return this.ax},
gHU(){return this.ay},
gRe(){return this.ch},
grH(){return this.CW},
gTw(){return this.cx},
gRB(){return this.cy},
gSm(){return C.dc_},
gIC(){return"avec|en|par|de|du|des|depuis|a|au|aux|sur|via|vers|pour|entre|dans|et|pas|non|tout|tous|c|est|etait|deux|,|\\.|!!?|@|^"},
gCY(){return"(?:le|la|les|mon|ma|mes|un|notre)"},
gSn(){return this.fr},
gGE(){return"(?:revolut|lydia|sumeria|n26|bnp|bnp paribas|societe generale|credit agricole|credit mutuel|cic|lcl|caisse epargne|banque postale|banque populaire|boursorama|boursobank|fortuneo|hello bank|orange bank|monabanq|nickel|wise|vivid|bunq|klarna|apple pay|google pay|twint|payconiq|wero|paylib|interac|paypal|pay pal|especes|liquide|cash|epargne|livret(?: [a-z]+)?|compte(?: [a-z]+)?|carte(?: [a-z]+)?|tirelire)"},
gTe(){return this.fy},
gR_(){return this.go},
gJQ(){return this.id},
gQy(){return this.k1},
gJo(){return this.k2},
gRz(){return this.k3},
gwy(){return this.k4},
gIY(){return"Pourboire"},
gzB(){return this.p1},
gTy(){return this.p2},
gPQ(){return this.p3},
gT5(){return this.p4},
gRt(){return this.R8},
gP0(){return this.RG},
gyS(){return"de|du|depuis|des"},
gwz(){return"a|au|aux|vers|sur|dans"},
gz2(){return"en"},
gyh(){return this.x1},
gJK(){return this.x2},
gS6(){return this.xr},
gIr(){return this.y1},
gRc(){return"(?:c |ca |le |la |les |l )?(?:c etait|c est|etait|etaient|est|sont|a coute|ont coute|coute|coutait|fait|faisait|paye|j ai|aussi|mets|change)"},
gz8(){return this.aI},
gjC(){return this.bg},
gp5(){return this.L},
gwD(){return this.ag},
gDO(){return this.a9},
gzD(){return this.an},
gIV(){return this.am},
gIL(){return"(?:(?:le|la|les|l|du|de|des|au|a|mon|ma|mes|chez|un|une|celui|celle|truc|achat|pour|cette|ce) )*"},
gSF(){return this.aD},
gHl(){return this.aF},
gS4(){return this.aq},
gOW(){return this.au},
gCJ(){return this.aS},
gIF(){return this.be},
gJL(){return this.cH},
gRy(){return this.cU},
gRA(){return this.cB},
gTv(){return this.cF},
gSf(){return this.bf},
gSe(){return this.b0},
gK2(){return this.cL},
gOY(){return this.dr},
gug(d){return this.cM},
gDF(){return this.aY},
gTd(){return this.dz},
gIi(){return this.eo},
gI0(){return this.dU},
gQs(){return this.dM},
gJv(){return this.P},
gQe(){return this.dX},
gIv(){return this.O},
gRE(){return this.ae},
gRD(){return this.a_},
gSY(){return this.bx},
gD0(){return this.by},
gSL(){return this.cE},
gA_(){return this.cS},
gwd(){return this.ep},
gRr(){return this.fJ},
gRd(){return this.fR},
gDx(){return this.di},
gCU(){return this.dd},
gPm(){return this.f6},
gTu(){return this.hU},
gRp(){return this.hh},
gQb(){return this.hH}}
var z=a.updateTypes(["A<az>(cL,A<az>)","A<az>?(cL,A<az>)","t(az)","~(j,A<az>?(cL,A<az>))","A<az>(m,A<az>)","A<az>(ea,m,A<az>{start:Z?})","A<az>?(j,A<az>[m])","A<az>?(j?,j,A<az>)","A<az>(cL,az)","A<az>?(az,Z?)","az?(m)","az(j,m)","j(j)"])
A.cJZ.prototype={
$1(d){var w=this.a
return E.e.a7(B.ek(B.C(w),B.H(w),B.a9(w),0,0,0,0,0).dn(B.ek(B.C(d),B.H(d),B.a9(d),0,0,0,0,0)).a,864e8)},
$S:91}
A.cKm.prototype={
$2(d,e){return B.d([G.eS(D.cj,G.fX(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],x.t)},
$S:z+4}
A.cKl.prototype={
$2(d,e){return this.a.bX(B.c("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cK_.prototype={
$2(d,e){return B.d([],x.t)},
$S:z+0}
A.cK0.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cK1.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cKc.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cKe.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cKf.prototype={
$2(d,e){return B.d([],x.t)},
$S:z+0}
A.cKg.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cKh.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
t.toString
w=B.b2(t,null)
if(w==null)w=1
u=u[2]
if(u==="mois"){u=v.c
return v.a.$2(v.b.$1(A.pZ(B.C(u),B.H(u)-w,B.a9(u))),e)}u=u
u.toString
u=E.c.ad(u,"s")?w*7:w
return v.a.$2(u,e)},
$S:z+0}
A.cKi.prototype={
$2(d,e){var w=d.b,v=w[1]
w=C.qJ.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dE(this.b)-w+7,e)},
$S:z+0}
A.cKj.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cKk.prototype={
$2(d,e){var w=this.b
w=E.e.S(B.dE(w)-6,7)===0?7:E.e.S(B.dE(w)-6,7)
return this.a.$2(w,e)},
$S:z+0}
A.cK2.prototype={
$2(d,e){var w,v=C.qJ.h(0,d.b[1])
v.toString
w=E.e.S(v-B.dE(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+0}
A.cK3.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cK4.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cK5.prototype={
$2(d,e){var w,v,u=this,t=d.b,s=t[2]
s.toString
w=A.My(s)
if(w==null)return null
s=C.kR.h(0,t[3])
s.toString
t=t[4]
t=B.b2(t==null?"":t,null)
v=A.pZ(t==null?B.C(u.a):t,s,w)
t=u.a
if(v.dN(t))v=A.pZ(B.C(t)-1,s,w)
return u.b.$2(u.c.$1(v),e)},
$S:z+1}
A.cK6.prototype={
$2(d,e){var w,v,u,t=B.d([],x.t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
t.push(u.a===D.U?G.he(u.b,u.glV(),!0):u)}return t},
$S:z+0}
A.cK7.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cK8.prototype={
$2(d,e){var w=this.c
return this.a.$2(this.b.$1(A.pZ(B.C(w),B.H(w)-1,B.a9(w))),e)},
$S:z+0}
A.cK9.prototype={
$2(d,e){var w,v,u,t,s=this,r=d.b,q=C.kR.h(0,r[2])
q.toString
w=s.a
if(q===B.H(w)&&E.a.gD(e).c==="de")return s.b.$2(0,e)
v=q>B.H(w)?1:0
u=B.C(w)-v
r=r[1]
switch(r==null?null:r[0]){case"m":r=B.ak(u,q,15,0,0,0,0)
break
case"f":r=B.ak(u,q+1,0,0,0,0,0)
break
default:r=B.ak(u,q,1,0,0,0,0)
break}t=s.c.$1(r)
return t>=0&&t<92?s.b.$2(t,e):null},
$S:z+1}
A.cKa.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.b2(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=E.c.ad(w,"s")?7:1
return this.a.$2(-v*w,e)},
$S:z+0}
A.cKb.prototype={
$2(d,e){var w,v=C.qJ.h(0,d.b[1])
v.toString
w=E.e.S(B.dE(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+0}
A.cKd.prototype={
$2(d,e){var w,v,u,t=this,s=t.a,r=E.a.bn(s.a,E.a.gD(e))
if(r>0){w=B.c("^(?:efface|supprime|enleve|retire|change|corrige|annule|garde|etait|sont)$",!0,!1,!1)
s=s.a[r-1]
s=w.b.test(s.c)}else s=!1
if(s)return null
s=d.b[1]
s.toString
v=A.My(s)
if(v==null)return null
s=t.b
u=A.pZ(B.C(s),B.H(s),v)
if(u.dN(s))u=A.pZ(B.C(s),B.H(s)-1,v)
return t.c.$2(t.d.$1(u),e)},
$S:z+1}
A.cBT.prototype={
$4$start(d,e,f,g){var w=G.fX(f),v=g==null,u=v?this.a:g
return B.d([G.eS(D.dJ,w,0,0,!1,"",!1,!1,!1,null,null,new B.fd(d,e,u,null,!v),!1)],x.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+5}
A.cBO.prototype={
$2(d,e){return this.a.bX(B.c("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cBK.prototype={
$3(d,e,f){var w=A.My(d)
return w==null?null:this.a.$4$start(E.aA,f,e,A.dn1(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+6}
A.cAF.prototype={
$2(d,e){return B.d([G.eS(D.dJ,G.fX(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],x.t)},
$S:z+0}
A.cAG.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+1}
A.cAH.prototype={
$2(d,e){var w=d.b,v=w[1]
if(v==null){w=w[2]
w.toString}else w=v
return this.a.$2(w,e)},
$S:z+1}
A.cAI.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+1}
A.cAJ.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.cAK.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.ar(w,null))},
$S:z+1}
A.cC8.prototype={
$3(d,e,f){var w,v,u,t=C.kR.h(0,e)
t.toString
w=d==null?1:A.My(d)
if(w==null)return null
v=this.a
u=A.pZ(B.C(v),t,w)
if(u.dA(v))u=A.pZ(B.C(v)+1,t,w)
return this.b.$4$start(E.bu,1,f,u)},
$S:z+7}
A.cAM.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.cAN.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.cAO.prototype={
$2(d,e){var w=d.b,v=w[1]
w=w[2]
w.toString
return this.a.$3(v,w,e)},
$S:z+1}
A.cC2.prototype={
$1(d){var w=this.a,v=C.qJ.h(0,d)
v.toString
return w.fl(B.cn(E.e.S(v-B.dE(w),7),0,0,0,0,0).a)},
$S:169}
A.cAP.prototype={
$2(d,e){var w=d.b,v=w[1]
v=B.b2(v==null?"":v,null)
if(v==null)v=1
w=w[2]
w.toString
return this.a.$4$start(E.aP,v,e,this.b.$1(w))},
$S:z+0}
A.cAQ.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(E.aP,2,e,this.b.$1(w))},
$S:z+0}
A.cAR.prototype={
$2(d,e){var w,v,u,t=this,s=d.b,r=s[1]
r.toString
w=B.ar(r,null)
v=s[2]
A:{u="jours"===v
if(u&&w===15){s=t.a.$3(E.aP,2,e)
break A}if(u&&E.e.S(w,7)===0){s=t.a.$3(E.aP,E.e.a7(w,7),e)
break A}if(u){s=t.a.$3(E.eb,w,e)
break A}if("semaines"===v){s=t.a.$3(E.aP,w,e)
break A}if("mois"===v){s=t.a.$3(E.aA,w,e)
break A}s=t.a.$3(E.bu,w,e)
break A}return s},
$S:z+0}
A.cAS.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.cA9(this.b,e))},
$S:162}
A.cA9.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+0}
A.cAT.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.My(u)
v=E.a.gD(e).y
if(w==null||v==null||v.e)return null
return this.a.$4$start(v.a,v.b,e,A.dn1(this.b,w))},
$S:z+1}
A.cAU.prototype={
$2(d,e){var w=B.r(e).i("k<1>"),v=B.y(new B.k(e,new A.cA7(),w),w.i("w.E"))
if(v.length===0)return B.d([E.a.gD(e)],x.t)
w=B.a2(new B.k(v,new A.cA8(),B.r(v).i("k<1>")))
return B.d([w==null?E.a.gD(v):w],x.t)},
$S:z+0}
A.cA7.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cA8.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cBX.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=e.y
q.toString
w=d.b
v=w[3]
u=A.My(v==null?"":v)
if(u==null)u=q.e?B.a9(q.c):1
if(w[2]!=null){w=r.a
t=B.ak(B.C(w),B.H(w),B.a9(w)+1,0,0,0,0)}else{v=w[4]
if(v==null){w=r.a
t=A.pZ(B.C(w),B.H(w)+1,u)}else{v=C.kR.h(0,v)
v.toString
w=w[5]
s=B.b2(w==null?"":w,null)
w=s==null
t=A.pZ(w?B.C(r.a):s,v,u)
if(w&&t.dA(r.a))t=A.pZ(B.C(r.a)+1,v,u)}}return r.b.$4$start(q.a,q.b,B.d([e],x.t),t)},
$S:z+8}
A.cC5.prototype={
$1(d){return d.b[1].split(" ").length},
$S:100}
A.cAV.prototype={
$2(d,e){var w
if(E.a.gD(e).y==null)return null
w=B.y(this.a.$2(d,E.a.gD(e)),x.D)
E.a.A(w,E.a.b5(e,1,e.length-this.b.$1(d)))
return w},
$S:z+1}
A.cAX.prototype={
$2(d,e){var w
if(E.a.gG(e).y==null)return null
w=B.y(E.a.b5(e,this.a.$1(d),e.length-1),x.D)
E.a.A(w,this.b.$2(d,E.a.gG(e)))
return w},
$S:z+1}
A.cBF.prototype={
$2(d,e){var w=d.y
if(w==null||e==null)return null
return B.d([G.eS(D.dJ,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.fd(w.a,w.b,w.c,e,w.e),!1)],x.t)},
$S:z+9}
A.cAY.prototype={
$2(d,e){var w=E.a.gD(e),v=d.b[0]
v.toString
return this.a.$2(w,A.doE(E.c.aa(v,2),this.b))},
$S:z+1}
A.cAZ.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.ar(t,null)
t=E.a.gD(e).y
v=t==null?null:t.c
if(v==null)v=this.a
t=E.a.gD(e)
switch(u[2]){case"semaines":u=v.fl(B.cn(7*w-1,0,0,0,0,0).a)
break
case"ans":u=B.ak(B.C(v)+w,B.H(v),B.a9(v)-1,0,0,0,0)
break
default:u=B.ak(B.C(v),B.H(v)+w,B.a9(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+1}
A.czQ.prototype={
$1(d){var w
if(d.h(0,0)==="'")w="['\u2019]"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.aN3.prototype={
$1(d){return", non, "+B.e(d.h(0,1))},
$S:0}
A.aN4.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.aN5.prototype={
$1(d){var w=B.c("^(?:hier|liquide|esp\xe8ces|\xe7a|date|montant|cat\xe9gorie)$",!0,!1,!1),v=d.h(0,1).toLowerCase()
if(w.b.test(v)){w=d.h(0,0)
w.toString}else w="c'\xe9tait pas "+B.e(d.h(0,1))+", c'\xe9tait "+B.e(d.h(0,2))
return w},
$S:0}
A.aNg.prototype={
$1(d){return"ma part "},
$S:0}
A.aNr.prototype={
$1(d){return"dedans "},
$S:0}
A.aNs.prototype={
$1(d){return"supprime "+B.e(d.h(0,1))},
$S:0}
A.aNt.prototype={
$1(d){return"partag\xe9 entre "+B.e(d.h(0,1))},
$S:0}
A.aNu.prototype={
$1(d){return""},
$S:0}
A.aNv.prototype={
$1(d){return""},
$S:0}
A.aNw.prototype={
$1(d){return""},
$S:0}
A.aNx.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.aN6.prototype={
$1(d){return", supprime \xe7a"},
$S:0}
A.aN7.prototype={
$1(d){return"supprime \xe7a"},
$S:0}
A.aN8.prototype={
$1(d){return"\xe9tait \xe0 "},
$S:0}
A.aN9.prototype={
$1(d){return"\xe9tait \xe0 "},
$S:0}
A.aNa.prototype={
$1(d){return"dont "+B.e(d.h(0,1))+" pour un cadeau"},
$S:0}
A.aNb.prototype={
$1(d){return B.e(d.h(0,1))+" et encore "+B.e(d.h(0,2))},
$S:0}
A.aNc.prototype={
$1(d){return" et encore "+B.e(d.h(0,1))},
$S:0}
A.aNd.prototype={
$1(d){return B.e(d.h(0,2))+" fois "+B.e(d.h(0,1))},
$S:0}
A.aNe.prototype={
$1(d){return"c'\xe9tait "},
$S:0}
A.aNf.prototype={
$1(d){return"mets-le "},
$S:0}
A.aNh.prototype={
$1(d){return"non "},
$S:0}
A.aNi.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.aNj.prototype={
$1(d){return", "+B.e(d.h(0,2))+" c'\xe9tait "+B.e(d.h(0,1))},
$S:0}
A.aNk.prototype={
$1(d){return"encore une fois"},
$S:0}
A.aNl.prototype={
$1(d){return"moins "+B.e(d.h(0,1))},
$S:0}
A.aNm.prototype={
$1(d){var w=d.h(0,3)
w.toString
return w},
$S:0}
A.aNn.prototype={
$1(d){var w=d.h(0,3)
w.toString
return w},
$S:0}
A.aNo.prototype={
$1(d){var w=d.h(0,2)
w.toString
return"pour "+w},
$S:0}
A.aNp.prototype={
$1(d){var w=B.c("mets|c'|pas|non|change|\xe9tait",!0,!1,!1),v=d.h(0,1).toLowerCase()
if(w.b.test(v)){w=d.h(0,0)
w.toString}else w=B.e(d.h(0,1))+B.e(d.h(0,2))
return w},
$S:0}
A.aNq.prototype={
$1(d){var w,v=$.Nv(),u=d.h(0,2)
u.toString
w=v.z
if(w.h(0,v.h5(u))!=null){u=d.h(0,3)
u.toString
u=w.h(0,v.h5(u))==null
v=u}else v=!0
if(v){v=d.h(0,0)
v.toString}else v=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return v},
$S:0}
A.cvy.prototype={
$1(d){return!C.f_K.j(0,d)},
$S:3}
A.cKn.prototype={
$1(d){return"moins "+B.e(d.h(0,1))},
$S:0}
A.cKo.prototype={
$1(d){var w=d.h(0,1)
return"supprime "+B.e(w==null?d.h(0,2):w)},
$S:0}
A.cKp.prototype={
$1(d){return" rembourse"},
$S:0}
A.cKA.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cKL.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cKW.prototype={
$1(d){return""},
$S:0}
A.cL4.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.cwO(v,w)},
$S:0}
A.cL5.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.cwO(v,w)},
$S:0}
A.cL6.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.cwO(w,"50")},
$S:0}
A.cL7.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.ME(d,v,w,"")},
$S:0}
A.cL8.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.ME(d,v,w,"")},
$S:0}
A.cKq.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cKr.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jW(v)
w=d.h(0,2)
w.toString
if(v<A.jW(w)){v=d.h(0,1)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cKs.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jW(v)
w=d.h(0,1)
w.toString
if(v<A.jW(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cKt.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
w=d.h(0,3)
w.toString
v=d.h(0,2)
v.toString
return A.ME(d,u,w,v)},
$S:0}
A.cKu.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jW(v)
w=d.h(0,1)
w.toString
if(v>A.jW(w)){v=d.h(0,1)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cKv.prototype={
$1(d){var w,v,u=d.h(0,3)
u.toString
w=$.Nv()
if(w.z.h(0,w.h5(u))==null){u=$.dVS()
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
v=A.ME(d,u,w,v)
u=v}return u},
$S:0}
A.cKw.prototype={
$1(d){var w,v=d.h(0,3)
v.toString
v=A.jW(v)
w=d.h(0,1)
w.toString
if(v<A.jW(w))v=B.e(d.h(0,3))+B.e(d.h(0,2))
else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cKx.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jW(v)
w=d.h(0,2)
w.toString
w=E.h.az(v/A.Mw(w),2)
return B.E(w,".",",")},
$S:0}
A.cKy.prototype={
$1(d){return""},
$S:0}
A.cKz.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jW(v)
w=d.h(0,2)
w.toString
w=E.h.az(v/A.Mw(w),2)
return B.E(w,".",",")},
$S:0}
A.cKB.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"partag\xe9 entre "+(A.Mw(w)+1)},
$S:0}
A.cKC.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jW(v)
w=d.h(0,1)
w.toString
if(v>A.jW(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cKD.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.cKE.prototype={
$1(d){return""},
$S:0}
A.cKF.prototype={
$1(d){return"la facture"},
$S:0}
A.cKG.prototype={
$1(d){return"la facture"},
$S:0}
A.cKH.prototype={
$1(d){return"et"},
$S:0}
A.cKI.prototype={
$1(d){return""},
$S:0}
A.cKJ.prototype={
$1(d){return"c'\xe9tait "+B.e(d.h(0,1))},
$S:0}
A.cKK.prototype={
$1(d){return"supprime \xe7a"},
$S:0}
A.cKM.prototype={
$1(d){var w=d.h(0,1)
return"divis\xe9 par "+((w==null?d.h(0,2):w)==="tiers"?3:4)},
$S:0}
A.cKN.prototype={
$1(d){return"avec le pourboire "+B.e(d.h(0,1))},
$S:0}
A.cKO.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=$.Nv()
if(w.z.h(0,w.h5(v))!=null){v=d.h(0,0)
v.toString}else{v=d.h(0,1)
v.toString
w=d.h(0,3)
w.toString
w=A.ME(d,v,w,"")
v=w}return v},
$S:0}
A.cKP.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"partag\xe9 entre "+A.Mw(w)},
$S:0}
A.cKQ.prototype={
$1(d){var w=d.h(0,2)
w.toString
return w},
$S:0}
A.cKR.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.cwO(w,"50")},
$S:0}
A.cKS.prototype={
$1(d){return" en liquide"},
$S:0}
A.cKT.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jW(v)
w=d.h(0,2)
w.toString
w=E.h.az(v/A.Mw(w),2)
return B.E(w,".",",")},
$S:0}
A.cKU.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
w=d.h(0,3)
w.toString
v=d.h(0,2)
v.toString
return A.ME(d,u,w,v)},
$S:0}
A.cKV.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
v=A.jW(v)
w=d.h(0,1)
w.toString
if(v<A.jW(w)){v=d.h(0,2)
v.toString}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cKX.prototype={
$1(d){var w,v,u=d.h(0,1)
u.toString
u=A.jW(u)
w=d.h(0,2)
w.toString
w=A.Mw(w)
v=d.h(0,2)
v.toString
v=E.h.az(u*(w-1)/A.Mw(v),2)
return B.E(v,".",",")},
$S:0}
A.cKY.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cKZ.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jW(v)
w=d.h(0,2)
w.toString
w=E.h.az(v*(100+B.ar(w,null))/100,2)
return B.E(w,".",",")},
$S:0}
A.cL_.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return A.ME(d,v,w,"")},
$S:0}
A.cL0.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.jW(v)
w=d.h(0,2)
w.toString
w=E.h.az(v/(A.elX(w)+1),2)
return B.E(w,".",",")},
$S:0}
A.cL1.prototype={
$1(d){return"pay\xe9 facture d'eau"},
$S:0}
A.cL2.prototype={
$1(d){return""},
$S:0}
A.cL3.prototype={
$1(d){return B.e(d.h(0,1))+" de moins"},
$S:0}
A.cEu.prototype={
$1(d){var w=this.a
return d<w.length?w[d]:""},
$S:39}
A.cEv.prototype={
$1(d){var w,v=this.a,u=C.A7.h(0,v.$1(d))
if(u===10){w=C.A7.h(0,v.$1(d+1))
if(w!=null&&w>6&&w<10)return 10+w}return u},
$S:1361}
A.cEw.prototype={
$1(d){return d>16?2:1},
$S:26}
A.cEQ.prototype={
$1(d){var w=this.a
if(d<w.length){w=w[d]
w=w==="mille"||w==="mil"}else w=!1
return w},
$S:18}
A.cvz.prototype={
$1(d){return"aujourd_hui"},
$S:0}
A.cvA.prototype={
$1(d){return"avant_hier"},
$S:0}
A.cvL.prototype={
$1(d){return"apres_demain"},
$S:0}
A.cvW.prototype={
$1(d){return"apres_midi"},
$S:0}
A.cw6.prototype={
$1(d){return"quelqu_un"},
$S:0}
A.cwh.prototype={
$1(d){return"Five_Guys"},
$S:0}
A.cws.prototype={
$1(d){return B.e(d.h(0,1))+" Total_Station"},
$S:0}
A.cwA.prototype={
$1(d){return"abonnement"},
$S:0}
A.cwB.prototype={
$1(d){return"Trade Republic"},
$S:0}
A.cwC.prototype={
$1(d){return"Optical Center"},
$S:0}
A.cvB.prototype={
$1(d){return"Intersport"},
$S:0}
A.cvC.prototype={
$1(d){return"Norauto"},
$S:0}
A.cvD.prototype={
$1(d){return" "},
$S:0}
A.cvE.prototype={
$1(d){return B.e(C.Xv.h(0,d.h(0,1).toLowerCase()))+" "},
$S:0}
A.cvF.prototype={
$1(d){return" "},
$S:0}
A.cvG.prototype={
$1(d){return" "},
$S:0}
A.cvH.prototype={
$1(d){return"une paire de"},
$S:0}
A.cvI.prototype={
$1(d){return""},
$S:0}
A.cvJ.prototype={
$1(d){return" "},
$S:0}
A.cvK.prototype={
$1(d){return"moiti\xe9"},
$S:0}
A.cvM.prototype={
$1(d){return"50 centimes"},
$S:0}
A.cvN.prototype={
$1(d){return" "},
$S:0}
A.cvO.prototype={
$1(d){return" "},
$S:0}
A.cvP.prototype={
$1(d){return" "},
$S:0}
A.cvQ.prototype={
$1(d){return"aujourd_hui"},
$S:0}
A.cvR.prototype={
$1(d){return"Biocoop"},
$S:0}
A.cvS.prototype={
$1(d){return""},
$S:0}
A.cvT.prototype={
$1(d){return"Cora_Resto"},
$S:0}
A.cvU.prototype={
$1(d){return"Tim Hortons"},
$S:0}
A.cvV.prototype={
$1(d){return"puis"},
$S:0}
A.cvX.prototype={
$1(d){return"monnaie"},
$S:0}
A.cvY.prototype={
$1(d){return E.c.ad(d.h(0,0).toLowerCase(),"h")?"H&M":"C&A"},
$S:0}
A.cLa.prototype={
$1(d){return B.e(d.h(0,1))+"."},
$S:0}
A.cLb.prototype={
$1(d){var w=d.h(0,1)
return B.e(w==null?d.h(0,2):w)+"."},
$S:0}
A.cLc.prototype={
$1(d){return B.e(d.h(0,1))+" "},
$S:0}
A.cL9.prototype={
$1(d){var w
if(d<0||d>=this.a.length)w=""
else{w=this.a[d].b[0]
w.toString
w=G.dr(E.c.X(w))}return w},
$S:39}
A.cF_.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:39}
A.cF8.prototype={
$1(d){var w,v=!1
if(d>=0){w=this.a
if(d<w.length){v=w[d]
v=v.a===D.U&&v.e!=null}}return v?this.a[d]:null},
$S:z+10}
A.cF3.prototype={
$2(d,e){return G.eS(D.U,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+11};(function installTearOffs(){var w=a._static_1
w(A,"eqF","eqD",12)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j3,[A.cJZ,A.cK7,A.cBT,A.cBK,A.cC8,A.cC2,A.cA7,A.cA8,A.cC5,A.czQ,A.aN3,A.aN4,A.aN5,A.aNg,A.aNr,A.aNs,A.aNt,A.aNu,A.aNv,A.aNw,A.aNx,A.aN6,A.aN7,A.aN8,A.aN9,A.aNa,A.aNb,A.aNc,A.aNd,A.aNe,A.aNf,A.aNh,A.aNi,A.aNj,A.aNk,A.aNl,A.aNm,A.aNn,A.aNo,A.aNp,A.aNq,A.cvy,A.cKn,A.cKo,A.cKp,A.cKA,A.cKL,A.cKW,A.cL4,A.cL5,A.cL6,A.cL7,A.cL8,A.cKq,A.cKr,A.cKs,A.cKt,A.cKu,A.cKv,A.cKw,A.cKx,A.cKy,A.cKz,A.cKB,A.cKC,A.cKD,A.cKE,A.cKF,A.cKG,A.cKH,A.cKI,A.cKJ,A.cKK,A.cKM,A.cKN,A.cKO,A.cKP,A.cKQ,A.cKR,A.cKS,A.cKT,A.cKU,A.cKV,A.cKX,A.cKY,A.cKZ,A.cL_,A.cL0,A.cL1,A.cL2,A.cL3,A.cEu,A.cEv,A.cEw,A.cEQ,A.cvz,A.cvA,A.cvL,A.cvW,A.cw6,A.cwh,A.cws,A.cwA,A.cwB,A.cwC,A.cvB,A.cvC,A.cvD,A.cvE,A.cvF,A.cvG,A.cvH,A.cvI,A.cvJ,A.cvK,A.cvM,A.cvN,A.cvO,A.cvP,A.cvQ,A.cvR,A.cvS,A.cvT,A.cvU,A.cvV,A.cvX,A.cvY,A.cLa,A.cLb,A.cLc,A.cL9,A.cF_,A.cF8])
w(B.lu,[A.cKm,A.cKl,A.cK_,A.cK0,A.cK1,A.cKc,A.cKe,A.cKf,A.cKg,A.cKh,A.cKi,A.cKj,A.cKk,A.cK2,A.cK3,A.cK4,A.cK5,A.cK6,A.cK8,A.cK9,A.cKa,A.cKb,A.cKd,A.cBO,A.cAF,A.cAG,A.cAH,A.cAI,A.cAJ,A.cAK,A.cAM,A.cAN,A.cAO,A.cAP,A.cAQ,A.cAR,A.cAS,A.cA9,A.cAT,A.cAU,A.cBX,A.cAV,A.cAX,A.cBF,A.cAY,A.cAZ,A.cF3])
v(A.a9w,F.re)})()
B.uG(b.typeUniverse,JSON.parse('{"a9w":{"re":[]}}'))
var y={d:"(?:jusqu(?:e|en|a| (?:a|en|au))?|se termine en|finit en|s arrete en|fin en)(?: (?:a|au|en))?(?: la)?(?: fin(?: du mois)?)?(?: de)? (?:"}
var x=(function rtii(){var w=B.a3
return{w:w("Y<j,j>"),I:w("Y<j,m>"),X:w("G<d_>"),s:w("G<j>"),t:w("G<az>"),a:w("+(d_,j(e0))"),g:w("d_"),F:w("cL"),N:w("j"),D:w("az"),U:w("k<j>"),i:w("kJ")}})();(function constants(){var w=a.makeConstList
C.egc=new B.b(D.cV,"l'addition(?: (?:\xe9tait|est|de|du)(?= )|(?= ?\\d))")
C.eO3=new B.b(D.h7,"(?:j'ai |je )?(?:pay\xe9|paie|paye|pris|prends) (?:que |juste |seulement )?{f} (?:de l'addition|de la note|du total)(?: d(?:e|u))?")
C.evA=new B.b(D.ew,"(?:(?:avec|moins|\xe0|eu) )*{f} (?:de (?:r\xe9duction|remise|rabais)|du prix)")
C.ecs=new B.b(D.dF,"(?:\xe0|divis\xe9 (?:par|en)|entre) {n}~(?:donc|soit|\xe7a fait) {s}(?: chacun)?")
C.epy=new B.b(D.dF,"(?<=\\d[^\\d]+\\d\\d? ?(?:%|pour ?cents?|pourcents?)[^\\d]*)(?:donc |soit |\xe7a fait |pay\xe9 |j'ai pay\xe9 )+{s}")
C.eLc=new B.b(D.dF,"(?:donc |soit |\xe7a fait )?{s} (?:avec le pourboire|pourboire compris)(?! ?\\d)")
C.ejz=new B.b(D.dF,"avec (?:la livraison|les frais(?: de port)?) {s}")
C.eH_=new B.b(D.cV,"(?<=\\d.*)(?:et )?(?:j'ai )?pay\xe9 avec {s}(?= ?$)")
C.ecO=new B.b(D.cV,"(?:apr\xe8s|avec) (?:la |une )?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne) de {s}(?=.*\\d)(?= ?,)")
C.eRh=new B.b(D.dF,"(?:(?:mais|et|donc|c'\xe9tait|c'est|je|l'ai|les ai|avec la (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|avec le bon|au final|finalement|\xe0 la caisse|en caisse|en solde|en promo|une|sold\xe9e?s?|baiss\xe9e?s?|r\xe9duite?s?|eue?s?|pay\xe9e?s?|\xe0|pour) )*(?:avec la (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|avec le bon|au final|finalement|\xe0 la caisse|en caisse|sold\xe9e?s? \xe0|en solde \xe0|en promo \xe0|une promo \xe0|n\xe9goci\xe9e?s? \xe0|arrondie? \xe0|baiss\xe9e?s? \xe0|r\xe9duite?s? \xe0|l'ai eue? (?:\xe0|pour)|les ai eue?s? (?:\xe0|pour))(?: (?:c'\xe9tait|c'est|\xe7a fait|\xe7a faisait|j'ai pay\xe9|pay\xe9|pour|\xe0))* {s}")
C.ect=new B.b(D.dF,"(?:(?:et|mais|finalement|au final) )*(?:(?:il|elle|\xe7a|ils|elles) )?(?:m'est revenue?s? \xe0|me revient \xe0|me reviennent \xe0|(?:(?:me |m')?(?:l'|les )(?:a|ont) )(?:laiss\xe9e?s?|faite?s?|pass\xe9e?s?) (?:\xe0|pour)|trouv\xe9e?s? \xe0|descendue?s? \xe0|tomb\xe9e?s? \xe0|sortie?s? \xe0|pay\xe9e?s? (?:que|seulement)) {s}")
C.eNb=new B.b(D.ew,"(?:(?:et|avec|mais|il|y|avait|j'avais|j'ai|eu|ils|elle|on|m'ont|m'a|fait|enlev\xe9|retir\xe9|ont|moins|\xe0|la|caisse|en|de|une|un|sold\xe9e?s?|c'\xe9tait|\xe9tait|\xe9taient|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)) )*{p} ?(?:%|pour ?cents?|pourcents?)(?: (?:de (?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)|de moins|en moins|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)))?(?! de (?:pourboire|tva|taxes?|service|chances?|batterie))(?: (?:\xe0 la|en) caisse)?")
C.eOP=new B.b(D.ew,"(?:(?:avec|soldes?|un|et) )*{f} (?:en|de) moins")
C.eIU=new B.b(D.h8,"(?:(?:et|avec|j'ai|eu) )*{s} (?:sur (?:la|ma) carte(?: de fid\xe9lit\xe9)?|de fid\xe9lit\xe9|en points)")
C.eeD=new B.b(D.ew,"(?:(?:\xe0|\xe9tait|c'\xe9tait|et) )*(?<f>moiti\xe9) prix")
C.eHH=new B.b(D.m9,"(?:(?:et|plus|avec|un|les) )*{p} ?(?:%|pour ?cents?|pourcents?) de (?:pourboire|service|taxes?)(?: en plus)?")
C.eiT=new B.b(D.h8,"(?:(?:et|avec|mais|moins|j'avais|j'ai|eu|utilis\xe9|il|y|avait|un|une|le|mon|ma|des|mes|on|ils|m'a|m'ont|fait) )*(?:(?:bons?(?: d'achat| de r\xe9duction)?|coupon|ch\xe8que(?: cadeau)?|carte cadeau|avoir|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))(?: (?:de|pour|\xe0))? {s}|{s} (?:de|d'|en|avec (?:un|le|mon)) ?(?:bons?(?: d'achat| de r\xe9duction)?|coupon|ch\xe8que(?: cadeau)?|carte cadeau|avoir|(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))(?! de \\d))")
C.ea2=new B.b(D.h8,"(?:(?:et|mais|puis) )*(?:(?:il|elle|on|ils) )?(?:(?:m'en |m'|me |en )?(?:a|ont) )(?:enlev\xe9|retir\xe9|d\xe9duit|d\xe9compt\xe9|\xf4t\xe9) {s}(?: (?:\xe0 la caisse|en caisse|dessus|de fid\xe9lit\xe9))?")
C.ejR=new B.b(D.kf,"(?:(?:et|mais) )?(?:(?:le )?prix (?:initial|d'origine|de d\xe9part|normal|affich\xe9)(?: (?:\xe9tait|c'\xe9tait))?(?: de)?|affich\xe9e?s? \xe0|\xe9tiquet\xe9e?s? \xe0) {s}")
C.ejt=new B.b(D.kf,"(?:(?:mais|qui|que|au lieu de|avant|normalement|d'habitude|\xe0 la base|\xe7a|il|elle|ils|elles|c'\xe9tait|\xe9tait|\xe9taient|co\xfbtait|co\xfbtaient|valait|valaient|\xe0) )*(?:au lieu de|avant|normalement|\xe0 la base|co\xfbtait|co\xfbtaient|valait|valaient)(?: (?:\xe7a|il|elle|c'\xe9tait|\xe9tait|co\xfbtait|co\xfbtaient|valait|\xe0))* {s}")
C.eQR=new B.b(D.h9,"(?:(?:et|plus|avec|j'ai|on|a|laiss\xe9|ajout\xe9) )*{s} (?:de|pour (?:la|le)|en|de plus pour le) ?(?:service|pourboire|frais(?: de (?:port|livraison|service))?|livraison|livreur|port)(?: en plus)?")
C.e8b=new B.b(D.h9,"(?:(?:et|plus|avec|la|les|des) )*(?:livraison|frais de (?:port|livraison|service)|service) (?:(?:\xe0|de|pour) )?{s}(?! ?%)")
C.ey7=new B.b(D.cU,"(?:(?:et|mais|puis) )*(?<g>(?:mon |ma )?[a-z\xe0-\xff\u0153-]+ et (?:mon |ma )?(?!moi)[a-z\xe0-\xff\u0153-]+) (?:me |m'ont |ont )?(?:donnent|donn\xe9|doivent|rendent|rendu|paient|payent|pay\xe9|mis|rembours\xe9|remboursent) {s} chacune?")
C.eKl=new B.b(D.cU,"(?:(?:et|mais|puis) )*(?:(?:mes |les ){n} [a-z\xe0-\xff]+|{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs)) (?:m'ont |me |ont )?(?:donn\xe9|rendu|rembours\xe9|pay\xe9|mis|paient|donnent|doivent|rendent) {s} chacune?")
C.eo2=new B.b(D.cU,"(?:(?:et|mais|puis|dont) )*(?<p>{who}) (?:prend|prennent|a pris|ont pris|participe|participent|a particip\xe9|ont particip\xe9|ajoute|a ajout\xe9|(?:m'a |me )?fait? un virement|m'a envoy\xe9|m'envoie|couvre|a couvert) (?:(?:\xe0 hauteur de|pour|de) )?{s}(?: (?:dessus|en charge))?")
C.eiV=new B.b(D.cU,"(?:(?:et|mais|dont|moins) )*{s} (?:(?:sont|\xe9taient|ont \xe9t\xe9) )?(?:pay\xe9e?s?|pris|r\xe9gl\xe9e?s?|avanc\xe9e?s?) par (?<p>{who})")
C.eC0=new B.b(D.iZ,"(?:et )?(?:(?:(?:il|elle|on|ils) )?m'(?:a|ont) rendu {s}(?: de monnaie)?(?! (?:pour|de) )|(?:j'ai (?:eu|r\xe9cup\xe9r\xe9|re\xe7u) )?{s} de monnaie|(?:la )?monnaie(?: (?:de|c'\xe9tait))? {s}|rendu {s}(?=$))")
C.eQA=new B.b(D.ex,"(?:et )?(?:j'ai donn\xe9|donn\xe9|pay\xe9 avec|j'ai pay\xe9 avec|avec|sur)(?: (?:un )?billet de)? {s}(?= ?,)")
C.egp=new B.b(D.ex,"(?<=(?:pay\xe9|r\xe9gl\xe9) .{1,25})avec un billet de {s}")
C.exL=new B.b(D.cV,"(?:et )?chacun (?:a pay\xe9 |paie |paye )?sa part(?=[^\\d]*\\d[\\d.,]*[^\\d]*$)(?<=\\d.*)")
C.emn=new B.b(D.cG,"(?:(?:et|mais|moi|dont|donc) )*(?:ma part(?: (?:c'est|c'\xe9tait|est|\xe9tait|est de|fait|faisait))?|(?:moi )?(?:j'ai|je) (?:n'ai )?(?:pay\xe9|mis|paie|paye|mets) (?:que|seulement|juste)|je dois|je lui dois|(?:moi|dont) (?:j'ai (?:pay\xe9|mis)|je (?:paie|paye|mets))) {s}")
C.efM=new B.b(D.cG,"(?<=(?:\xe9tait|\xe9tions) .{2,10})j'ai (?:mis|pay\xe9) {s}(?= ?$)")
C.eN1=new B.b(D.cG,"(?:(?:et|mais|donc|du coup|au final) )*(?:\xe7a me (?:fait|revient \xe0|co\xfbte)|\xe7a m'a (?:fait|co\xfbt\xe9)|j'en (?:ai )?(?:pay\xe9|mis|paie|paye|mets|dois)|je participe (?:de|\xe0 hauteur de|pour)|j'ai particip\xe9 (?:de|\xe0 hauteur de|pour)|il me reste) {s}(?: (?:\xe0 payer|pour moi|chacune?))?")
C.eIT=new B.b(D.cG,"(?:dont )?{s} (?:de ma poche|\xe0 ma charge|pour ma part|\xe0 payer pour moi)")
C.egu=new B.b(D.cG,"(?:mais |et |moi )*(?:j'ai|je) (?:pay\xe9|mis|paie|paye|mets) {s} (?:seulement|juste|sur (?:le total|les \\d+))")
C.eai=new B.b(D.cG,"(?:et )?chacun (?:a pay\xe9 |paie |paye |met |a mis )?{s}")
C.epo=new B.b(D.cG,"(?:donc |soit |\xe7a fait )?(?:\xe0 )?{s} (?:par personne|par t\xeate|chacune?(?! (?:sa|la|le|a|paie|paye|son))|sont pour moi)")
C.ePG=new B.b(D.ez,"(?:(?:et|on|a|fait|fais|c'est) )*(?:moiti\xe9[- ]moiti\xe9|moite[- ]moite|fifty[- ]fifty|chacun (?:paie |a pay\xe9 )?(?:la |sa )?moiti\xe9|(?:\xe0 |en )?parts? \xe9gales?|splitt\xe9)")
C.evE=new B.b(D.iY,"(?:et |mais )?(?:{f} (?:pay\xe9e?|prise?|r\xe9gl\xe9e?) par {who}|{who} (?:prend|prennent|a pris|ont pris|couvre|a couvert|avance|avait) {f}(?: (?:en charge|\xe0 sa charge))?)")
C.eit=new B.b(D.iY,"(?:et |mais )?{who} (?:(?:me|m'a|m'ont|m'en|a|ont|en) )*(?:paie|paient|paye|payent|pay\xe9|mis|met|mettent|rend|rendu|rembourse|remboursent|rembours\xe9|doit|doivent|donn\xe9|r\xe8gle|r\xe9gl\xe9) {f}(?: d(?:u|e la|es) [a-z\xe0-\xff]+$)?")
C.eio=new B.b(D.iY,"(?:et |mais |dont )?{f} (?:(?:c'est|c'\xe9tait|est|\xe9tait) )?pour (?!moi){who}(?= ?,|$)")
C.eCe=new B.b(D.h7,"(?:(?:et|mais|moi|je|j'ai|ne|n'ai|paie|paye|pay\xe9|mis|mets|que|juste|seulement|ma part|c'est|c'\xe9tait|\xe0|dont) )*{f}(?: (?:c'est )?(?:pour )?moi)?(?! (?:prix|heure|du (?!total|resto|montant)|de la (?!note|facture)|des (?!courses|frais)|(?:de |d')(?:kilo|litre|heure)))")
C.eem=new B.b(D.cU,"(?:(?:et|mais|puis|dont) )*(?:(?<p>{who}) (?:(?:me|m'a|m'ont|m'en|a|ont|en|d\xe9j\xe0) )*(?:paie|paient|paye|payent|pay\xe9|mis|met|mettent|rend|rendent|rendu|rembourse|remboursent|rembours\xe9|doit|doivent|donn\xe9|donne|r\xe8gle|r\xe9gl\xe9|vir\xe9|avanc\xe9|remis) {s})(?: (?:de \xe7a|l\xe0-dessus|dessus))?")
C.exD=new B.b(D.cU,"(?:(?:et|mais|puis|dont) )*{s} (?:(?:c'est|c'\xe9tait|sont|\xe9taient|est) )?pour (?!moi|[a-z\xe0-\xff]+(?:er|ir|re)(?![a-z\xe0-\xff]))(?<p>{who})(?= ?,|$)")
C.ehq=new B.b(N.oE,"(?:(?:et|\xe0|on|a|j'ai|je|\xe7a|tout) )*(?:partager|partag\xe9e?s?|partage|diviser|divis\xe9e?s?|moiti\xe9[- ]moiti\xe9|cotise|cotis\xe9)(?: \xe7a| tout)? avec (?:(?:mes|les|des) )?{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs|collocs|personnes|voisine?s|cousine?s)")
C.edt=new B.b(D.ef,"avec (?:(?:mes|les|des) )?{n} (?:amie?s|potes|copains|copines|coll\xe8gues|colocs|collocs|personnes|voisine?s|cousine?s)")
C.ePC=new B.b(D.ha,"(?:(?:et|\xe0|on|a|se|le|la|les|l'a|\xe7a|tout|donc|j'ai|je) )*(?:divis(?:er|\xe9e?s?|e|ons)|partag(?:er|\xe9e?s?|e|eons)|cotise|cotis\xe9|s'est cotis\xe9s?|s'est mis|splitt\xe9|fait|coup(?:er|\xe9e?s?|e)) (?:(?:\xe7a|tout|l'addition) )?(?:\xe0|en|par|entre)(?: les)? {n}(?: (?:parts?|personnes|amie?s|potes))?")
C.e7D=new B.b(D.ha,"(?:(?:et|on|en|a) )*(?:fait|fais|coup\xe9 en) {n} parts?")
C.edP=new B.b(D.ha,"\xe0 nous {n}")
C.eR6=new B.b(D.ey,"(?:(?:on a )?fait la route )?\xe0 {n}(?= \\d|,| tout)")
C.ec1=new B.b(D.ez,"(?:et )?tout le monde (?:participe|paie|a particip\xe9)")
C.ezB=new B.b(D.ha,"(?:partag\xe9e?s? |divis\xe9e?s? )?entre (?:nous )?{n}(?: (?:personnes|amie?s|potes))?")
C.ee0=new B.b(D.ey,"(?<=^(?:\\W|et|aussi|ah|puis)*){n}(?= (?:au|\xe0 la|chez) [a-z\xe0-\xff])")
C.eNw=new B.b(D.ey,"(?<!pour\\s){n} personnes")
C.eKM=new B.b(D.cV,"(?<=\\d.*)chacun(?= ?,|$)")
C.eqg=new B.b(D.ey,"(?:(?:et|on|y|nous|c'est|c'\xe9tait(?= pour)) )*(?:(?:on|nous|y) (?:\xe9tait|est|\xe9tions|sommes)(?: all\xe9e?s?)?|all\xe9e?s?|(?:c'est |c'\xe9tait )pour|pour(?! ?[a-z\xe0-\xff0-9]+(?:\\s+personnes)?\\W*$))(?: \xe0)? {n}(?: personnes| dessus)?(?! (?:billets|places|jours|mois|semaines|nuits|heures|euros|paires))")
C.ebl=new B.b(D.ez,"(?:(?:et|on|a|se|le|la|les|l'a|nous|j'ai|je|fait|tout|\xe7a|puis|moi) )*(?:moiti\xe9[- ]moiti\xe9|partageons|partag\xe9e?s?|partage|partager|divis\xe9e?s?|divise|diviser|chacun (?:a pay\xe9 |a r\xe9gl\xe9 |paie |paye )?(?:sa part|la sienne|le sien|sa place)|{who} (?:(?:me|m'a|a) )*(?:pay\xe9|paie|paye|rembours\xe9|rembourse|rendu|r\xe9gl\xe9) (?:sa part|la sienne|le sien|sa place)|(?:(?:je|j'ai) )?(?:n'ai )?(?:paie|paye|pay\xe9|r\xe9gl\xe9) (?:que |juste |seulement )?(?:ma part|la mienne|le mien|ma place|moi|pour moi)|50[- ]50)(?: (?:\xe7a|tout|l'addition))?")
C.ebJ=new B.b(D.ef,"(?:avec|entre) (?!(?:la|le|un|une|les|des|mes|carte|paypal|lydia|twint|interac|bancontact) ?)(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)*(?: et (?!moi)(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)?")
C.eA9=new B.b(D.ef,"(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?[a-z\xe0-\xff\u0153-]+)* et (?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?= (?:paient|payent|ont pay\xe9) (?:leur part|la leur))")
C.eaJ=new B.b(D.ez,"(?:paient|payent|ont pay\xe9) (?:leur part|la leur)")
C.ep6=new B.b(D.ez,"entre(?= (?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)* et moi)")
C.epf=new B.b(D.ef,"(?:mon |ma )?[a-z\xe0-\xff\u0153-]+(?:, ?(?:mon |ma )?[a-z\xe0-\xff\u0153-]+)*(?= et moi)")
C.eh9=new B.b(D.j_,"(?:et moi|(?:il |elle |\xe7a )?co\xfbtait|valait)")
C.cOn=w([C.egc,C.eO3,C.evA,C.ecs,C.epy,C.eLc,C.ejz,C.eH_,C.ecO,C.eRh,C.ect,C.eNb,C.eOP,C.eIU,C.eeD,C.eHH,C.eiT,C.ea2,C.ejR,C.ejt,C.eQR,C.e8b,C.ey7,C.eKl,C.eo2,C.eiV,C.eC0,C.eQA,C.egp,C.exL,C.emn,C.efM,C.eN1,C.eIT,C.egu,C.eai,C.epo,C.ePG,C.evE,C.eit,C.eio,C.eCe,C.eem,C.exD,C.ehq,C.edt,C.ePC,C.e7D,C.edP,C.eR6,C.ec1,C.ezB,C.ee0,C.eNw,C.eKM,C.eqg,C.ebl,C.ebJ,C.eA9,C.eaJ,C.ep6,C.epf,C.eh9],B.a3("G<+(h1,j)>"))
C.cTp=w(["konto","giro","banque","courant","account","bank","checking"],x.s)
C.cVj=w(["compte courant","compte en banque","compte bancaire","compte cheque","compte cheques","compte principal","compte","banque","carte de debit","carte bancaire","carte bleue","carte","cb","compte a vue","compte prive"],x.s)
C.e2P=new F.h3("main","account_balance_rounded",C.cTp,C.cVj)
C.d8Z=w(["bargeld","bar","especes","cash","liquide","portefeuille","monnaie"],x.s)
C.cEI=w(["especes","liquide","cash","portefeuille","argent liquide","argent en especes","monnaie","porte-monnaie","porte monnaie","caisse"],x.s)
C.e2U=new F.h3("cash","mdi_cash",C.d8Z,C.cEI)
C.cLV=w(["tagesgeld","spar","epargne","saving","livret","tirelire","ldd"],x.s)
C.d3L=w(["compte epargne","compte d epargne","livret a","livret","livret epargne","epargne","economies","tirelire","ldd","ldds","pel","livret jeune"],x.s)
C.e2K=new F.h3("savings","",C.cLV,C.d3L)
C.cCi=w(["paypal","pay pal","compte paypal"],x.s)
C.e2F=new F.h3("paypal","",M.mD,C.cCi)
C.cHo=w(["carte de credit","carte credit","visa","mastercard"],x.s)
C.e2Y=new F.h3("credit","",L.QG,C.cHo)
C.cHE=w(["depot","broker","bourse","actions","titres","aktien","etf","pea"],x.s)
C.d8G=w(["compte titres","pea","bourse","courtier","placements"],x.s)
C.e2E=new F.h3("stocks","",C.cHE,C.d8G)
C.dc_=w([C.e2P,C.e2U,C.e2K,C.e2F,C.e2Y,C.e2E],B.a3("G<h3>"))
C.des=w(["","","deux","trois","quatre","cinq","six","sept","huit","neuf","dix"],x.s)
C.eVi=new B.al(["food","Courses",35,"courses, supermarch\xe9, alimentation, nourriture, \xe9picerie, provisions, march\xe9, hypermarch\xe9, commissions, bouffe"])
C.eVc=new B.al(["eat","Restaurants",16,"restaurants, restaurant, restos, resto, bars, bars et restaurants, caf\xe9s, sorties resto, repas, manger dehors"])
C.eUF=new B.al(["care","Hygi\xe8ne",14,"hygi\xe8ne, beaut\xe9, cosm\xe9tiques, soins, parfumerie, hygi\xe8ne et beaut\xe9, droguerie, soins personnels"])
C.eWw=new B.al(["hair","Coiffeur",25,"coiffeur, coiffure, cheveux, barbier"])
C.eUU=new B.al(["clothes","V\xeatements",45,"v\xeatements, mode, habits, fringues"])
C.eX5=new B.al(["shoes","Chaussures",65,"chaussures, baskets"])
C.eUj=new B.al(["jewelry","Bijoux",60,"bijoux, bijouterie, accessoires"])
C.eUg=new B.al(["tech","High-tech",60,"high tech, high-tech, technologie, \xe9lectronique, informatique, ordinateur, technique, multim\xe9dia"])
C.eV7=new B.al(["phone","T\xe9l\xe9phone",20,"t\xe9l\xe9phone, mobile, portable, t\xe9l\xe9phonie, internet et mobile, forfait"])
C.eV8=new B.al(["photo","Photo",80,"photo, photos, photographie"])
C.eVw=new B.al(["music","Musique",40,"musique, instruments"])
C.eVX=new B.al(["gaming","Jeux vid\xe9o",45,"jeux vid\xe9o, gaming, jeux"])
C.eUk=new B.al(["office","Bureau",15,"bureau, travail, papeterie, boulot"])
C.eU1=new B.al(["school","\xc9tudes",30,"\xe9tudes, \xe9cole, universit\xe9, fac, \xe9ducation, formation, scolarit\xe9, cours"])
C.eUD=new B.al(["books","Livres",15,"livres, lecture"])
C.eU2=new B.al(["home","M\xe9nage",18,"m\xe9nage, maison, entretien, foyer"])
C.eWr=new B.al(["kitchen","Cuisine",30,"cuisine"])
C.eTJ=new B.al(["decor","D\xe9co",35,"d\xe9co, d\xe9coration, am\xe9nagement"])
C.eVp=new B.al(["furniture","Meubles",70,"meubles, mobilier, ameublement, d\xe9co"])
C.eWX=new B.al(["tools","Bricolage",25,"bricolage, outils, travaux, r\xe9parations, quincaillerie"])
C.eWa=new B.al(["garden","Jardin",25,"jardin, jardinage, plantes"])
C.eVx=new B.al(["crafts","Loisirs cr\xe9atifs",15,"loisirs cr\xe9atifs, couture"])
C.eVQ=new B.al(["hobby","Hobbies",30,"hobbies, hobby, passions"])
C.eXf=new B.al(["fun","Loisirs",25,"loisirs, loisir, sorties, divertissement, temps libre, activit\xe9s, culture"])
C.eWI=new B.al(["party","F\xeate",30,"f\xeate, f\xeates, soir\xe9es"])
C.eW7=new B.al(["sport","Sport",35,"sport, sports, salle de sport, fitness"])
C.eTE=new B.al(["outdoor","Plein air",50,"plein air, camping, montagne, randonn\xe9e"])
C.eV_=new B.al(["bike","V\xe9lo",40,"v\xe9lo, v\xe9los, cyclisme"])
C.eVa=new B.al(["fuel","Carburant",50,"carburant, essence, plein, gazole"])
C.eWA=new B.al(["parking","Parking",5,"parking, stationnement"])
C.eWP=new B.al(["car","Voiture",80,"voiture, auto, v\xe9hicule, moto, char"])
C.eVe=new B.al(["transit","Transports",12,"transports, transport, transports en commun, mobilit\xe9, d\xe9placements, taxis"])
C.eVZ=new B.al(["travel","Voyages",180,"voyages, voyage, vacances"])
C.eWF=new B.al(["kids","Enfants",25,"enfants, enfant, b\xe9b\xe9, famille, gamins, fils, fille"])
C.eX_=new B.al(["toys","Jouets",20,"jouets"])
C.eTw=new B.al(["pets","Animaux",30,"animaux, animal, animaux de compagnie"])
C.eUt=new B.al(["health","Sant\xe9",22,"sant\xe9, pharmacie, m\xe9decin, m\xe9decins, m\xe9dical, m\xe9dicaments"])
C.eTI=new B.al(["subs","Abonnements",13,"abonnements, abonnement"])
C.eVI=new B.al(["gifts","Cadeaux",30,"cadeaux, cadeau, dons"])
C.eWz=new B.al(["smoke","Tabac",11,"tabac, cigarettes, clopes"])
C.eTt=new B.al(["power","\xc9lectricit\xe9",70,"\xe9lectricit\xe9, \xe9nergie, gaz, gaz et \xe9lectricit\xe9"])
C.eVC=new B.al(["housing","Logement",300,"logement, loyer, logement et loyer, appartement, appart, maison, factures, charges, frais fixes"])
C.eVW=new B.al(["insurance","Assurances",60,"assurances, assurance"])
C.eU0=new B.al(["savings","\xc9pargne",100,"\xe9pargne, \xe9conomies, investissements, placements"])
C.eVq=new B.al(["income","Salaire",1800,"salaire, paie, revenus, revenu, rentr\xe9es"])
C.eWm=new B.al(["post","Poste",8,"poste, courrier, envois"])
C.eUN=new B.al(["gov","Imp\xf4ts",40,"imp\xf4ts, taxes, d\xe9marches, administratif, amendes"])
C.dsL=w([C.eVi,C.eVc,C.eUF,C.eWw,C.eUU,C.eX5,C.eUj,C.eUg,C.eV7,C.eV8,C.eVw,C.eVX,C.eUk,C.eU1,C.eUD,C.eU2,C.eWr,C.eTJ,C.eVp,C.eWX,C.eWa,C.eVx,C.eVQ,C.eXf,C.eWI,C.eW7,C.eTE,C.eV_,C.eVa,C.eWA,C.eWP,C.eVe,C.eVZ,C.eWF,C.eX_,C.eTw,C.eUt,C.eTI,C.eVI,C.eWz,C.eTt,C.eVC,C.eVW,C.eU0,C.eVq,C.eWm,C.eUN],B.a3("G<+(j,j,u,j)>"))
C.dWL={"les deux tiers":0,"deux tiers":1,"les trois quarts":2,"trois quarts":3,"l'autre moiti\xe9":4,"la moiti\xe9":5,"moiti\xe9":6,"un tiers":7,"le tiers":8,"un quart":9,"le quart":10}
C.dNF=new B.Y(C.dWL,[1.5,1.5,1.3333333333333333,1.3333333333333333,2,2,2,3,3,4,4],B.a3("Y<j,eu>"))
C.dXA={dizaine:0,douzaine:1,quinzaine:2,vingtaine:3,trentaine:4,quarantaine:5,cinquantaine:6,soixantaine:7,centaine:8}
C.Xv=new B.Y(C.dXA,["10","12","15","20","30","40","50","60","100"],x.w)
C.dWS={but:0,metro:1,match:2,casa:3,trafic:4,okay:5,boulanger:6}
C.Xz=new B.Y(C.dWS,["but_shop","metro_super","match_super","casa_shop","trafic_shop","okay_super","boulanger_shop"],x.w)
C.dTn={"chaque trimestre|tous les trimestres|trimestriel(?:le|lement)?|(?:une fois )?par trimestre":0,"chaque semestre|tous les semestres|semestriel(?:le|lement)?|(?:2|deux) fois par an":1,"(?:aux|toutes les|a toutes les|chaque|par) (?:2|deux) semaines|bimensuel(?:le|lement)?|une semaine sur (?:2|deux)|(?:2|deux) fois par mois":2,"bimestriel(?:le|lement)?|un mois sur (?:2|deux)":3,"(?:(?:une fois )?(?:chaque mois|tous les mois|par mois|au mois)|mensuel(?:le|lement|s|les)?|mensualite)":4,"(?:une fois )?(?:chaque semaine|toutes les semaines|par semaine)|hebdomadaire(?:ment)?|a la semaine":5,"(?:aux|a tous les) (?:4|quatre) semaines":6,"chaque jour|tous les jours|quotidien(?:ne|nement)?|par jour":7,"(?:(?:une fois )?(?:chaque annee|tous les ans|toutes les annees|par an(?:nee)?|a annee)|annuel(?:le|lement)?)":8,"(?:c est |comme |en )?(?:un |une )?(?:depense|paiement|operation|charge|prelevement|frais) (?:fixe|recurrente?|reguliere?|automatique)|(?:c est |comme |en )(?:un )?recurrent|recurrente?":9}
C.etg=new B.b(E.aP,4)
C.dOw=new B.Y(C.dTn,[H.lb,H.lc,H.la,I.rb,H.ff,H.l9,C.etg,H.l8,H.ld,H.ff],B.a3("Y<j,+(ea,m)>"))
C.dSS={janvier:0,fevrier:1,mars:2,avril:3,mai:4,juin:5,juillet:6,aout:7,septembre:8,octobre:9,novembre:10,decembre:11}
C.kR=new B.Y(C.dSS,[1,2,3,4,5,6,7,8,9,10,11,12],x.I)
C.dWc={vingt:0,vingts:1,trente:2,quarante:3,cinquante:4,soixante:5,septante:6,huitante:7,octante:8,nonante:9}
C.XF=new B.Y(C.dWc,[20,20,30,40,50,60,70,80,80,90],x.I)
C.e_4={lundi:0,mardi:1,mercredi:2,jeudi:3,vendredi:4,samedi:5,dimanche:6}
C.qJ=new B.Y(C.e_4,[1,2,3,4,5,6,7],x.I)
C.dZN={deux:0,trois:1,quatre:2,cinq:3,six:4,sept:5,huit:6,neuf:7,dix:8}
C.dQH=new B.Y(C.dZN,[2,3,4,5,6,7,8,9,10],x.I)
C.dYf={"premiere?":0,"(?:deuxieme|seconde?)":1,troisieme:2,quatrieme:3,"derniere?":4,"(?:avant ?-?dernier|precedent|precedente|autre|avant derniere)":5,"(?:du|au) milieu":6,"plus (?:chere?|grosse?|grande?|elevee?)":7,"(?:moins chere?|plus petite?|plus basse?)":8}
C.dQN=new B.Y(C.dYf,[D.tm,D.tn,D.to,D.tp,D.tq,D.lr,D.tr,D.ts,D.tt],B.a3("Y<j,kJ>"))
C.dYk={"ma\xefs":0,"p\xe2t\xe9":1,"p\xe2t\xe9s":2,"o\xf9":3,"l\xe0":4,"d\xfb":5,"retir\xe9":6,"retir\xe9s":7,"retir\xe9e":8,"chang\xe9":9,"pass\xe9":10,"not\xe9":11,"r\xe9gl\xe9":12,"r\xe9gl\xe9e":13,"\xe9pargn\xe9":14,"avanc\xe9":15,"laiss\xe9":16,"laiss\xe9e":17,"compt\xe9":18,"recharg\xe9":19,"plac\xe9":20,"visit\xe9":21,"f\xeat\xe9":22,oranges:23,actions:24}
C.dRp=new B.Y(C.dYk,["mais_","pate_","pate_","ou_","la_","du","retire_v","retire_v","retire_v","change_v","passe_v","note_v","regle_v","regle_v","epargne_v","avance_v","laisse_v","laisse_v","compte_v","recharge_v","place_v","visite_v","fete_v","orange_fruits","actions_bourse"],x.w)
C.dY1={zero:0,un:1,une:2,deux:3,trois:4,quatre:5,cinq:6,six:7,sept:8,huit:9,neuf:10,dix:11,onze:12,douze:13,treize:14,quatorze:15,quinze:16,seize:17}
C.A7=new B.Y(C.dY1,[0,1,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],x.I)
C.dTN={mon:0,ma:1,mes:2,et:3,le:4,la:5}
C.f_K=new B.a0(C.dTN,6,B.a3("a0<j>"))})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fhl","e4h",()=>{var v="m'a rembours\xe9",u="remboursement "
return B.d([F.aV("^\\W*(?:(?:et|aussi|puis|ah|ensuite) )*j'ai (?:gagn\xe9|vendu|rendu|renvoy\xe9) [^\\d,\u20ac$]*?(?:mais|et|puis) (?:j'ai )?(?:pay\xe9|achet\xe9|pris) (?!{s})",""),F.aV("remboursement (?:du|de mon|d'un) (?:pr\xeat|cr\xe9dit)","pr\xeat"),F.aV("(?:pour )?(?:f\xeater|c\xe9l\xe9brer|arroser) (?:(?:la|une) vente|(?:que )?j'ai (?:vendu|gagn\xe9|touch\xe9))[^\\d,\u20ac$]*",""),F.aV("(?:parce que|car|comme|vu que) j'ai (?:rendu|renvoy\xe9|retourn\xe9) (?:l'autre|(?:les|le|la) (?:autres?|vieux|vieille|premi(?:er|\xe8re)s?|ancienn?e?s?))",""),F.aV("(?:j'ai )?(?:gagn\xe9|pris) (?:du |des )(?:poids|kilos|muscles?|temps)(?: (?:donc|alors|du coup))?",""),F.aV("(?:pour )?(?:f\xeater|c\xe9l\xe9brer|arroser) (?:ma |mon |la |le |une |un )(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))?",""),F.aV("avec (?:l'argent (?:de |du |des )?)?(?:ma |mon |la |le |les |mes )?(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))?",""),F.aV("(?:j'ai )?(?:d\xe9pens\xe9|claqu\xe9|utilis\xe9) (?:ma |mon |la |le |les |mes )(?:prime|bonus|treizi\xe8me mois|salaire|paie|paye|remboursement|pourboires|gains?|augmentation|promotion)(?: (?:du|de la|des|de|d') ?(?:travail|boulot|patron|no\xebl|imp\xf4ts|fin d'ann\xe9e))? (?:pour|dans|en)","d\xe9pens\xe9"),F.aV("imp\xf4ts? sur (?:le|les) revenus?","imp\xf4ts"),F.aV("pour (?:bien )?(?:n\xe9gocier|demander) (?:son|mon|un|une) (?:salaire|augmentation)",""),F.aV("pour gagner (?:de l'argent|plus|sa vie)",""),F.aV("sans int\xe9r\xeats?",""),F.aV("(?:\xe9taient|\xe9tait|c'\xe9tait|sont) (?:d\xe9j\xe0 |tout |toutes |tous )*(?:vendue?s?|complet|\xe9puis\xe9e?s?)(?: (?:alors|donc|du coup))?",""),F.aV("commission (?:de l'|d'|de |du )?(?:agence|agent|courtier)(?: immobili(?:\xe8re|er))?","loyer agence"),F.aV("assurance (?:annulation|remboursement|retour)","assurance"),F.aV("(?:frais|port|co\xfbts?) (?:de|du|pour le) (?:retour|renvoi)","frais de port"),F.aV("(?:j'ai |on a )?(?:re\xe7u|r\xe9cup\xe9r\xe9) (?:ma commande|mon colis|la commande|le colis|une facture|la facture|ma facture)(?: (?:de|d'|chez|du))?",""),F.aV("(?:j'ai |on a |nous avons )?(?:rendu|ramen\xe9|rapport\xe9) (?:la |le |les |des |ma |mes )((?:(?:voiture|camionnette|scooter|v\xe9lo|trottinette) (?:de location|lou\xe9e?)|livres? (?:\xe0|de) la biblioth\xe8que)),?(?: et)?(?: (?:j'ai |on a )?(?:pay\xe9|r\xe9gl\xe9))?(?= {s}| {w} {s})","$1"),F.aV("(?:(?:mais|et|que) )?(?:{w} )?(?:me|m'|va me|doit me|doit encore me) ?(?:l[ea]s? )?(?:remboursera|remboursera|rendra|paiera|rembourser|rendre)(?: (?:\xe7a|plus tard|demain|bient\xf4t))?(?![\\s,]*(?:{s}|(?:la|sa|une) (?:moiti\xe9|part)|un tiers))",""),F.aV("(?:(?:mais|et) )?(?:pas encore|jamais|toujours pas) (?:\xe9t\xe9 )?(?:rembours\xe9e?s?|rendue?s?|re\xe7ue?s?|pay\xe9e?s?|vendue?s?)",""),F.aV("(?:mais |et )?(?:ils |on )?ne? ?m'?(?:a|ont) (?:pas|toujours pas|jamais) (?:rembours\xe9e?s?|rendu)",""),F.aV("(?:parce qu'|car )(?:ils?|on|elle) (?:m' ?)?(?:ont|a|avaient|avait) (?:d\xe9bit\xe9|factur\xe9|pr\xe9lev\xe9|compt\xe9|pay\xe9) (?:deux fois|en double|en trop|trop)",""),F.aV("vide-greniers?","brocante"),F.aV("(?:mon |ma )patronn?e? (?=m'a )","mon chef "),F.aV("m'a (?:donn\xe9|vers\xe9|fil\xe9) ({s}) de prime","m'a donn\xe9 $1 de bonus"),F.aV("consigne (?:des )?bouteilles","bouteilles"),F.aV("(?:subvention|aide) (?:de la|du|de l') ?(?:mairie|gouvernement|\xe9tat|r\xe9gion|commune|d\xe9partement)","allocation"),F.aV("(caution|consigne) (?:rendue|r\xe9cup\xe9r\xe9e|rembours\xe9e)","on m'a rendu la $1"),F.aV("m'(?:a|ont) (?:indemnis\xe9e?|d\xe9dommag\xe9e?)(?: de)?",v),F.aV("je me suis fait ({s}) (?:en |avec )?","gagn\xe9 $1 "),F.aV("m'a (?:re)?cr\xe9dit\xe9(?: de)?",v),F.aV("solde de tout compte","prime"),F.aV("retour (?=(?:amazon|zalando|zara|shein|asos|ikea|d\xe9cathlon|fnac|h&m|vinted|cdiscount|la redoute))",u),F.aV("(?:j'ai |on a )?(?:emprunt\xe9|emprunt\xe9s) ({s}) \xe0 ((?:mon |ma |mes )?{w})","$2 m'a donn\xe9 $1"),F.aV("(?:j'ai )?(?:eu|re\xe7u|touch\xe9|fait) ({s}) (?:de|en) pourboires?","gagn\xe9 $1"),F.aV("(?:j'ai )?(?:gard\xe9|babysitt\xe9) (?:les|des) enfants(?: (?:de|du|des|d') ?{w})?,?(?: et)? (?:j'ai )?(?:eu|re\xe7u|touch\xe9|gagn\xe9)","gagn\xe9"),F.aV("(?<!\\d.*)(?:(?:et|donc|alors) )?je (?:l'|les )(?:ai )?(?:rendue?s?|renvoy\xe9e?s?|retourn\xe9e?s?|ramen\xe9e?s?|rapport\xe9e?s?)(?=[\\s,]+{s}\\W*$)"," remboursement "),F.aV("^\\W*(?:un )?avoir (?:de )?(?={s}\\W*$)",u),F.aV("avoir (?=(?:d'|de |du |chez )?(?:edf|engie|orange|sfr|free|bouygues|zara|ikea|amazon|fnac|d\xe9cathlon|veolia))",u),F.aV("(?:j'ai |on a )?sous-lou(?:\xe9|er|e)","vendu"),F.aV("{w} m'a (?:rachet\xe9|achet\xe9) (?:le|la|les|mon|ma|mes) ({t})(?: (?:pour|\xe0))? (?={s})","vendu $1 "),F.aV("(?:j'ai |on a )?(?:r\xe9cup\xe9r\xe9|eu) (?:la|ma|notre) caution","on m'a rendu la caution"),F.aV("(?:j'ai |on a )?(?:renvoy\xe9|retourn\xe9|rapport\xe9|ramen\xe9) (?=(?:un|une|le|la|les|des|mon|ma|mes) )","j'ai rendu ")],B.a3("G<+(d_,j(e0))>"))})
w($,"fho","e4j",()=>F.cPH("ramen\xe9|rendu|renvoy\xe9|retourn\xe9|rapport\xe9|remboursement|rembours\xe9e?|vendue?s?|vente|r\xe9cup\xe9r\xe9","(?:frais de )?(?:port|livraison|dossier|envoi|m\xe9nage|nettoyage|retour)|frais|commission|r\xe9parations?|d\xe9g\xe2ts","moins|ils ont gard\xe9|ont gard\xe9|m'ont (?:retenu|pris|factur\xe9)|en d\xe9duisant|apr\xe8s","pas|jamais|encore|vais|veux","de|du|des|d|pour|la|le|les|en|un|une|et|mais|sur|que|vinted|leboncoin|ebay|pay\xe9|j'ai|euros"))
w($,"f8O","d0G",()=>{var v=C.kR.gck()
return"("+v.ac(v,"|")+")"})
w($,"exy","ds5",()=>A.e8Q())
w($,"fhr","e4m",()=>F.bmn("on m'a (?:rembours\xe9|rendu|vers\xe9)|mutuelle|s\xe9cu|assurances?|efface|supprime|enl\xe8ve|annule|change|corrige|pardon|je veux dire|une? autre|en fait|finalement non|chaque (?:mois|semaine|jour)|par (?:mois|semaine|jour|an)|tous les|toutes les|mensuel(?:le)?|salaire|prime|vendue?s?|revendue?s?|je (?:l'|les )ai (?:rendue?s?|renvoy\xe9e?s?)|j'ai rendu|gagn\xe9|gratuite?s?|offerte?s?|anniversaire|no\xebl|la prochaine fois|(?:m\xe8re|p\xe8re|parents|maman|papa|mamie|papi|papy|grand-?m\xe8re|grand-?p\xe8re|tante|oncle|patron|chef|employeur) (?:m'a|m'ont|me) (?:donn\xe9|fil\xe9|donne|donnent|vir\xe9)","centimes?|cents?|sous",C.dQH,C.cOn,"euros?|balles|francs?|dollars?|piastres?","(\\d+)\\s*(?:\u20ac|euros?|francs?|dollars?|piastres?)\\s+(?:et\\s+)?(\\d\\d)(?!\\s*(?:%|pour|euros?|francs?|dollars?|piastres?|\u20ac|de(?![a-z\xe0-\xff])|d'|avec|par))","aussi|ensuite|puis|alors|ah|euh|et|mais|donc|alors|puis|en|avec|de|du|des|pour|\xe0|au|entre|que|un|une|le|la|les",C.dNF,"(?:c'|\xe7a )?(?:\xe9tait|\xe9taient|est|sont|a co\xfbt\xe9|ont co\xfbt\xe9|fait|faisait)","(?!(?:moi|je|j'ai|me|on|nous|il|elle|ils|elles|\xe7a|que|qui|et|a|ai|ont|pas|ne|non|chacun|addition|l'addition|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|part|c'est|c'\xe9tait|au|en)(?![a-z\xe0-\xff]))(?:(?:mon|ma|mes|le|la|les|un|une) )?[a-z\xe0-\xff\u0153-]+(?: de (?:classe|travail|bureau))?"))
w($,"f6d","dVS",()=>A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:m\xe8re|p\xe8re|maman|papa|mamie|papi|papy|m\xe9m\xe9|p\xe9p\xe9|grand-?m\xe8re|grand-?p\xe8re|tante|oncle|marraine|parrain)\\s+(?:m'a|me)\\s+donn\xe9?e?(?![a-z\xe0-\xff\u0153])"))
w($,"fhq","e4l",()=>A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:avec|moins|et|mais|j'avais|j'ai\\s+eu|il\\s+y\\s+avait|c'\xe9tait|\xe0|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:une?\\s+|la\\s+)?(?:(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)\\s+(?:de\\s+)?)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)(?:\\s+(?:de\\s+)?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne|moins))?(?!\\s+de\\s+pourboire)"))
w($,"fhp","e4k",()=>A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:et|plus|avec|j'ai\\s+laiss\xe9|on\\s+a\\s+laiss\xe9|ajoute|rajoute)\\s+)*(?:un\\s+|les\\s+)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+de\\s+pourboire(?:\\s+en\\s+plus)?(?![a-z\xe0-\xff\u0153])"))
w($,"fht","e4o",()=>B.d([new B.b(A.dT("^\\W*(?:(?:et|mais|finalement)\\s+)*(?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:\xe0|de)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:je\\s+(?:le|la|les)\\s+(?:rends|renvoie|retourne|ram\xe8ne)|je\\s+l'ai\\s+rendue?|je\\s+les\\s+ai\\s+rendue?s)(?=\\W*$)"),new A.cKn()),new B.b(A.dT("^\\W*(?:(?:finalement|en\\s+fait|mais)[\\s,]+)+(?:((?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+)\\s+non|(?:non\\s+)?pas\\s+((?:le\\s+|la\\s+|les\\s+|l')[a-z\xe0-\xff\u0153&'\u2019-]+))(?=\\W*$)"),new A.cKo()),new B.b(A.dT("(?<=mutuelle|s\xe9cu|assurance)\\s+(?:me\\s+)?(?:prend|couvre|paie)(?=\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))"),new A.cKp()),new B.b(A.dT("j'ai\\s+donn\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:gardez|j'ai\\s+laiss\xe9)\\s+la\\s+monnaie"),new A.cKA()),new B.b(A.dT("^\\W*(?:on\\s+a\\s+|j'ai\\s+)?arrondi\\s+\xe0\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKL()),new B.b(A.dT("(?<=\\d(?:\\s+euros?)?)[\\s,]+(?:la\\s+)?moiti\xe9\\s+(?:du|de\\s+la|des)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:est|sont|\xe9tait|\xe9taient)(?![a-z\xe0-\xff\u0153])\\D*$"),new A.cKW()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:(?:\xe0\\s+)?moins\\s+|(?:une\\s+|la\\s+)?(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne)\\s+(?:de\\s+)?|sold\xe9e?s?\\s+\xe0\\s+(?:moins\\s+)?|-\\s*)(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)(?:\\s+de\\s+(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne))?"),new A.cL4()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+(?:de\\s+(?:r\xe9duction|r\xe9duc|remise|rabais|ristourne|moins)|en\\s+moins)(?![a-z\xe0-\xff\u0153])"),new A.cL5()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:\xe0\\s+)?(?:la\\s+)?moiti\xe9\\s+prix(?![a-z\xe0-\xff\u0153])"),new A.cL6()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:un\\s+|une\\s+|le\\s+|la\\s+|ma\\s+|mon\\s+)?(?:bon(?:\\s+d'achat|\\s+de\\s+r\xe9duction)?|carte\\s+cadeau|ch\xe8que\\s+cadeau|coupon|r\xe9duction|remise|rabais|ristourne)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cL7()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:moins\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+(?:de\\s+(?:r\xe9duction|remise|rabais|ristourne|bon|bons)|en\\s+bons?(?:\\s+d'achat)?|avec\\s+(?:le|un|mon)\\s+(?:bon|coupon))(?![a-z\xe0-\xff\u0153])"),new A.cL8()),new B.b(A.dT("^\\W*(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:un\\s+|une\\s+|le\\s+|la\\s+)?(?:bon(?:\\s+d'achat|\\s+de\\s+r\xe9duction)|ch\xe8que\\s+cadeau|coupon|r\xe9duction|remise|rabais|ristourne)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKq()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+)?(?:au\\s+lieu\\s+de|avant\\s+c'\xe9tait|\xe7a\\s+co\xfbtait|\xe7a\\s+valait)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=(?:\\s+chez\\s+[a-z\xe0-\xff\u0153&'\u2019-]+)?\\W*$)"),new A.cKr()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+)?(?:je\\s+l'ai\\s+(?:eue?|pay\xe9e?)|sold\xe9e?s?|baiss\xe9e?s?|r\xe9duite?s?|en\\s+(?:promo|solde)s?)\\s+(?:\xe0\\s+|pour\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKs()),new B.b(A.dT("(?:avec\\s+|donn\xe9\\s+)?un\\s+billet\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:et\\s+)?(?:(?:il|elle|on|ils|elles)\\s+)?m'(?:a|ont)\\s+rendu\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKt()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?j'ai\\s+donn\xe9\\s+(?:un\\s+billet\\s+de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?:[\\s,]+(?:et\\s+)?(?:il|elle|on|ils)\\s+m'(?:a|ont)\\s+rendu\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))?(?=\\W*$)"),new A.cKu()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:mais\\s+|et\\s+)+(?:mon\\s+|ma\\s+|un\\s+)?([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:m'a\\s+(?:d\xe9j\xe0\\s+)?(?:rendu|rembours\xe9|donn\xe9|vir\xe9|pay\xe9)|me\\s+(?:rend|rembourse|donne|doit|vire))\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKv()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:(?:mais|et|dont|moi)\\s+)*(?:ma\\s+part\\s+(?:(?:c'est|c'\xe9tait|est|\xe9tait|fait|faisait)\\s+(?:de\\s+)?)?|(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:mis|pay\xe9|mets|paie|paye)\\s+(?:que|seulement|juste)\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKw()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:pour|\xe0)\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:mais\\s+|et\\s+)?(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:pay\xe9|paie|paye|r\xe9gl\xe9)\\s+(?:seulement\\s+|juste\\s+|que\\s+)?(?:ma\\s+(?:place|part)|la\\s+mienne)(?=\\W*$)"),new A.cKx()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:mais\\s+|et\\s+)?(?:j'ai|je)\\s+(?:n'ai\\s+)?(?:pay\xe9|paie|paye|r\xe9gl\xe9)\\s+(?:seulement\\s+|juste\\s+|que\\s+)(?:ma\\s+(?:place|part)|la\\s+mienne)(?=\\W*$)"),new A.cKy()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:\xe0\\s+|on\\s+(?:a\\s+)?)?(?:divis(?:er|\xe9e?s?|e)|partag(?:er|\xe9e?s?|e))\\s+(?:en|par|entre|\xe0)\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)(?:\\s+personnes)?(?=\\W*$)"),new A.cKz()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:(?:que\\s+)?(?:j'ai|on\\s+a|je|on)\\s+)?(?:partag\xe9e?s?|partage|divis\xe9e?s?|divise)\\s+(?:\xe7a\\s+|tout\\s+)?avec\\s+(?:mes\\s+|les\\s+)?(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+"),new A.cKB()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+|et\\s+)?avec\\s+(?:le\\s+)?pourboire\\s+(?:\xe7a\\s+fait\\s+|c'est\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKC()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+)?moiti\xe9\\s+(?:c'est\\s+|est\\s+)?(?:pour|\xe0)\\s+(?!moi)(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+(?=\\W*$)"),new A.cKD()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)?note\\s+(?:du|de\\s+la)\\s+(?=(?:resto|restaurant|bar|caf\xe9|bistrot)(?![a-z\xe0-\xff\u0153]))"),new A.cKE()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)?note(?=\\s+(?:du|de\\s+la|chez)\\s+(?:resto|restaurant|bar|garage|caf\xe9|bistrot|h\xf4tel|dentiste)(?![a-z\xe0-\xff\u0153]))"),new A.cKF()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:la\\s+|une\\s+)note(?=\\s+(?:du|de|d'|des|chez)\\s*[a-z\xe0-\xff])"),new A.cKG()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:en\\s+fait\\s+)?note\\s+aussi(?![a-z\xe0-\xff\u0153])"),new A.cKH()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:chambre|bureau|appartement)\\s+(?:num\xe9ro\\s+)?\\d{1,4}\\s+(?:au|\xe0)\\s+(?:\\S+\\s+)?\xe9tage(?![a-z\xe0-\xff\u0153])"),new A.cKI()),new B.b(A.dT("^\\W*(?:mais\\s+)?(?:(?:il|elle|ils|elles|c')\\s*(?:est|\xe9tait|sont|\xe9taient)\\s+|finalement\\s+)?(?:sold\xe9e?s?|en\\s+(?:promo|solde)s?|baiss\xe9e?s?)\\s+(?:\xe0\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKJ()),new B.b(A.dT("^\\W*(?:mais\\s+|et\\s+)?je\\s+(?:l'|les\\s+)ai\\s+(?:rendue?s?|renvoy\xe9e?s?|retourn\xe9e?s?|ramen\xe9e?s?)[\\s,]+(?:et\\s+)?(?:rembours\xe9e?s?|on\\s+m'a\\s+(?:tout\\s+)?rembours\xe9)(?=\\W*$)"),new A.cKK()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:un|le)\\s+(tiers|quart)\\s+(?:c'est\\s+(?:moi|pour\\s+moi)|pour\\s+moi)(?=\\W*$)|(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai\\s+pay\xe9|je\\s+paie|je\\s+paye)\\s+(?:un|le)\\s+(tiers|quart)(?=\\W*$)"),new A.cKM()),new B.b(A.dT("^\\W*(?:et\\s+)?(?:j'ai|on\\s+a)\\s+laiss\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKN()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:mais\\s+|et\\s+|dont\\s+)?(?:mon\\s+|ma\\s+)?(?!(?:on|il|elle|qui|y|j'ai|chacun)(?![a-z\xe0-\xff\u0153]))([a-z\xe0-\xff\u0153&'\u2019-]+)\\s+(?:a\\s+(?:pay\xe9|mis|r\xe9gl\xe9)|paie|paye|met)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKO()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:on\\s+(?:\xe9tait|est)|nous\\s+\xe9tions)\\s+(?:\xe0\\s+)?(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:(?:et\\s+)?chacun\\s+(?:a\\s+pay\xe9\\s+|paie\\s+|paye\\s+)?(?:sa\\s+part|pour\\s+soi)|dessus|\xe0\\s+payer)(?=\\W*$)"),new A.cKP()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:j'ai\\s+)?(?:pay\xe9\\s+)?(?:aussi\\s+)?(?:pour|celui\\s+de|celle\\s+de)\\s+[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+(?:donc|soit|\xe7a\\s+fait)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKQ()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+|mais\\s+)?(?:mon\\s+|ma\\s+)?(?!(?:on|il|elle|qui|j'ai)(?![a-z\xe0-\xff\u0153]))[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:paie|paye|met|a\\s+pay\xe9|a\\s+mis)\\s+(?:la\\s+|l'autre\\s+)?moiti\xe9(?![a-z\xe0-\xff\u0153])"),new A.cKR()),new B.b(A.dT("(?<=\\d(?:\\s+euros?)?)[\\s,]+(?:et\\s+)?(?:(?:j'ai\\s+)?pay\xe9\\s+)?avec\\s+un\\s+billet\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W|$)"),new A.cKS()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+\xe0\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)(?=\\W*$)"),new A.cKT()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)((?:\\s+(?!euro)[a-z\xe0-\xff\u0153&'\u2019-]+){0,4}?)[\\s,]+(?:et\\s+|mais\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:m'a\\s+(?:rendu|rembours\xe9|pay\xe9|donn\xe9)|a\\s+pay\xe9|paie|me\\s+rend)\\s+sa\\s+part[\\s,]+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKU()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?chacun\\s+(?:a\\s+pay\xe9|paie|paye|met|a\\s+mis)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKV()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+pour\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)[\\s,]+(?:mais\\s+|et\\s+)?(?:mon\\s+|ma\\s+)?[a-z\xe0-\xff\u0153&'\u2019-]+\\s+(?:a\\s+pay\xe9|paie|paye)\\s+(?:la\\s+sienne|sa\\s+(?:part|place))(?=\\W*$)"),new A.cKX()),new B.b(A.dT("^\\W*(?:(?:mais|et|puis|alors|avec|il\\s+y\\s+avait|y\\s+avait|j'avais|j'ai\\s+eu|ils\\s+m'ont\\s+fait|on\\s+m'a\\s+fait)\\s+)*(?:des\\s+|mes\\s+)?bons\\s+(?:de\\s+|pour\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cKY()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:(?:et|plus|avec)\\s+)*(?:un\\s+)?(\\d\\d?)\\s*(?:%|pour\\s*cents?|pourcents?)\\s+de\\s+pourboire(?:\\s+en\\s+plus)?(?![a-z\xe0-\xff\u0153])"),new A.cKZ()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:j'ai\\s+)?donn\xe9\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+(?:et\\s+)?(?:(?:il|elle|on|ils)\\s+m'(?:a|ont)\\s+rendu\\s+|(?:j'ai\\s+)?(?:eu|re\xe7u|r\xe9cup\xe9r\xe9)\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)\\s+de\\s+monnaie(?=\\W*$)"),new A.cL_()),new B.b(A.dT("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)[\\s,]+entre\\s+((?:[a-z\xe0-\xff\u0153&'\u2019-]+[\\s,]+){1,6}?)et\\s+moi(?=\\W*$)"),new A.cL0()),new B.b(A.dT("(?<![a-z\xe0-\xff\u0153'\u2019])(?:r\xe9gl\xe9|pay\xe9|facture\\s+d(?:e\\s+)?)\\s*(?:l')?eau(?=[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d))"),new A.cL1()),new B.b(A.dT("(?<=\\d(?:\\s+euros?)?)[\\s,]+pour\\s+(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|[2-9]|1\\d)\\s+(?:mois|jours|semaines)(?=\\W*$)"),new A.cL2()),new B.b(A.dT("^\\W*(?:et\\s+)?moins\\s+(?:un\\s+|le\\s+)?(?:retour|avoir)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cL3())],B.a3("G<+(d_,j(e0))>")))
w($,"f8H","azE",()=>B.c("^(?:euros?|eur|e|balles|dollars?|usd|cad|francs?|chf|piastres?)$",!0,!1,!1))
w($,"f3k","dbv",()=>B.c("^(?:centimes?|cents|cts?)$",!0,!1,!1))
w($,"fds","e18",()=>B.c("(?<=\\d\\s|(?:vingt|trente|quarante|cinquante|soixante|cinq|dix)\\s)sous(?=\\s+(?:de|chez|pour)(?:\\s|$)|\\W*$)",!1,!1,!1))
w($,"fbk","e_d",()=>B.c("([\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,']\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|(?:er|\xe8re|ere|\xe8me|eme|nde?|e|k)(?![\\w\xe0-\xff])|[\xba\xb0])?|[a-z\xe0-\xf6\xf8-\xff\u0153][\\w\xe0-\xf6\xf8-\xff\u0153'&+-]*(?:\\.(?:com|net)(?![\\w]))?|&|[.,;:!?]",!1,!1,!1))
w($,"f3H","dTK",()=>B.c("(?<![a-z\xe0-\xff\u0153\\d_])(?:(?:il est|\xe0|a|vers|jusqu'\xe0|d\xe8s|de|avant|apr\xe8s|pour|depuis)\\s+)?(?:\\d{1,2}\\s?h(?:\\s?\\d\\d)?(?![a-z\xe0-\xff\u0153_])|(?<=(?:\xe0|vers|d\xe8s|avant|apr\xe8s)\\s)\\d{1,2}\\s+heures?\\s+\\d\\d(?!\\s*(?:\u20ac|euros?|[.,]\\d|\\d))|(?:\\d{1,2}|(?:une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|dix-sept|dix-huit|dix-neuf|vingt|vingt et une|vingt-deux|vingt-trois))\\s+heures?(?![a-z\xe0-\xff\u0153_])|(?<=(?:\xe0|vers|d\xe8s|avant|apr\xe8s)\\s)\\d{1,2}:\\d\\d(?!\\d)|(?<=(?:\xe0|a|vers)\\s)(?:midi|minuit)(?![a-z\xe0-\xff\u0153_]))(?:\\s+(?:et|moins)\\s+(?:demie?|quart|le quart|dix|vingt|cinq)(?![a-z\xe0-\xff\u0153_]))?(?:\\s+(?:du matin|du soir|de l'apr\xe8s-midi|pile)(?![a-z\xe0-\xff\u0153_]))?",!1,!1,!1))
w($,"f97","dYa",()=>{var v,u,t,s,r=B.d([],B.a3("G<+(d_,j(e0))>"))
for(v=C.Xv.gck(),v=[new B.b("aujourd['\\s]?hui",new A.cvz()),new B.b("avant[\\s-]hier",new A.cvA()),new B.b("apr\xe8s[\\s-]demain|apres[\\s-]demain",new A.cvL()),new B.b("apr\xe8s[\\s-]?midi|apres[\\s-]?midi|aprem(?![a-z])",new A.cvW()),new B.b("quelqu'un",new A.cw6()),new B.b("(?:five|5)\\s+guys",new A.cwh()),new B.b("(chez|station)\\s+total(?!\\s+(?:de|\\d+[.,]?\\d*\\s+pour))",new A.cws()),new B.b("(?:office|microsoft)\\s+365",new A.cwA()),new B.b("trading\\s+212",new A.cwB()),new B.b("optic(?:al)?\\s+2\\s?000",new A.cwC()),new B.b("sport\\s+2\\s?000",new A.cvB()),new B.b("auto\\s?5(?![\\d.,])",new A.cvC()),new B.b("d'(?=\\d)",new A.cvD()),new B.b("(?:une\\s+(?:petite\\s+|bonne\\s+)?)?("+v.ac(v,"|")+")(?:\\s+(?:de\\s+|d')?(?=euros|balles|francs|dollars|jours)|(?=\\s+(?:chez|\xe0|au|en|pour)\\s|\\s*$))",new A.cvE()),new B.b("\xe0\\s+peu\\s+pr\xe8s|plus\\s+ou\\s+moins|et\\s+quelques|et\\s+des\\s+poussi\xe8res|un\\s+peu\\s+(?:plus|moins)\\s+de|plus\\s+de(?=\\s+\\d)|dans\\s+les(?=\\s+\\d+\\s*(?:\u20ac|euros))|ou\\s+quelque\\s+chose\\s+comme\\s+\xe7a|quelque\\s+chose\\s+comme(?:\\s+\xe7a)?|au\\s+moins|je\\s+pense\\s+que|je\\s+crois\\s+que|en\\s+soir\xe9e",new A.cvF()),new B.b("(?:(?:un|une|\\d+|deux|trois)\\s+)?(?:demi[\\s-])?(?:kilos?|litres?)(?:\\s+et\\s+(?:demie?|quart))?(?:\\s+(?:de\\s+|d'))?(?=\\S)|(?:une\\s+)?demi[\\s-](?:livre|douzaine)\\s+(?:de\\s+|d')|trois\\s+quarts\\s+de\\s+",new A.cvG()),new B.b("(?:une|deux|trois|\\d)\\s+paires?\\s+de",new A.cvH()),new B.b("(?<=\\d(?:\\s?\u20ac|\\s+euros?)\\s+)euh+\\s+(?=\\d\\d(?!\\d))",new A.cvI()),new B.b("trois\\s+fois\\s+rien|du\\s+coup",new A.cvJ()),new B.b("moiti\xe9[\\s-]moiti\xe9|fifty[\\s-]fifty|50[\\s/-]50",new A.cvK()),new B.b("(?:un\\s+)?demi[\\s-]euros?(?![a-z])",new A.cvM()),new B.b("(?:une?\\s+(?:r\xe9duction|remise|rabais)\\s+de\\s+|avec\\s+|moins\\s+)?\\d+\\s*(?:%|pour\\s?cents?)(?:\\s+de\\s+(?:r\xe9duction|remise|rabais|pourboire))?",new A.cvN()),new B.b("(?:pour|\xe0)\\s+(?:(?:deux|trois|quatre|cinq|six)(?=\\s*,\\s*\\d|\\s+(?:(?:pour|\xe0)\\s+)?\\d)|\\d(?=\\s*,\\s+\\d|\\s+(?:pour\\s+)?\\d+(?:[.,]\\d+)?\\s*(?:\u20ac|euros?)))",new A.cvO()),new B.b("(?<=\\d(?:\\s*(?:\u20ac|euros?|francs?|dollars?))?\\s)(?:pour|\xe0)\\s+(?:deux|trois|quatre|cinq|six)(?=\\W*$)",new A.cvP()),new B.b("(?:tout\\s+\xe0\\s+l'heure|\xe0\\s+l'instant)",new A.cvQ()),new B.b("bio\\s+c[\\s\\W]+bon",new A.cvR()),new B.b("primes?\\s+(?:d'assurance\\s+)?(?=(?:assura|css|helsana|swica|visana|sanitas|concordia|groupe\\s+mutuel|kpt|atupri)(?![a-z]))",new A.cvS()),new B.b("(?<=(?:d\xe9jeuner|d\xeener|brunch|dejeuner|diner)\\s+chez\\s+)cora",new A.cvT()),new B.b("(?<=chez\\s+)tim(?:'?s)?(?!\\s+hortons|[a-z])",new A.cvU()),new B.b("(?<!tant\\s)pis(?=\\s)",new A.cvV()),new B.b("(?:un\\s+)?quat'?\\s?sous",new A.cvX()),new B.b("(?:h|c)\\s+et\\s+(?:m|a)(?=\\W|$)",new A.cvY())],u=v.length,t=0;t<u;++t){s=v[t]
r.push(new B.b(B.c("(?<![a-z\xe0-\xff\u0153\\d_])(?:"+s.a+")",!1,!1,!1),s.b))}return r})
w($,"fdw","e1c",()=>B.c("(?<=(?:l\xe0|la))-(?=(?:dedans|dessus|bas)(?![a-z\xe0-\xff\u0153_]))|(?<=(?<![a-z\xe0-\xff\u0153\\d_])(?:[a-z\xe0-\xff]+-)*[a-z\xe0-\xff]+)-(?=(?:le|la|les|moi|toi|lui|leur|y|en|nous|vous|tu|il|on|je|ce|ci|l\xe0|t|un|et)(?![a-z\xe0-\xff\u0153_]))|(?<=(?:vingts?|trente|quarante|cinquante|soixante|septante|huitante|nonante|quatre|dix|cent|cents|mille|deux|trois|cinq|six|sept|huit|neuf|et|onze|douze|treize|quatorze|quinze|seize))-(?=(?:vingts?|dix|cents?|mille|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|onze|douze|treize|quatorze|quinze|seize|et)(?![a-z\xe0-\xff]))",!1,!1,!1))
w($,"f4V","dUP",()=>B.c("(?<![a-z\xe0-\xff\u0153\\d_])(j|c|n|s|m|t|qu|jusqu|lorsqu|puisqu|presqu)'(?=[a-z\xe0-\xff])",!1,!1,!1))
w($,"fff","e2M",()=>B.c("^(?:personnes|amis|minutes|heures|jours|semaines|mois|ans|percent|janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre|plus|moins)$",!0,!1,!1))
w($,"f2k","dSv",()=>{var v,u,t,s=B.D(x.N,B.a3("uk"))
for(v=0;v<47;++v){u=C.dsL[v].a
t=u[0]
s.l(0,t,A.eiz(t,u[1],u[2],u[3]))}return s})
w($,"fhn","Nv",()=>{var v="moto|scooter",u=$.dSv(),t=A.dmz("eat =3: caf\xe9, caf\xe9s, petit caf\xe9, caf\xe9-croissant, caf\xe9 croissant, caf\xe9 cr\xe8me, tartine, tartines, viennois, caf\xe9 viennois, renvers\xe9, caf\xe9 au lait, caf\xe9 allong\xe9, caf\xe9 gourmand, expresso, espresso, noisette, cappuccino, latte, d\xe9ca, d\xe9caf\xe9in\xe9, th\xe9, th\xe9s, th\xe9 \xe0 la menthe, infusion, tisane, matcha, chai, chocolat chaud, chocolats chauds, glace, glaces, cornet de glace, sorbet, granit\xe9, milkshake, smoothie, bubble tea, gaufre, gaufres, cr\xeape, cr\xeapes, galette, churros, beignet, donut, donuts, muffin, cookie, go\xfbter, go\xfbters, petit-d\xe9jeuner, petit-d\xe9j, petits-d\xe9jeuners, ptit-d\xe9j, d\xe9j, en-cas, panini, paninis, croque-monsieur, croque-madame, quiche, part de quiche, part de pizza, viennoiserie, viennoiseries, pain au chocolat, pains au chocolat, chocolatine, chocolatines, croissant, croissants\neat =5: bi\xe8re, bi\xe8res, petite bi\xe8re, pinte, pintes, demi, demis, verre de vin, verres de vin, verre de rouge, verre de blanc, ballon de rouge, verre, verres, boire un coup, bu un coup, soda, diabolo, pastis, ricard, kir, spritz, panach\xe9, shot, shots, cidre au bar, boisson, boissons, consommation, conso, consos, ristrette, ristretto, ballon, ballons, liqueur douce, d\xe9ci de blanc\nfun eat =12: cocktail, cocktails, mojito, mojitos, gin tonic, gin to, tourn\xe9e, tourn\xe9e de bi\xe8res, planche, planche ap\xe9ro, planche mixte, tapas, digestif, digestifs, verr\xe9e, verr\xe9es, ap\xe9ro d\xeenatoire, cinq \xe0 sept\neat =13: menu, menus, menu du jour, plat du jour, formule, formule midi, formule du midi, sandwich, sandwichs, sandwiches, sandwich jambon beurre, jambon beurre, burger, burgers, hamburger, hamburgers, cheeseburger, pizza, pizzas, kebab, kebabs, grec, d\xfcr\xfcm, falafel, shawarma, burrito, tacos, taco, nachos, hot-dog, hot-dogs, ramen, ramens, sushi, sushis, maki, makis, pok\xe9 bowl, poke bowl, pok\xe9, nouilles saut\xe9es, curry, bo bun, bobun, pho, nems, couscous, tajine, paella, moules frites, steak frites, frites, barquette de frites, cornet de frites, poulet r\xf4ti, fast-food, food truck, raclette au resto, fondue, tartare, bavette, brunch, brunchs, poutine, salade c\xe9sar, fish and chips, repas de midi, repas du midi, casse-cro\xfbte, mitraillette, dagobert, fricadelle, pistolet garni, gu\xe9dille, sous-marin, sous-marins, frites et burger\neat =20: planche mixte, planche ap\xe9ro, planche de charcuterie, pique-nique, pique-niques\neat =25: addition, l'addition, d\xe9jeuner, d\xe9jeuners, d\xe9jeun\xe9, d\xeener, d\xeeners, d\xeen\xe9, souper, soupers, soup\xe9, repas, resto, restos, restaurant, restaurants, restau, restaus, manger, mang\xe9, manger dehors, bouffer, bouff\xe9, midi au resto, resto du midi, repas de famille, repas d'entreprise, repas de no\xebl au resto, livraison de repas, repas livr\xe9, plat \xe0 emporter, plats \xe0 emporter, \xe0 emporter, traiteur, traiteur chinois, buffet, buffet \xe0 volont\xe9, cr\xeaperie, pizzeria, brasserie, bistrot, bistro, italien, chinois, japonais, mexicain, indien, tha\xef, tha\xeflandais, libanais, vietnamien, marocain, cor\xe9en, grill, r\xf4tisserie, bouillon\neat =7: caf\xe9t\xe9ria, caf\xe8t, bar, bars, pub, pubs, troquet, buvette, cantine, cantine du boulot, cantine d'entreprise, self, glacier, salon de th\xe9, guinguette, ap\xe9ro, ap\xe9ros, ap\xe9ritif, afterwork, terrasse, snack, snack-bar, distributeur de boissons, friterie, baraque \xe0 frites\nfood =35: courses, course, faire les courses, courses de la semaine, courses de no\xebl, grosses courses, petites courses, commissions, supermarch\xe9, supermarch\xe9s, hypermarch\xe9, sup\xe9rette, \xe9picerie, \xe9piceries, \xe9picier, \xe9picerie du coin, d\xe9panneur, march\xe9, march\xe9s, halles, alimentation, nourriture, bouffe, provisions, magasin bio, primeur, mara\xeecher, amap, panier de l\xe9gumes, panier bio, drive, commerces, repas de no\xebl, r\xe9veillon\nfood =4: lait, pain, pains, baguette, baguettes, tradition, pain de mie, pain complet, miche, brioche, \u0153ufs, \u0153uf, douzaine d'\u0153ufs, bo\xeete d'\u0153ufs, beurre, margarine, fromage, fromages, fromage r\xe2p\xe9, gruy\xe8re, comt\xe9, camembert, brie, ch\xe8vre, roquefort, mozzarella, parmesan, raclette, yaourt, yaourts, yogourt, cr\xe8me fra\xeeche, cr\xe8me liquide, farine, sucre, sel, poivre, riz, p\xe2te \xe0 tarte, p\xe2te bris\xe9e, p\xe2te feuillet\xe9e, p\xe2te \xe0 pizza, p\xe2tes, spaghettis, coquillettes, nouilles, semoule, quinoa, c\xe9r\xe9ales, flocons d'avoine, granola, muesli, miel, confiture, confitures, compote, compotes, beurre de cacahu\xe8te, nutella, p\xe2te \xe0 tartiner, ketchup, mayonnaise, mayo, moutarde, huile, huile d'olive, vinaigre, \xe9pices, tofu, houmous, conserves, bo\xeete de conserve, haricots, haricots verts, petits pois, lentilles, pois chiches, mais_, ma\xefs en bo\xeete, tomate, tomates, sauce tomate, pommes de terre, patates, oignon, oignons, ail, \xe9chalotes, carottes, concombre, concombres, salade, salades, \xe9pinards, brocoli, champignons, poivrons, avocat, avocats, courgettes, aubergines, poireaux, potiron, chou, chou-fleur, radis, endives, fruit, fruits, l\xe9gume, l\xe9gumes, fruits et l\xe9gumes, pommes, pomme, bananes, banane, orange_fruit, cl\xe9mentines, mandarines, citron, citrons, fraises, framboises, myrtilles, raisin, raisins, melon, past\xe8que, ananas, mangue, mangues, poires, poire, p\xeaches, abricots, cerises, prunes, kiwis, noix, amandes, cacahu\xe8tes, pistaches, fruits secs, coca, coca-cola, pepsi, fanta, ice tea, limonade, jus, jus de fruits, jus d'orange, jus de pomme, eau, eau gazeuse, bouteille d'eau, pack d'eau, packs d'eau, bouteilles d'eau, sirop de menthe, boisson \xe9nergisante, red bull, monster, sachets de th\xe9, caf\xe9 moulu, caf\xe9 en grains, paquet de caf\xe9, capsules de caf\xe9, dosettes, capsules, lait d'avoine, lait d'amande, lait de soja, chocolat, chocolats, tablette de chocolat, bonbon, bonbons, sucreries, chewing-gum, chewing-gums, chips, paquet de chips, popcorn, biscuit, biscuits, g\xe2teaux ap\xe9ro, g\xe2teaux secs, madeleines, barres de c\xe9r\xe9ales, gla\xe7ons, soupe, soupes, olives, thon, sardines, levure, pizza surgel\xe9e, surgel\xe9s, plats pr\xe9par\xe9s, plat pr\xe9par\xe9, tartelette, \xe9clair, \xe9clairs, macarons, chouquettes, tarte aux pommes, papillotes, sirop d'\xe9rable, sp\xe9culoos, pistolet, pistolets, couque, couques, cramique, craquelin, beurre de pinottes, pinottes, petit pain, petits pains, ballon de pain, weggli, chocolat suisse, tablette, melons, liqueurs\nfood =4: bouteilles, bouteilles vides, bouteilles consign\xe9es, canettes vides\nfood =12: jenever, geni\xe8vre, p\xe9k\xe8t, p\xe9ket, fendant, d\xf4le, petite arvine, humagne, lavaux, williamine, abricotine, damassine, absinthe, bouteille de blanc, bouteille de ros\xe9, bouteille de rhum, bouteille de whisky, bouteille de gin, cidre de glace, vin de glace, caisse de bi\xe8res, caisse de bi\xe8re, bac de bi\xe8res, bac de bi\xe8re, casier de bi\xe8res, viande, viandes, b\u0153uf, viande hach\xe9e, steak hach\xe9, steaks hach\xe9s, steak, steaks, veau, agneau, poulet, blancs de poulet, escalopes, porc, r\xf4ti, lardons, bacon, jambon, saucisson, saucissons, saucisse, saucisses, merguez, chipolatas, charcuterie, pate_, foie gras, dinde, canard, magret, saumon, saumon fum\xe9, cabillaud, poisson, poissons, crevettes, moules, hu\xeetres, fruits de mer, vin, vins, bouteille de vin, bouteilles de vin, bouteille de rouge, vin rouge, vin blanc, ros\xe9, champagne, bouteille de champagne, cr\xe9mant, prosecco, cidre, vodka, whisky, gin, rhum, liqueur, alcool, pack de bi\xe8res, packs de bi\xe8res, caviste, boucherie, boucher, poissonnerie, poissonnier, charcutier, fromagerie, fromager, boulangerie, boulangeries, boulanger, boulang\xe8re, p\xe2tisserie, p\xe2tisseries, p\xe2tissier, g\xe2teau, g\xe2teaux, g\xe2teau d'anniversaire, tarte, tartes, b\xfbche, b\xfbche de no\xebl, galette des rois, plateau de fromages\ncare =8: shampoing, shampooing, apr\xe8s-shampoing, masque pour les cheveux, gel douche, gel, savon, savon de marseille, dentifrice, brosse \xe0 dents, brosses \xe0 dents, fil dentaire, bain de bouche, d\xe9odorant, d\xe9o, rasoir, rasoirs, lames de rasoir, mousse \xe0 raser, apr\xe8s-rasage, cr\xe8me, cr\xe8me hydratante, cr\xe8me pour les mains, cr\xe8me visage, cr\xe8me solaire, baume \xe0 l\xe8vres, stick \xe0 l\xe8vres, coton, cotons, cotons-tiges, cotons d\xe9maquillants, tampons, serviettes hygi\xe9niques, protections hygi\xe9niques, mouchoirs, kleenex, lingettes, laque, coloration, \xe9lastiques \xe0 cheveux, brosse \xe0 cheveux, peigne, pince \xe0 \xe9piler, coupe-ongles, lime \xe0 ongles, pr\xe9servatifs, capotes, gel hydroalcoolique, d\xe9maquillant, eau micellaire, produits d'hygi\xe8ne, produits de beaut\xe9, trousse de toilette\ncare =22: maquillage, rouge \xe0 l\xe8vres, mascara, fond de teint, anticernes, vernis, vernis \xe0 ongles, parfum, eau de toilette, eau de cologne, cosm\xe9tiques, s\xe9rum, contour des yeux, lisseur, s\xe8che-cheveux, fer \xe0 lisser, brosse \xe0 dents \xe9lectrique, tondeuse \xe0 barbe, parfumerie\nhair care =25: coiffeur, coiffeuse, salon de coiffure, coupe, coupe de cheveux, couper les cheveux, coupe homme, m\xe8ches, brushing, barbier, taille de barbe, institut de beaut\xe9, esth\xe9ticienne\ncare =35: manucure, p\xe9dicure, ongles, faux ongles, \xe9pilation, soin du visage, massage, massages, spa, hammam, sauna, thalasso, tatouage, piercing, sourcils, extensions de cils\nclothes =32: chemise, chemises, t-shirt, t-shirts, tee-shirt, tee-shirts, polo, chemisier, haut, d\xe9bardeur, pull, pulls, pull-over, sweat, sweats, sweat \xe0 capuche, gilet, veste, vestes, jean, jeans, pantalon, pantalons, short, shorts, bermuda, legging, leggings, jogging, surv\xeat, surv\xeatement, jupe, jupes, robe, robes, robe de mari\xe9e, costume, costard, blazer, manteau, manteaux, doudoune, parka, imperm\xe9able, k-way, cravate, ceinture, \xe9charpe, foulard, gants, bonnet, casquette, chapeau, maillot de bain, maillot, bikini, pyjama, pyjamas, peignoir, uniforme, v\xeatement, v\xeatements, habits, fringues, v\xeatements de sport, d\xe9guisement, smoking, tenue, tenue de sport, combinaison, tuque\nkids clothes =25: v\xeatements de b\xe9b\xe9, v\xeatements b\xe9b\xe9, v\xeatements pour b\xe9b\xe9, v\xeatements pour le b\xe9b\xe9, v\xeatements pour les enfants, body b\xe9b\xe9, bodies, habits pour les enfants\nclothes =12: chaussettes, chaussette, sous-v\xeatements, cale\xe7on, cale\xe7ons, boxers, slip, slips, culotte, culottes, soutien-gorge, lingerie, collant, collants, pressing, couturi\xe8re, retouche, retouches, ourlet, cordonnerie\nclothes jewelry =40: sac \xe0 main, sac, sacs, portefeuille, porte-monnaie, lunettes de soleil, parapluie, sac \xe0 dos, sacoche, cartable, banane sac\nshoes clothes =65: chaussures, chaussure, paire de chaussures, baskets, paire de baskets, paire de tennis, sneakers, bottes, bottines, sandales, talons, escarpins, tongs, chaussons, pantoufles, mocassins, cordonnier, semelles, lacets, chaussures de rando, chaussures de foot, crampons, espadrilles\njewelry clothes gifts =70: montre, collier, boucles d'oreilles, bracelet, bague, bague de fian\xe7ailles, alliance, alliances, bijou, bijoux, bijouterie, broche\ntech =22: chargeur, chargeur de t\xe9l\xe9phone, chargeur de portable, c\xe2ble, c\xe2bles, c\xe2ble usb, c\xe2ble hdmi, adaptateur, batterie externe, cl\xe9 usb, carte m\xe9moire, carte sd, souris, tapis de souris, coque, coque de t\xe9l\xe9phone, coque de portable, \xe9tui, protection d'\xe9cran, verre tremp\xe9, rallonge, multiprise, piles, pile, encre, cartouche d'encre, cartouches d'encre, cartouches, toner, routeur, webcam\ntech =90: \xe9couteurs, casque, casque audio, casque bluetooth, airpods, clavier, enceinte, enceintes, enceinte bluetooth, haut-parleur, disque dur, ssd, \xe9cran, \xe9cran d'ordinateur, moniteur, imprimante, scanner, montre connect\xe9e, liseuse, kindle, alexa, vid\xe9oprojecteur, barre de son, t\xe9l\xe9commande, carte graphique, drone, \xe9cran de t\xe9l\xe9phone, r\xe9paration du t\xe9l\xe9phone, r\xe9paration du portable, r\xe9paration de l'ordinateur, r\xe9paration \xe9cran\ntech =650: ordinateur, ordinateurs, ordinateur portable, ordi, pc, pc portable, macbook, imac, mac, tablette, ipad, iphone, smartphone, t\xe9l\xe9phone neuf, nouveau t\xe9l\xe9phone, nouveau portable, un t\xe9l\xe9phone, un portable, cellulaire, t\xe9l\xe9, t\xe9l\xe9vision, t\xe9l\xe9viseur, tv, appareil photo\ntech gaming =45: manette, manette de jeu, souris gamer\ngaming fun tech =350: playstation, ps5, ps4, xbox, nintendo switch, nintendo, switch, console, console de jeux, steam deck\ngaming fun =35: jeu vid\xe9o, jeux vid\xe9o, jeu, jeux, jeu de switch, jeu ps5, steam, skins, dlc, v-bucks, extension de jeu\nmusic fun tech =30: cordes de guitare, vinyle, vinyles, disque, disques, cd, partition, partitions, m\xe9diators\nmusic fun hobby =250: guitare, piano, ukul\xe9l\xe9, violon, batterie musicale, basse, micro, ampli, synth\xe9\nmusic kids school fun =40: cours de guitare, cours de piano, cours de musique, cours de chant, conservatoire\noffice school =8: stylo, stylos, stylo bille, crayon, crayons, crayons \xe0 papier, cahier, cahiers, carnet, bloc-notes, papier, ramette, ramette de papier, enveloppes, agrafes, agrafeuse, classeur, classeurs, pochettes, chemise cartonn\xe9e, surligneur, surligneurs, feutre, feutres, gomme, r\xe8gle, post-it, calculatrice, calculette, agenda, calendrier, papeterie, fournitures, fournitures de bureau, colle, scotch, photocopie, photocopies, impression, impressions, imprimer, trousse\nschool office =40: fournitures scolaires, manuels scolaires, livres scolaires, cours particuliers, cours d'anglais, cours de fran\xe7ais, cours, formation, formation en ligne, stage, s\xe9minaire, sortie scolaire, voyage scolaire, cantine scolaire, cantine de l'\xe9cole, cantine des enfants, soutien scolaire, udemy, frais d'examen, examen, concours\nschool housing =800: minerval\nschool =600: frais de scolarit\xe9, frais d'inscription, universit\xe9, fac, \xe9cole, \xe9cole priv\xe9e, master, cvec\nbooks fun school =16: livre, livres, roman, romans, bd, bande dessin\xe9e, bandes dessin\xe9es, manga, mangas, comics, livre de poche, ebook, livre audio, librairie, livre pour enfant\nbooks fun subs =3: magazine, magazines, journal, journaux, presse, kiosque, maison de la presse, revue\nhome care =6: papier toilette, pq, essuie-tout, sopalin, serviettes en papier, liquide vaisselle, produit vaisselle, pastilles lave-vaisselle, tablettes lave-vaisselle, lessive, assouplissant, adoucissant, javel, eau de javel, vinaigre blanc, bicarbonate, produit m\xe9nager, produits m\xe9nagers, produits d'entretien, nettoyant, nettoyant vitres, \xe9ponge, \xe9ponges, chiffons, sacs poubelle, sacs-poubelle, papier alu, papier aluminium, film alimentaire, papier cuisson, sacs cong\xe9lation, balai, serpilli\xe8re, seau, pelle \xe0 poussi\xe8re, gants de m\xe9nage, d\xe9sodorisant, insecticide, anti-moustique, allumettes, anticalcaire, d\xe9boucheur, d\xe9tachant, \xe9tendoir, pinces \xe0 linge, cintres, planche \xe0 repasser, poubelle, trucs pour la maison, choses pour la maison, m\xe9nage\nhome housing =18: linge et poutze, poutze, produits de poutze, sacs tax\xe9s, titres-services, femme \xe0 journ\xe9e\nhome clothes =8: laverie, laverie automatique, lavomatic, machine \xe0 la laverie\nkitchen home furniture =22: po\xeale, po\xeales, casserole, casseroles, cocotte, marmite, assiette, assiettes, bol, bols, tasse, tasses, mug, mugs, verres \xe0 vin, carafe, couverts, fourchettes, cuill\xe8res, couteau, couteaux, planche \xe0 d\xe9couper, plat \xe0 four, moule \xe0 g\xe2teau, tire-bouchon, ouvre-bo\xeete, d\xe9capsuleur, tupperware, tupperwares, bo\xeetes de conservation, vaisselle, torchons, maniques, balance de cuisine, filtre \xe0 eau, gourde, \xe9plucheur, r\xe2pe, passoire, lunch box, ustensiles\nkitchen home tech =60: grille-pain, bouilloire, mixeur, blender, robot de cuisine, cafeti\xe8re, machine \xe0 expresso, machine \xe0 caf\xe9, micro-ondes, friteuse, airfryer, air fryer, thermomix, cookeo, appareil \xe0 raclette, gaufrier, presse-agrumes, autocuiseur\nhome tech furniture =300: aspirateur, aspirateur robot, roomba, lave-linge, machine \xe0 laver, s\xe8che-linge, frigo, r\xe9frig\xe9rateur, cong\xe9lateur, lave-vaisselle, four, plaque de cuisson, plaques de cuisson, hotte, gazini\xe8re, fer \xe0 repasser, ventilateur, chauffage d'appoint, radiateur, climatiseur, clim, d\xe9shumidificateur, humidificateur, machine \xe0 coudre, \xe9lectrom\xe9nager, d\xe9tecteur de fum\xe9e\nhome housing =45: femme de m\xe9nage, aide m\xe9nag\xe8re, aide \xe0 domicile\ndecor furniture home =30: bougie, bougies, bougie parfum\xe9e, vase, vases, cadre, cadres, affiche, poster, tableau, miroir, tapis, rideau, rideaux, store, stores, tringle, oreiller, oreillers, coussin, coussins, plaid, couverture, couvertures, couette, housse de couette, drap, draps, parure de lit, linge de lit, serviette, serviettes, serviettes de bain, tapis de bain, paillasson, rideau de douche, nappe, lampe, lampes, lampe de chevet, lampadaire, luminaire, abat-jour, guirlande, guirlandes, r\xe9veil, bo\xeete de rangement, bo\xeetes de rangement, panier, corbeille, d\xe9co, d\xe9coration, d\xe9corations, sapin, sapin de no\xebl, boules de no\xebl, d\xe9corations de no\xebl, d\xe9co de no\xebl, cr\xe8che de no\xebl, papier peint, porte-manteau, boules, boules de sapin, guirlande lumineuse\nfurniture =230: canap\xe9, canap\xe9-lit, canap\xe9s, fauteuil, fauteuils, chaise, chaises, table, table basse, table \xe0 manger, table de nuit, bureau, chaise de bureau, \xe9tag\xe8re, \xe9tag\xe8res, biblioth\xe8que, armoire, commode, buffet en bois, chevet, lit, sommier, matelas, tabouret, tabourets, meuble, meubles, meuble tv, lit b\xe9b\xe9, penderie, dressing\ntools home housing =12: ampoule, ampoules, ampoule led\ntools home housing =18: tournevis, vis, \xe9crous, clous, marteau, m\xe8ches de perceuse, cl\xe9 \xe0 molette, pince, scie, m\xe8tre ruban, \xe9chelle, escabeau, bo\xeete \xe0 outils, papier de verre, peinture, peintures, pinceau, pinceaux, rouleau, peinture murale, pl\xe2tre, enduit, mastic, silicone, superglue, ruban adh\xe9sif, gaffer, bois, planches, carrelage, robinet, pommeau de douche, charni\xe8res, chevilles, cadenas, serrure, double de cl\xe9, double de cl\xe9s, double des cl\xe9s, cl\xe9s, cl\xe9, prise, prises, interrupteur, quincaillerie, bricolage, outil, outils, mat\xe9riaux, mat\xe9riel de bricolage\ntools home housing =110: perceuse, visseuse, bricoleur, plombier, \xe9lectricien, serrurier, peintre, menuisier, ma\xe7on, chauffagiste, couvreur, artisan, r\xe9paration, r\xe9parations, d\xe9pannage, travaux, r\xe9novation, entretien de la chaudi\xe8re, r\xe9vision de la chaudi\xe8re, chaudi\xe8re, ramonage, ramoneur\ngarden home =16: plante, plantes, plante verte, graines, terre, terreau, engrais, pot de fleurs, pots de fleurs, jardini\xe8re, tuyau d'arrosage, arrosoir, pelle, r\xe2teau, s\xe9cateur, p\xe9pini\xe8re, jardinerie, jardinage, jardin, charbon, charbon de bois, gazon\ngarden home furniture =180: tondeuse, tondeuse \xe0 gazon, barbecue, salon de jardin, parasol, jardinier, piscine gonflable, taille-haie\ncrafts hobby fun =13: laine, pelotes de laine, pelotes, tissu, tissus, fil, aiguilles, aiguilles \xe0 tricoter, perles, toile, toiles, aquarelle, aquarelles, acrylique, crayons de couleur, loisirs cr\xe9atifs, mat\xe9riel de dessin, paillettes, p\xe2te \xe0 modeler, argile, mercerie, couture, tricot\nhobby fun =35: maquette, maquettes, figurine, figurines, warhammer, cartes pok\xe9mon, booster pok\xe9mon, boosters, vignettes, t\xe9lescope, cours de poterie, poterie, atelier poterie, cours de danse, danse, cours de cuisine, atelier cuisine, cours de dessin, cours de peinture\nfun =12: cin\xe9ma, cin\xe9, cin\xe9s, film, films, place de cin\xe9, places de cin\xe9, place de cin\xe9ma, places de cin\xe9ma, billet de cin\xe9ma, th\xe9\xe2tre, pi\xe8ce de th\xe9\xe2tre, place de th\xe9\xe2tre, places de th\xe9\xe2tre, mus\xe9e, mus\xe9es, expo, expos, exposition, galerie, zoo, aquarium, parc d'attractions, parc aquatique, parc animalier, f\xeate foraine, man\xe8ges, cirque, bowling, mini-golf, escape game, escape room, karaok\xe9, bingo, billard, patinoire, karting, laser game, accrobranche, one-man-show, stand-up, visite, visite guid\xe9e, balade en bateau, loto, loterie, euromillions, grattage, jeu \xe0 gratter, jeux \xe0 gratter, ticket \xe0 gratter, tickets \xe0 gratter, casino, pari, paris sportifs, pmu, tierc\xe9, jeu de soci\xe9t\xe9, jeux de soci\xe9t\xe9, puzzle, puzzles, jeu de cartes, loisirs, audioguide, sortie, sorties\nfun =90: billets de hockey, billet de hockey, hockey, billets des canadiens, billets du canadien, canadiens de montr\xe9al, fribourg gott\xe9ron, gott\xe9ron, gen\xe8ve-servette\nfun party =45: concert, concerts, place de concert, places de concert, billet de concert, billets de concert, festival, spectacle, spectacles, op\xe9ra, ballet, com\xe9die musicale, bo\xeete, bo\xeete de nuit, club, discoth\xe8que, entr\xe9e de bo\xeete, soir\xe9e, soir\xe9e en bo\xeete, sortie en bo\xeete, f\xeate, match, match de foot, places pour le match, billet pour le match, vestiaire, entr\xe9e, entr\xe9es, place, places\nparty fun home =18: ballons, d\xe9co d'anniversaire, feux d'artifice, p\xe9tards, assiettes en carton, anniversaire surprise, cotillons, confettis, pi\xf1ata, cierges magiques, go\xfbter d'anniversaire\nfun =30: billet de th\xe9\xe2tre, billet de concert, billet de cin\xe9ma, billet de cin\xe9, billet de spectacle, billet de match, billet pour le concert, billet pour le th\xe9\xe2tre, billets de th\xe9\xe2tre, billets de concert, billets de cin\xe9ma, billets de cin\xe9, billets de spectacle, billets de match, billets pour le concert, billets pour le th\xe9\xe2tre, places de th\xe9\xe2tre, places de concert, places de cin\xe9ma, places de cin\xe9, places de spectacle, places de match, places pour le concert, places pour le th\xe9\xe2tre\nfun =3: baby-foot, babyfoot, flipper\nfood =1: demi-baguette, demi-baguettes\nfun =60: p\xe9niche, location de bateau, sortie en bateau, karaok\xe9\nsport fun =35: tennis, salle de sport, abonnement salle de sport, fitness, gym, muscu, musculation, yoga, cours de yoga, s\xe9ance de yoga, pilates, cours de pilates, spinning, coach sportif, coach, natation, cours de natation, piscine, escalade, s\xe9ance d'escalade, bloc, tennis de table, ping-pong, cours de tennis, terrain de tennis, padel, terrain de padel, badminton, squash, golf, foot, football, foot en salle, futsal, club de foot, licence de foot, licence sportive, licence, rugby, handball, basket-ball, arts martiaux, karat\xe9, judo, boxe, \xe9quitation, cours d'\xe9quitation, ski, skis, forfait de ski, forfait ski, remont\xe9es m\xe9caniques, location de skis, snowboard, surf, cours de surf, cours de ski, inscription \xe0 la course, course \xe0 pied, dossard, marathon, semi-marathon, crossfit, plong\xe9e\nsport fun =28: ballon, balles de tennis, raquette, raquette de padel, halt\xe8res, poids, tapis de yoga, corde \xe0 sauter, lunettes de piscine, bonnet de bain, prot\xe9ines, whey, cr\xe9atine, shaker, sac de sport, skate, rollers, tapis de course, v\xe9lo d'appartement, maillot de foot\noutdoor sport travel fun =45: tente, sac de couchage, r\xe9chaud, lampe torche, lampe frontale, frontale, glaci\xe8re, camping, canne \xe0 p\xeache, app\xe2ts, permis de p\xeache, carte de p\xeache, p\xeache \xe0 la ligne, kayak, cano\xeb, b\xe2tons de marche, rando, randonn\xe9e, permis de chasse\nbike transit sport car =350: v\xe9lo, v\xe9los, v\xe9lo \xe9lectrique, vtt, trottinette \xe9lectrique\nbike transit sport car =28: r\xe9paration du v\xe9lo, r\xe9paration v\xe9lo, chambre \xe0 air, antivol, casque de v\xe9lo, \xe9clairage v\xe9lo, pompe \xe0 v\xe9lo, pneu de v\xe9lo, cha\xeene de v\xe9lo, trottinette, bicyclette, selle de v\xe9lo, r\xe9parateur de v\xe9los\nfuel car transit =50: essence, benzine, mazout, gasoil, gazole, diesel, carburant, carbu, station-service, station essence, station, plein, le plein, plein d'essence, plein de gazole, plein de la voiture, faire le plein, fait le plein, sans plomb, sp95, sp98, e85, \xe9thanol, gaz pour la voiture, gaz_auto\nfuel car transit =15: recharge de la voiture, recharge voiture, borne de recharge, borne \xe9lectrique, recharger la voiture\nparking car fuel transit =4: parking, parkings, stationnement, gar\xe9, horodateur, parcm\xe8tre, place de parking, ticket de parking, ticket de stationnement, garage \xe0 v\xe9lo\ncar fuel transit =9: carwash, car wash, lave-auto, lavage, lavage auto, lavage de la voiture, lavage voiture, laver la voiture, station de lavage, p\xe9age, p\xe9ages, autoroute, lave-glace, d\xe9sodorisant voiture, vignette, vignette crit'air\ncar fuel transit =40: vignette de stationnement, vignette stationnement, vignette autoroute, vignette autorouti\xe8re, vignette annuelle\ncar fuel transit =180: facture du garage, facture garage, facture du garagiste, facture du m\xe9cano, voiture, auto, bagnole, garage, garagiste, m\xe9canicien, m\xe9cano, r\xe9paration de la voiture, r\xe9paration voiture, r\xe9vision, r\xe9vision de la voiture, vidange, pneus, pneu, pneus neige, pneus hiver, roues, freins, plaquettes de frein, contr\xf4le technique, pare-brise, essuie-glaces, batterie, batterie de voiture, huile moteur, pi\xe8ces auto, pi\xe8ces d\xe9tach\xe9es, cr\xe9dit auto, cr\xe9dit voiture, pr\xeat auto, leasing, leasing voiture, loa, carte grise, auto-\xe9cole, heures de conduite, le\xe7on de conduite, le\xe7ons de conduite, permis, permis de conduire, d\xe9panneuse, remorquage, moto, scooter, r\xe9vision de la moto, casque de moto\ncar fuel transit gov =70: amende, amendes, pv, contravention, amende de stationnement, amende pour exc\xe8s de vitesse, forfait post-stationnement, fps\ninsurance car housing =70: assurance auto, assurance voiture, assurance de la voiture, assurance moto, assurance de la moto, assurance scooter\ntransit =6: bus, autobus, ticket de bus, tickets de bus, billet de bus, m\xe9tro, ticket de m\xe9tro, tickets de m\xe9tro, carnet de tickets, carnet de tickets de m\xe9tro, tram, tramway, ticket de tram, rer, navette, pass navigo, navigo, recharge navigo, passe navigo, abonnement de transport, abonnement transport, abonnement bus, abonnement de bus, abonnement m\xe9tro, carte de transport, ticket, tickets, titre de transport, transports en commun, transports, transport, v\xe9lib, v\xe9lo en libre-service, trottinette en libre-service\ntransit =340: abonnement g\xe9n\xe9ral, ag_cff\ntransit =15: mobib, recharge mobib, carte mobib, recharge opus, carte opus\ntransit =30: train, trains, billet de train, billets de train, aller-retour, aller simple, ticket de train, tgv, ter, intercit\xe9s, ferry, billet, billets, autocar, billet de car, carte avantage, carte jeune sncf\ntransit =14: taxi, taxis, vtc, covoiturage, covoit, course de taxi, course uber, autopartage\ntravel transit fun =180: vol, vols, avion, billet d'avion, billets d'avion, h\xf4tel, h\xf4tels, nuit d'h\xf4tel, nuits d'h\xf4tel, auberge de jeunesse, auberge, g\xeete, chambre d'h\xf4te, chambre d'h\xf4tes, location de vacances, voyage, voyages, vacances, week-end, escapade, croisi\xe8re, h\xe9bergement, logement de vacances, location de voiture, voiture de location, assurance voyage, chalet, location de chalet\ntravel transit fun =35: valise, valises, bagage, bagages, bagage en soute, visa_voyage, photos d'identit\xe9, photo d'identit\xe9, taxe de s\xe9jour, souvenir, souvenirs, carte postale de vacances, consigne, oreiller de voyage\nkids care =18: couches, couche, lingettes b\xe9b\xe9, petits pots, petit pot, lait infantile, lait en poudre, lait pour b\xe9b\xe9, lait b\xe9b\xe9, t\xe9tine, t\xe9tines, biberon, biberons, affaires de b\xe9b\xe9, affaires pour le b\xe9b\xe9, bavoirs, bavoir, b\xe9b\xe9, affaires des enfants\nkids =150: poussette, si\xe8ge auto, chaise haute, babyphone, cr\xe8che, nounou, nourrice, assistante maternelle, garderie, p\xe9riscolaire, baby-sitter, baby-sitting, babysitter, babysitting, garde d'enfants, pension alimentaire, colonie, colo, colonie de vacances, centre a\xe9r\xe9, centre de loisirs\nkids fun =9: aire de jeux, man\xe8ge, tour de man\xe8ge, tours de man\xe8ge\nkids gifts =10: argent de poche, argent de poche des enfants, petite souris\ntoys kids fun gifts =22: jouet, jouets, lego, legos, poup\xe9e, poup\xe9es, barbie, peluche, peluches, doudou, playmobil, petite voiture, cerf-volant, bulles de savon, magasin de jouets\npets =25: nourriture pour chien, nourriture du chien, nourriture pour le chien, nourriture pour chat, nourriture pour le chat, nourriture du chat, bouffe du chat, bouffe du chien, bouffe pour le chat, bouffe pour le chien, croquettes, croquettes pour chien, croquettes pour le chien, croquettes du chien, croquettes pour chat, croquettes pour le chat, croquettes du chat, p\xe2t\xe9e, p\xe2t\xe9e pour chat, p\xe2t\xe9e pour le chat, graines pour oiseaux, nourriture pour poissons, nourriture pour les poissons, nourriture des poissons, nourriture \xe0 poissons, bouffe des poissons, bouffe pour les poissons, poisson rouge, poissons rouges, poissons d'aquarium, plantes d'aquarium, plantes pour l'aquarium, filtre d'aquarium, filtre pour l'aquarium, filtre de l'aquarium, pompe d'aquarium, pompe de l'aquarium, liti\xe8re, liti\xe8re du chat, liti\xe8re pour le chat, liti\xe8re pour chat, bac \xe0 liti\xe8re, friandises pour chien, friandises pour le chien, laisse, laisse du chien, collier du chien, collier pour le chien, jouet pour chien, jouet pour le chien, jouet pour le chat, jouet pour chat, sacs \xe0 crottes, panier du chien, panier pour le chien, arbre \xe0 chat, griffoir, animalerie, foin, antiparasitaire, anti-puces, antipuces, vermifuge, animal, animaux, chien, chiens, chienne, chat, chats, chatte, chaton, chiot, hamster, lapin, cochon d'inde, cheval, mar\xe9chal-ferrant, pension du cheval, cage\npets health =70: v\xe9t\xe9rinaire, v\xe9to, veto, vaccin du chien, vaccins du chien, vaccin du chat, toilettage, toiletteur, promeneur de chien, pension pour chien, pension pour chat, pension du chien, pension du chat, \xe9ducateur canin, assurance du chien, assurance chien\nhealth care =12: m\xe9dicament, m\xe9dicaments, m\xe9docs, traitement, ordonnance, ordonnances, antidouleur, aspirine, doliprane, dolipranes, ibuprof\xe8ne, parac\xe9tamol, sirop, sirop pour la toux, spray nasal, collyre, pansement, pansements, vitamines, vitamine, vitamine c, compl\xe9ments alimentaires, antibiotique, antibiotiques, thermom\xe8tre, antihistaminique, cachets, pastilles pour la gorge, pilule, pharmacie, pharmacies, pharmacien, test de grossesse, test covid, produit pour lentilles, pommade, bouchons d'oreille, ventoline, magn\xe9sium, masques\nhealth =55: m\xe9decin, m\xe9decins, docteur, doc, g\xe9n\xe9raliste, toubib, consultation, visite m\xe9dicale, rendez-vous m\xe9dical, h\xf4pital, clinique, d\xe9tartrage, carie, d\xe9vitalisation, couronne dentaire, orthodontie, orthodontiste, appareil dentaire, bagues dentaires, implant, th\xe9rapie, th\xe9rapeute, psy, psychologue, psychiatre, kin\xe9, kin\xe9sith\xe9rapeute, s\xe9ance de kin\xe9, chiropracteur, dermato, dermatologue, opticien, ophtalmo, ophtalmologue, lentilles de contact, lentilles, radio des poumons, radiographie, irm, \xe9chographie, \xe9cho, analyses, prise de sang, analyse de sang, labo, laboratoire, vaccin, vaccins, op\xe9ration, urgences, ambulance, gyn\xe9co, gyn\xe9cologue, p\xe9diatre, podologue, ost\xe9o, ost\xe9opathe, acupuncture, acupuncteur, appareil auditif, b\xe9quilles, nutritionniste, di\xe9t\xe9ticien, di\xe9t\xe9ticienne, orthophoniste, sage-femme, infirmi\xe8re\nhealth =110: dentiste, dentistes, hygi\xe9niste dentaire\nhealth =160: lunettes, nouvelles lunettes, lunettes de vue, paire de lunettes\nsubs =12: abonnement, abonnements, abonnement mensuel, streaming, vpn, stockage cloud, stockage en ligne, abonnement au journal, adh\xe9sion, cotisation, patreon, tipeee, h\xe9bergement web, nom de domaine, antivirus\nphone subs housing =18: facture de t\xe9l\xe9phone, facture du t\xe9l\xe9phone, facture de portable, facture mobile, forfait, forfait mobile, forfait portable, forfait t\xe9l\xe9phone, forfait de t\xe9l\xe9phone, forfait du t\xe9l\xe9phone, abonnement t\xe9l\xe9phone, abonnement t\xe9l\xe9phonique, abonnement mobile, carte sim, natel, abonnement natel, facture natel, recharge mobile, recharge t\xe9l\xe9phone, t\xe9l\xe9phone, portable, mobile\nsubs housing tech =35: internet, facture internet, abonnement internet, box, box internet, wifi, fibre, adsl, t\xe9l\xe9phone fixe, ligne fixe, serafe, redevance, redevance tv\nhousing =800: loyer, loyers, loyer du mois, cr\xe9dit immobilier, cr\xe9dit immo, pr\xeat immobilier, pr\xeat immo, cr\xe9dit de la maison, cr\xe9dit maison, pr\xeat de la maison, appartement, appart, maison, chambre, studio, colocation, part de coloc, caution, d\xe9p\xf4t de garantie, frais d'agence, hypoth\xe8que\npower housing =70: \xe9lectricit\xe9, facture d'\xe9lectricit\xe9, facture de l'\xe9lectricit\xe9, \xe9lec, facture d'\xe9lec, courant, gaz, facture de gaz, facture du gaz, gaz et \xe9lectricit\xe9, bouteille de gaz, bonbonne de gaz, chauffage, fioul, bois de chauffage, granul\xe9s, pellets, \xe9nergie\nhousing =450: kot, loyer du kot, d\xe9neigement, mazout de chauffage, mazout pour la maison\nhousing =45: facture d'eau, facture de l'eau, eau de l'appartement, charges, charges de copropri\xe9t\xe9, charges de copro, copropri\xe9t\xe9, copro, syndic, ordures m\xe9nag\xe8res, taxe d'ordures m\xe9nag\xe8res, taxe fonci\xe8re, taxe d'habitation, d\xe9m\xe9nagement, camion de d\xe9m\xe9nagement, d\xe9m\xe9nageurs, garde-meuble, box de stockage, alarme, facture, factures\ninsurance housing =30: assurance, assurances, assurance habitation, assurance maison, assurance appartement, assurance de la maison, assurance vie, responsabilit\xe9 civile, assurance logement, assurance emprunteur, assurance t\xe9l\xe9phone\ninsurance health =60: mutuelle, mutuelle sant\xe9, assurance sant\xe9, assurance maladie, assurance dentaire, compl\xe9mentaire sant\xe9, caisse maladie, prime maladie, prime d'assurance, prime assurance, prime assurance maladie, prime de caisse maladie\ngifts =30: cadeau, cadeaux, petit cadeau, cadeau d'anniversaire, cadeaux d'anniversaire, cadeau de no\xebl, cadeaux de no\xebl, cadeau de mariage, cadeau de naissance, mariage, carte cadeau, ch\xe8que cadeau, bon cadeau, p\xe8re no\xebl secret, secret santa, cadeau commun, cagnotte, \xe9trennes, cadeau pour la f\xeate des m\xe8res, cadeau f\xeate des m\xe8res, f\xeate des m\xe8res, f\xeate des p\xe8res, bapt\xeame, communion, liste de naissance, anniversaire\ngifts home =25: fleurs, bouquet, bouquet de fleurs, roses, tulipes, fleuriste, chrysanth\xe8mes, orchid\xe9e\ngifts =4: carte d'anniversaire, carte de v\u0153ux, cartes de v\u0153ux, carte de no\xebl, carte postale, cartes postales, papier cadeau, sac cadeau\ngifts gov =20: don, dons, donation, association, asso, \xe9glise, qu\xeate, denier du culte, sdf, crowdfunding, leetchi\nsmoke food fun =11: tabac, bureau de tabac, buraliste, cigarette, cigarettes, clope, clopes, paquet de clopes, paquets de clopes, paquet de cigarettes, tabac \xe0 rouler, feuilles \xe0 rouler, filtres, briquet, vapoteuse, cigarette \xe9lectronique, e-liquide, cigare, cigares, chicha, puff, cbd\npost office home =7: timbre, timbres, envoi, colis, frais de port, frais de livraison, frais d'envoi, coursier, lettre recommand\xe9e, recommand\xe9, chronopost, affranchissement\ngov housing =400: notaire, frais de notaire, fiduciaire, d\xe9claration fiscale\ngov housing =50: cotisation urssaf, cotisations urssaf, d\xe9claration d'imp\xf4ts, comptable, expert-comptable, avocat fiscaliste, honoraires d'avocat, passeport, timbre fiscal, carte d'identit\xe9, acte de naissance, frais bancaires, frais de banque, frais de tenue de compte, commission bancaire, agios, int\xe9r\xeats, urssaf, cotisations, syndicat\ngov housing =250: imp\xf4ts, imp\xf4t, imp\xf4t sur le revenu, taxe, taxes, tva, tr\xe9sor public\nsavings =100: etf, fonds indiciel, fonds, actions_bourse, crypto, cryptos, bitcoin, plan \xe9pargne retraite, investissement, investissements, placement\nincome =1800: salaire, salaires, paie, fiche de paie, treizi\xe8me mois, 13e mois, retraite, acompte sur salaire, solde de tout compte\nincome =250: prime, prime d'activit\xe9, prime de no\xebl, bonus, petit boulot, extra, job d'\xe9t\xe9, heures sup, heures suppl\xe9mentaires, ch\xf4mage, allocations, allocation, allocs, allocations familiales, apl, rsa, caf, aide au logement, bourse, dividende, dividendes, droits d'auteur, indemnit\xe9s, int\xe9ressement, participation, indemnit\xe9s journali\xe8res\neat =4: gipfeli, caf\xe9-cr\xe8me, cr\xe8me au bar, caf\xe9 filtre, caf\xe9 lait, lait russe, cappucino, beigne, beignes, timbit, timbits, queue de castor, queues de castor, cr\xe8me molle, cr\xe8me glac\xe9e, cornet de cr\xe8me glac\xe9e, boule de berlin, gaufre de li\xe8ge, gaufre de bruxelles, th\xe9 froid, rivella, renvers\xe9e, cha\xef latte, sundae, slush\neat =6: jupiler, orval, duvel, leffe, chimay, westmalle, stella artois, maes, chouffe, trappiste, kriek, hoegaarden, cardinal bi\xe8re, feldschl\xf6sschen, calanda, molson, labatt, pichet, chasselas, deux d\xe9cis, trois d\xe9cis\neat =16: assiette valaisanne, planchette valaisanne, r\xf6sti, r\xf6stis, papet vaudois, malakoff, malakoffs, filets de perche, cro\xfbte au fromage, saucisse de veau, cervelas, \xe9minc\xe9, cordon bleu, plat du jour au resto, assiette du jour, boulets li\xe9geois, boulets, vol-au-vent, carbonade, carbonnade, stoemp, waterzooi, am\xe9ricain frites, boulettes frites, cornet de p\xe2tes, tourti\xe8re, p\xe2t\xe9 chinois, smoked meat, steam\xe9, steam\xe9s, hot-dog steam\xe9, club sandwich, sous-marin poulet, ailes de poulet, guedille au homard, bagel, bagels, shish taouk, pita, p\xe2tes au resto, spaghetti bolo, spaghetti bolognaise au resto, table d'h\xf4te, cabane \xe0 sucre, d\xeener au resto, lunch, lunchs\nfood =5: filet am\xe9ricain, am\xe9ricain pr\xe9par\xe9, bleuets, bl\xe9 d'inde, canneberges, atocas, cheddar en grains, fromage en grains, crottes de fromage, lait caill\xe9, cr\xe8me 35, sirop de poteau, tire d'\xe9rable, rago\xfbt, cretons, f\xe8ves au lard, pain de m\xe9nage, tresse, cuchaule, taillaule, vacherin, t\xeate de moine, s\xe9r\xe9, sbrinz, appenzeller, viande s\xe9ch\xe9e, saucisson vaudois, ricola, sugus, ovomaltine, cenovis, aromat, bircherm\xfcesli, bircher, bouch\xe9es au chocolat, sirop de li\xe8ge, maroilles, fromage de herve, herve, chicons, chicon, witloof, crevettes grises, salade de crabe, sandwich garni pour demain, tarte au sucre, tarte au riz, tarte al djote, cuberdons, cuberdon, babeluttes, massepain, cougnou, cougnous, mandarine, oranges sanguines, patate douce, patates douces, courge, butternut, betteraves, rhubarbe, fenouil, artichaut, artichauts, c\xe9leri, navets, choucroute, choux de bruxelles, pommes de terre \xe0 raclette, fromage \xe0 raclette, fondue moiti\xe9-moiti\xe9, moiti\xe9-moiti\xe9\nhair care =30: lissage, balayage, teinture, permanente, taille de cheveux, coloriste\ncare =30: esth\xe9tique, soin des mains, onglerie, bronzage, solarium, \xe9pilation au laser\nclothes =35: chandail, chandails, coton ouat\xe9, hoodie, hoodies, mitaines, mitaine, bobettes, camisole, camisoles, bas de nylon, froc, frocs, salopette, salopettes, kot-\xe0-kot, training, jaquette, jaquettes, tricot de corps, singlet, essuie de bain peignoir, anorak, veste de ski, pantalon de ski, sous-v\xeatements thermiques, gants de ski\nshoes clothes =70: souliers, soulier, gougounes, bottes d'hiver, bottes de pluie, espadrille, runnings, chaussures de ski, chaussures de sport\ntech =400: laptop, natel neuf, nouveau natel, gsm neuf, nouveau gsm, cellulaire neuf, nouveau cellulaire\nphone subs housing =25: gsm, recharge gsm, facture gsm, abonnement gsm, facture de cellulaire, forfait cellulaire, plan cellulaire, abonnement mobile et internet\nsubs housing tech =40: t\xe9l\xe9distribution, t\xe9l\xe9r\xe9seau, c\xe2ble tv, d\xe9codeur, internet et t\xe9l\xe9, abonnement t\xe9l\xe9\ntransit =5: carte dix courses, carte 10 voyages, carte dix voyages, billet zone, billet unireso, funiculaire, t\xe9l\xe9ph\xe9rique, t\xe9l\xe9cabine, bateau, billet de bateau, trottinette partag\xe9e, v\xe9lo partag\xe9, traversier, passage d'autobus\ntransit =75: abonnement mensuel de bus, abonnement de tram, abonnement tl, abonnement tpg, abonnement mobilis, abonnement sncb, abonnement de train, abonnement scolaire bus, passe mensuelle, demi-tarif, abonnement demi-tarif, carte journali\xe8re cff, carte journali\xe8re commune\nfun sport =75: carte journali\xe8re, carte journali\xe8re ski, passe de ski, billet de ski, billets de ski, journ\xe9e de ski, abonnement de ski, magic pass, patins, patins \xe0 glace, ar\xe9na, club de hockey, raquettes \xe0 neige, luge, piste de luge\ncar fuel transit =75: changement d'huile, plaques d'immatriculation, plaque d'immatriculation, changement de pneus, pose de pneus, \xe9quilibrage, garagiste moto, expertise de la voiture, expertise voiture, service des automobiles, antirouille, remorque, pneus d'\xe9t\xe9, pneus d'hiver, pneu d'hiver, balais d'essuie-glace\ncar fuel transit gov =280: immatriculation, permis de circulation, imp\xf4t auto, taxe de circulation, taxe auto, taxe voiture, imp\xf4t voiture, assurance rc auto\ncar fuel transit =75: cours de conduite, cours de conduite auto, examen de conduite, permis th\xe9orique, permis pratique\ngov housing =500: pr\xe9compte immobilier, pr\xe9compte, imp\xf4ts cantonaux, imp\xf4t cantonal, imp\xf4ts communaux, imp\xf4t f\xe9d\xe9ral, imp\xf4t \xe0 la source, acompte d'imp\xf4ts, acomptes d'imp\xf4ts, taxes scolaires, taxes municipales, taxe scolaire, taxe municipale, taxe communale, taxe de bienvenue\ngov housing =45: taxe poubelle, taxe d\xe9chets, taxe au sac, taxe pompiers, commune, administration communale, extrait de casier judiciaire, attestation, acte d'origine, permis de s\xe9jour, titre de s\xe9jour, poursuites, frais de rappel, rappel de facture, timbres fiscaux\nhome care =12: sacs poubelles, sacs poubelle tax\xe9s, tabs lave-vaisselle, papier wc, essuies, essuie de vaisselle, essuies de vaisselle, papier de toilette, papier m\xe9nage, sacs \xe0 ordures, sacs \xe0 vidanges, produit pour le sol, wassingue, torchon, raclette de sol, linges, linge de bain\ndecor furniture home =35: catalogne, doudou de lit, toile cir\xe9e, lampadaire solaire, sapin en pot, lumi\xe8res de no\xebl, cr\xe8che en bois\nfurniture =260: divan, sofa, garde-robe, plumard, matelas neuf, causeuse, bureau debout\nhome tech furniture =500: souffleuse, souffleuse \xe0 neige, tondeuse \xe9lectrique, laveuse, s\xe9cheuse, balayeuse, cuisini\xe8re, po\xeale \xe0 bois, po\xeale \xe0 granul\xe9s, taque de cuisson, lessiveuse, machine \xe0 lessiver, s\xe9choir, chauffe-eau, boiler, four \xe0 micro-ondes, malaxeur, percolateur\ntools home housing =120: vitrier, ramoneur communal, entretien chaudi\xe8re, entretien du chauffage, d\xe9neigeur, paysagiste, concierge, d\xe9boucheur de canalisation, exterminateur, installateur sanitaire, sanitaire, chapiste, plafonneur\nhousing =600: hypoth\xe8que du mois, versement hypoth\xe8que, pr\xeat hypoth\xe9caire, cr\xe9dit hypoth\xe9caire, garantie locative, garantie de loyer, loyer et charges, frais de condo, condo, logement \xe9tudiant, frais communs, charges communes\npower housing =120: chauffage \xe9lectrique, facture d'hydro, facture hydro, mazout maison, d\xe9compte de chauffage, d\xe9compte chauffage, d\xe9compte de charges, facture de chauffage\nhousing =60: eau vivaqua, eau de la ville, consommation d'eau, compteur d'eau, facture des eaux\nkids school =350: garde parascolaire, garderie scolaire, service de garde, uape, accueil extrascolaire, garderie en milieu familial, cpe, maman de jour, cr\xe8che du mois, frais de cr\xe8che, frais de garderie, frais de garde, jardin d'enfants\nkids school =60: classe verte, classe de neige, classes vertes, classes de neige, camp de jour, camp d'\xe9t\xe9, camp scout, camp de ski, plaine de jeux, plaine de vacances, scouts, scoutisme, louveteaux, cotisation scout, cotisation des scouts, patro, repas scolaires, repas chauds, photo de classe\nhealth =70: physio, physioth\xe9rapeute, physioth\xe9rapie, physioth\xe9rapie du dos, logop\xe8de, logop\xe9die, massoth\xe9rapeute, massoth\xe9rapie, permanence m\xe9dicale, franchise m\xe9dicale, quote-part, ticket mod\xe9rateur, garde m\xe9dicale, polyclinique, naturopathe, hom\xe9opathe, ergoth\xe9rapeute, hygi\xe9niste, proth\xe9siste, audioproth\xe9siste, vaccination\nhealth care =14: tylenol, advil, dafalgan, algifor, perdolan, sirop contre la toux, gouttes pour les yeux, test grossesse, droguiste\npets =30: liti\xe8re \xe0 chat, liti\xe8re pour minet, nourriture \xe0 chat, nourriture \xe0 chien, moul\xe9e, os \xe0 m\xe2cher, copeaux\ngifts =35: \xe9trenne, saint-nicolas, cadeau de saint-nicolas, enveloppe de mariage, cadeau collectif, cadeau de d\xe9part, cagnotte de d\xe9part, cadeau de communion, cadeau de bapt\xeame, f\xeate nationale enfants\nfun =20: carte de mus\xe9e, mus\xe9e d'art, passeport mus\xe9es, chasse au tr\xe9sor, kermesse, ducasse, foire, carnaval, luna park, parc \xe0 trampolines, trampoline, quilles, partie de quilles, bingo au village, tombola, loterie romande, swisslos, loto-qu\xe9bec, gratteux, billet de loto, lotto\nincome =450: allocation familiale, allocations d'\xe9tudes, p\xe9cule de vacances, p\xe9cule, prime de fin d'ann\xe9e, revenu d'int\xe9gration, treizi\xe8me, allocation canadienne pour enfants, remboursement d'imp\xf4ts, retour d'imp\xf4ts, retour d'imp\xf4t, assurance-emploi, paye de vacances, pension, rente, rente avs, bourse d'\xe9tudes\n"),s=A.dmz("food =38: carrefour, carrefour city, carrefour market, carrefour express, carrefour contact, auchan, leclerc, e.leclerc, centre leclerc, intermarch\xe9, inter march\xe9, inter, super u, hyper u, u express, syst\xe8me u, magasin u, monoprix, monop, monop', franprix, casino_super, g\xe9ant casino, petit casino, casino shop, lidl, aldi, netto, leader price, picard, cora, match_super, supermarch\xe9 match, spar, vival, proxi, coccinelle, g20, simply market, grand frais, biocoop, naturalia, la vie claire, bio c bon, satoriz, day by day, les nouveaux robinsons, costco, metro_super, colruyt, delhaize, ad delhaize, proxy delhaize, proxy, okay_super, migros, coop, denner, volg, manor, iga, provigo, maxi, super c, loblaws, march\xe9 bonsecours, cactus, houra, la ruche qui dit oui, too good to go, toogoodtogo, gorillas, flink\nfood eat =25: saq\nfood =9: nicolas, marie blach\xe8re, paul boulangerie, brioche dor\xe9e, la mie c\xe2line, couche-tard, la pani\xe8re, jeff de bruges, l\xe9onidas, kusmi tea, palais des th\xe9s, nespresso, feuillette, fournil, eric kayser, boulangerie ange, relay\nfood home clothes =70: galeries lafayette, printemps_shop, le bon march\xe9, bhv, bazar de l'h\xf4tel de ville, la redoute, veepee, showroompriv\xe9\neat =6: starbucks, costa coffee, columbus caf\xe9, columbus, dunkin, dunkin donuts, h\xe4agen-dazs, ben and jerry's, amorino, cora_resto, tim hortons, krispy kreme, caf\xe9 joyeux\neat =13: mcdonald's, mcdonalds, mcdonald, mcdo, macdo, mac do, mc do, burger king, bk, kfc, quick, five_guys, domino's, dominos, domino's pizza, pizza hut, o'tacos, otacos, subway, big fernand, flunch, buffalo grill, buffalo, hippopotamus, hippo, courtepaille, l\xe9on de bruxelles, del arte, pizza del arte, la pataterie, au bureau, la boucherie resto, sushi shop, planet sushi, c\xf4t\xe9 sushi, pokawa, cojean, exki, pr\xeat \xe0 manger, pret a manger, class'croute, class croute, big mamma, vapiano, bagelstein, french tacos, chamas tacos, pitaya, bchef, il ristorante, crescendo, memphis, la cri\xe9e, factory & co, popeyes, taco bell, st-hubert, a&w, frituur, exki resto\neat =22: uber eats, ubereats, deliveroo, just eat, justeat, frichti, takeaway.com, smood, doordash, skip the dishes\ncare =18: sephora, marionnaud, nocib\xe9, yves rocher, l'occitane, occitane, kiko, lush, the body shop, body shop, rituals, aroma-zone, aroma zone, planet parfum, ici paris xl, beauty success, adopt, une heure pour soi, typology, my.com\ndecor party home =12: ava, club papeterie\ncare home =14: kruidvat, dm, m\xfcller, di_shop\nclothes =45: jbc, zara, mango, h&m, h et m, hm, primark, kiabi, la halle, g\xe9mo, celio, jules, brice, cama\xefeu, promod, etam, undiz, jennyfer, pimkie, bershka, pull and bear, pull & bear, stradivarius, massimo dutti, uniqlo, c&a, c et a, cos, bonobo, cache-cache, cache cache, naf naf, caroll, s\xe9zane, maje, sandro, the kooples, zadig et voltaire, zadig, comptoir des cotonniers, petit bateau femme, devred, armand thiery, princesse tam tam, princesse tam-tam, calzedonia, intimissimi, tezenis, darjeeling, levi's, levis, lacoste, shein, asos, zalando, vinted, vestiaire collective, asphalte, burton, bizzbee, damart, simons, winners, monki, weekday\nshoes clothes =65: foot locker, footlocker, courir, eram, bocage, minelli, san marina, chaussea, besson, besson chaussures, sarenza, spartoo, vans, converse, birkenstock, dr martens, doc martens, bata, jonak, veja, geox, crocs, la halle aux chaussures, torfs, dosenbach, ochsner shoes\nsport clothes fun =50: nike, adidas, puma, decathlon, d\xe9cathlon, go sport, intersport, sport 2000, jd sports, jd, au vieux campeur, vieux campeur, under armour, new balance, asics, ekosport, snowleader, private sport shop, ochsner sport, sports experts\ntech =90: darty, fnac, boulanger_shop, ldlc, cdiscount, rue du commerce, materiel.net, apple store, apple, samsung, xiaomi, back market, backmarket, easycash, easy cash, cash converters, cultura tech, media markt, mediamarkt, vanden borre, kr\xebfel, coolblue, digitec, interdiscount, best buy, bureau en gros, save my phone, point service mobiles, grosbill, electro d\xe9p\xf4t, electro depot, elexio\ngaming fun tech =45: micromania, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games, instant gaming\ndecor home furniture =30: maisons du monde, zara home, h&m home, gifi, la foir'fouille, foir fouille, foirfouille, casa_shop, casa, alin\xe9a, muji, sostrene grene, s\xf8strene grene, flying tiger, tiger, hema, z\xf4dio, zodio, habitat, ampm, madura, centrakor, stokomani, westwing, bouchara\nhome food =8: action, noz, babou, b&m, bm, tout \xe0 un euro, bazar, dollarama, maxi bazar, trafic_shop, wibra, landi\nfurniture home =80: ikea, conforama, but_shop, fly, roche bobois, la maison convertible, jysk, camif, made.com, miliboo, emma matelas, literie, la compagnie du lit, tediber, pfister, structube\ntools home garden housing =40: leroy merlin, leroy, castorama, casto, brico d\xe9p\xf4t, brico depot, bricorama, bricomarch\xe9, bricoman, mr bricolage, monsieur bricolage, weldom, point p, manomano, w\xfcrth, hubo, brico, gamma, jumbo, rona, r\xe9no-d\xe9p\xf4t, canadian tire, home depot\ngarden home =25: truffaut, jardiland, gamm vert, botanic, villaverde, delbard\ncrafts hobby fun =18: mondial tissus, rougier et pl\xe9, rougier & pl\xe9, la droguerie, phildar, berg\xe8re de france, creavea, cultura loisirs, g\xe9ant des beaux-arts, michaels\nbooks fun school =18: cultura, gibert, gibert joseph, decitre, furet du nord, le furet du nord, mollat, sauramps, amazon kindle, renaud-bray, archambault, payot, momox, recyclivre\nfuel car transit =50: total_station, totalenergies, total energies, total access, esso, shell, bp, avia, agip, eni, elan, q8, petro-canada, ultramar, tamoil, ionity, tesla supercharger, superchargeur, electra, fastned, dyneff\ncar =60: norauto, midas, feu vert, speedy, euromaster, point s, roady, oscaro, carglass, france pare-brise, mister auto, autodoc, allopneus, vulco, auto5, l'argus\ntransit =14: uber, bolt, heetch, freenow, free now, g7, taxis g7, kapten, sncf, ouigo, inoui, tgv inoui, oui.sncf, sncf connect, ratp, transilien, tcl, tiss\xe9o, tbm, tan_bus, star_bus, ilevia, blablacar, bla bla car, flixbus, blablabus, blablacar bus, eurolines, trainline, eurostar, thalys, lime, dott, tier, voi, pony, v\xe9lib', velib, v\xe9lo'v, cityscoot, getaround bus, citiz, stib, tec, de lijn, nmbs, cff, sbb, tpg, mobilis, stm, opus, exo, communauto, tickets restaurant bus\ntravel transit fun =160: airbnb, abritel, booking, booking.com, hotels.com, air france, transavia, easyjet, easy jet, ryanair, vueling, volotea, lufthansa, brussels airlines, air canada, air transat, swiss air, expedia, opodo, kayak voyage, edreams, liligo, lastminute, club med, fram, nouvelles fronti\xe8res, promovacances, voyage priv\xe9, pierre et vacances, pierre & vacances, center parcs, belambra, huttopia, vvf, g\xeetes de france, ibis, ibis budget, novotel, mercure, campanile, kyriad, b&b hotels, b&b h\xf4tel, f1, premi\xe8re classe, accor, hertz, europcar, sixt, avis, rent a car, getaround, ouicar, turo, corsica ferries, brittany ferries, corsair\nkids clothes =30: orchestra, vertbaudet, sergent major, petit bateau, oka\xefdi, okaidi, jacadi, du pareil au m\xeame, dpam, tape \xe0 l'\u0153il, tao, natalys, aubert, autour de b\xe9b\xe9, b\xe9b\xe9 9, kidiliz, zeeman\ntoys kids fun gifts =28: la grande r\xe9cr\xe9, grande r\xe9cr\xe9, jou\xe9 club, jou\xe9club, king jouet, kingjouet, toys r us, picwictoys, picwic, oxybul, nature et d\xe9couvertes, nature & d\xe9couvertes, fnac jouets, lego store, disney store, maxi toys, dreamland, franz carl weber\npets =35: maxi zoo, animalis, tom & co, tom and co, m\xe9dor et compagnie, zooplus, wanimo, ultra premium direct, qualipet, mondou\nhealth =45: optic 2000, optical center, krys, afflelou, alain afflelou, atol, g\xe9n\xe9rale d'optique, grand optical, lissac, les opticiens mutualistes, jimmy fairly, sensee, lentillesmoinscheres, visiondirect, audika, amplifon, doctolib, qare, livi, pharmacie lafayette, jean coutu, pharmaprix, familiprix, amavita, sun store, fielmann, pearle, multipharma\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, canal plus, canal+, canal, mycanal, molotov, ocs, paramount plus, paramount+, prime video, amazon prime, prime, hbo max, hbo, max_tv, apple music, apple tv, apple tv+, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, adn, salto, bein sports, bein, dazn, rmc sport, deezer, tidal, audible, nextory, youboox, twitch, office 365, microsoft 365, adobe, photoshop, canva, chatgpt, chat gpt, claude pro, claude ai, notion, tinder, bumble, meetic, duolingo, strava, linkedin, linkedin premium, mediapart, le monde, le figaro, lib\xe9ration, l'\xe9quipe, ouest-france, ouest france, les \xe9chos, t\xe9l\xe9rama, la presse, le devoir, le soir, le temps, crave, tou.tv, illico\nsport fun =32: basic-fit, basic fit, fitness park, keep cool, keepcool, neoness, l'orange bleue, orange bleue, on air fitness, cmg, vita libert\xe9, magic form, moving, elancia, gymlib, urban sports, classpass, ucpa, climb up, arkose, five, le five, urban soccer, urbansoccer, \xe9conofitness, nautilus plus, jims\nphone subs housing =25: orange_mobile, sfr, red by sfr, red sfr, bouygues, bouygues telecom, b&you, free, freebox, sosh, prixtel, la poste mobile, nrj mobile, lycamobile, lebara, syma, coriolis, livebox, bbox, proximus, telenet, voo, mobile vikings, swisscom, salt, sunrise, videotron, vid\xe9otron, bell, rogers, fizz, telus, koodo\npower housing =75: edf, engie, totalenergies \xe9lectricit\xe9, eni gaz, ekwateur, enercoop, ilek, octopus energy, octopus, vattenfall, mint \xe9nergie, ohm \xe9nergie, luminus, hydro-qu\xe9bec, hydro qu\xe9bec, hydro, enedis, grdf, romande \xe9nergie\nhousing =45: veolia, v\xe9olia, suez, saur, eau de paris, foncia, nexity, citya, verisure, homiris, seloger, shurgard, une pi\xe8ce en plus, homebox\ninsurance car housing =60: maif, macif, matmut, maaf, gmf, groupama, axa, allianz, generali, mma, direct assurance, l'olivier, olivier assurance, lovys, luko, leocare, aviva, abeille assurances, pacifica, ag insurance, ethias, la mobili\xe8re, mobili\xe8re, helvetia, desjardins, intact, amaguiz, eurofil\ninsurance health =60: harmonie mutuelle, mgen, malakoff humanis, ag2r, apicil, april, swiss life, css, groupe mutuel, helsana, assura, partenamut, solidaris\npost office home =8: la poste, colissimo, mondial relay, relais colis, chronopost shop2shop, dhl, ups, fedex, dpd, gls, bpost, postes canada, vinted go\ngifts gov =20: croix-rouge, croix rouge, restos du c\u0153ur, restos du coeur, secours populaire, secours catholique, emma\xfcs, t\xe9l\xe9thon, m\xe9decins sans fronti\xe8res, unicef, wwf, greenpeace, handicap international, action contre la faim, ligue contre le cancer, les petits fr\xe8res des pauvres, fondation abb\xe9 pierre, fondation de france, gofundme, helloasso, ulule, kisskissbankbank, wikip\xe9dia, wikipedia\ngifts =25: interflora, aquarelle.com, florajet, etsy, smartbox, wonderbox, bergamotte, monsieur marguerite, happy, au nom de la rose\nfun =12: ugc, path\xe9, path\xe9 gaumont, gaumont, mk2, cgr, kinepolis, kin\xe9polis, megarama, cineplex, cin\xe9-pass, louvre, le louvre, mus\xe9e d'orsay, orsay, tour eiffel, versailles, ch\xe2teau de versailles, ticketmaster, fnac spectacles, billetreduc, dice, shotgun, fdj, la fran\xe7aise des jeux, fran\xe7aise des jeux, winamax, betclic, unibet, parions sport, zeturf, loto qu\xe9bec\nfun travel =90: disneyland, disneyland paris, parc ast\xe9rix, puy du fou, futuroscope, europa-park, walibi, pairi daiza\nsavings =100: trade republic, boursorama_bourse, degiro, etoro, coinbase, binance, yomoni, nalo, goodvest, linxea, bourse direct, scalable, ledger, wealthsimple\n? =30: amazon, ebay, leboncoin, le bon coin, aliexpress, ali express, temu, wish, rakuten, marketplace, klarna, alma, brocante, vide-grenier, vide-greniers, puces, march\xe9 aux puces, friperie, ressourcerie, recyclerie, centre commercial, boutique, magasin, achat en ligne, shopping, trucs, choses, achats, truc, bricoles, babioles, b\xeatises, caprice, divers, petite folie, march\xe9 de no\xebl\nfood =38: okay, albert heijn, albert-heijn, louis delhaize, shop and go, shop & go, shop&go, carrefour hyper, bio-planet, bio planet, sequoia, f\xe4rm, makro, renmans, spar colruyt, coop pronto, coop city, migrolino, migros take away, manor food, globus, landi super, aligro, prodega, topcc, satellite denner, avec shop, k kiosk food, alnatura, iga extra, metro plus, adonis, march\xe9 adonis, pa supermarch\xe9, rachelle b\xe9ry, avril supermarch\xe9, walmart, wal-mart, sobeys, mayrand, march\xe9 jean-talon, march\xe9 atwater, bonichoix, boni choix, kim phat, giant tiger, tigre g\xe9ant, alcampo, hello fresh, hellofresh\nfood =8: valrhona, neuhaus, godiva, galler, pierre marcolini, laderach, l\xe4derach, spr\xfcngli, favarger, le pain quotidien, panos, boulangerie paul, premi\xe8re moisson, ace bakery, valentine \xe9picerie, boni soir, bonisoir, sept-onze, 7-eleven, seven eleven, press shop, night and day, night & day, relay shop\neat =14: lunch garden, panos sandwich, pizza hut belgique, delitraiteur, ellis gourmet burger, ellis burger, be burger, manhattn's, bavet, balls and glory, wasbar, le pain quotidien resto, holy cow, holycow, black tap, coop restaurant, migros restaurant, manora, brezelk\xf6nig, tibits, hitzberger, dieci, molino, saint-hubert, saint hubert, st hubert, la cage, la cage aux sports, la cage brasserie sportive, la belle province, lafleur, normandin, benny & co, r\xf4tisserie benny, harvey's, wendy's, tha\xef express, thai express, sushi shop qu\xe9bec, boustan, basha, madisons, b\xe2ton rouge, pacini, mikes, east side mario's, chez ashton, ashton, frite alors, poulet rouge, copper branch, juliette et chocolat, all\xf4 mon coco, eggspectation, tutti frutti, l'\u0153ufrier, five guys, wingstop, o'burger, nabab, waffle factory, ikea resto\neat =6: second cup, van houtte, mccaf\xe9, starbucks coffee, presse caf\xe9, java u, caf\xe9 d\xe9p\xf4t, davids tea, david's tea, dairy queen, cr\xe9my, chocolats favoris, pinkberry, australian ice cream, australian home made ice cream, pain quotidien\ncare =22: ici paris, di beauty, medi-market, medimarket, import parfumerie, marionnaud suisse, douglas, l'occitane en provence, shoppers drug mart, lise watier, dans un jardin, the ordinary, bath and body works, bath & body works\nclothes =48: c&a belgique, bel&bo, bel et bo, e5, e5 mode, mayerline, lola & liza, essentiel antwerp, xandres, wibra mode, tally weijl, chicor\xe9e, pkz, bong\xe9nie, bongenie, grieder, v\xf6gele, charles v\xf6gele, blackout, zebra, la maison simons, marshalls, l'\xe9quipeur, mark's, reitmans, rw&co, garage clothing, ard\xe8ne, aritzia, frank and oak, urban planet, old navy, la baie, la baie d'hudson, hudson's bay, lululemon, roots, bikini village, la vie en rose, village des valeurs, renaissance, kringwinkel, les petits riens, petits riens, uniqlo suisse, humana\nshoes clothes =70: shoe discount, brantano, avance chaussures, v\xf6gele shoes, dosenbach chaussures, browns, panda chaussures, softmoc, globo, call it spring\nsport clothes fun =55: athleteshop, a.s.adventure, as adventure, a.s. adventure, snow leader, sportxx, sport xx, transa, mountain equipment, mountain equipment coop, mec, la cord\xe9e, sail, altitude sports, sport expert, atmosphere, d\xe9cathlon suisse, b\xe4chli\ntech =90: fust, microspot, melectronics, m-electronics, steg, brack, galaxus, conrad, exellent, eldi, krefel, media markt belgique, la source, the source, future shop, canada computers, brault et martineau, brault & martineau, corbeil, visions electronics, bureau en gros informatique\ndecor home furniture =35: casa d\xe9co, dille & kamille, dille et kamille, hema belgique, xenos, blokker, s\xf8strene, interio, micasa, butlers, bouclair, homesense, home sense, linen chest, stokes, ares cuisine\nhome food =10: euroshop, euro shop, dollar tree, dollar plus, tout pour un dollar, l'aubainerie, rossy, hart, big bazar, zeemann\nfurniture home =120: weba, meubles toff, sofaco, leen bakker, kwantum, gautier, m\xf6max, conforama suisse, livique, toptip, lipo, xxxlutz, the brick, tanguay, ameublements tanguay, dormez-vous, dormez vous, article meubles, mobilia, maison corbeil\ntools home garden housing =42: bauhaus, coop brico, coop brico und hobby, coop bau und hobby, coop bau+hobby, bau+hobby, do it, do it garden, doit garden, migros do it, hornbach, landi jardin, brico planit, brico plan-it, bricoplanit, horta, floralux, patrick morin, bmr, canac, r\xe9no d\xe9p\xf4t, reno-depot, reno depot, home hardware, timber mart, botanix\nbooks fun school =18: standaard boekhandel, standaard, filigranes, tropismes, slumberland, fnac livres, payot librairie, orell f\xfcssli, librairie basta, zytglogge, coles, chapters, librairie renaud-bray, librairie raffin\nfuel car transit =50: migrol, migrol station, coop pronto essence, socar, ruedi r\xfcssel, agrola, esso express, dats 24, dats24, gabriels, octa+, lukoil, g&v, texaco, crevier, harnois, couche-tard essence, irving, sonic, olco, circle k\ntransit =12: sncb, nmbs mobile, brupass, villo, cambio, poppy, blue-bike, de lijn ticket, flibco, collecto, taxis verts, bls, sob, postauto, car postal, carpostal, cars postaux, tl, transports lausannois, tpf, tpn, transn, unireso, publibike, pick-e-bike, mobility, mobility carsharing, donkey republic, bixi, exo train, rtc, rtl, stl, amigo express, via rail, orl\xe9ans express, taxi coop, t\xe9o taxi, communauto auto\ntravel transit fun =170: brussels airlines vol, tui, tui fly, sunweb, neckermann, ryanair vol, swiss airlines, kuoni, hotelplan, interhome, ebookers, air creebec, porter, porter airlines, sunwing, westjet, flair, vacances transat, voyages \xe0 rabais, redtag, s\xe9paq, sepaq, youth hostel, reka, parcs canada\nkids clothes =32: jbc enfants, dreambaby, dream baby, p'tit chou, baby walz, souris mini, deux par deux, west coast kids\ntoys kids fun gifts =30: fun belgique, dreamland jouets, broze, franz carl weber jouets, king jouet suisse, toupie, benjo, mastermind toys, au jeu de l'oie\npets =35: maxi-zoo, aveve, tom&co, fressnapf, meiko, pet smart, petsmart, global pet foods, chico, boutique d'animaux chico\nhealth care =25: pharmacie multipharma, lloyds pharma, newpharma, farmaline, pharmacie populaire, pharmacieplus, pharmacie sun store, coop vitality, benu, brunet, proxim, uniprix, acc\xe8s pharma\nhealth =120: hans anders, pearle opticiens, grand optical belgique, visilab, mcoptic, kochoptik, new look, iris lunettes, greiche & scaff, greiche et scaff, bonlook, dent suisse, ardentis, mutualit\xe9 chr\xe9tienne, mutualit\xe9 socialiste\ninsurance car housing =75: ag assurances, baloise, b\xe2loise, dvv, kbc assurances, vivium, p&v, corona direct, yuzzu, belfius assurances, vaudoise, vaudoise assurances, zurich assurances, smile direct, simpego, desjardins assurances, intact assurance, belairdirect, la capitale, ssq, beneva, saaq, promutuel, touring, touring secours, tcs, caa, caa-qu\xe9bec, vab\ninsurance health =320: visana, swica, sanitas, concordia, kpt, atupri, sympany, okk, \xf6kk, philos, intras, mutuel assurance, wincare, sanagate, compact assurance maladie, eGK\nphone subs housing =40: proximus mobile, scarlet, voo mobile, hey telecom, hey!, digi belgique, telenet mobile, wingo, yallo, m-budget mobile, migros mobile, coop mobile, coopmobile, lebara suisse, aldi suisse mobile, quickline, upc, net+, netplus, fido, bell mobilit\xe9, virgin plus, virgin mobile, public mobile, freedom mobile, cogeco, distributel, ebox, oxio, lucky mobile\nsubs fun =14: rtl play, streamz, bruzz, blue tv, play suisse, club illico, tou.tv extra, sportsnet, rds direct, la libre, la derni\xe8re heure, l'\xe9cho, l'avenir, 24 heures, tribune de gen\xe8ve, la libert\xe9, journal de montr\xe9al, oh dio, rossel, nrc\npower housing =95: total energies belgique, eneco, bolt \xe9nergie, cociter, sibelga, fluvius, luminus \xe9lectricit\xe9, vivaqua, swde, cile, farys, sig, groupe e, services industriels, bkw, ewz, viteos, gaz m\xe9tro, \xe9nergir, energir\nsport fun =38: jims fitness, basic fit belgique, aspria, activ fitness, let's go fitness, let's go, fitness park suisse, non-stop gym, nonstop gym, update fitness, migros fitness, kieser, kieser training, \xe9nergie cardio, nautilus, pro gym, world gym, orangetheory, bota bota, allez up, bloc shop\nfun =16: utopolis, imagix, cin\xe9plex, cin\xe9mas guzzo, guzzo, cin\xe9ma beaubien, plopsaland, plopsa, bobbejaanland, technopolis, bellewaerde, aqualibi, europa park, aquaparc, aquatis, conny-land, la ronde, village vacances valcartier, granby, zoo de granby, biod\xf4me, aquaboulevard, ticketcorner, starticket, evenko, billetterie, betfirst\n"),r=B.c("(?<![a-z'])[dl]'(?=[a-z])",!0,!1,!1),q=F.dK("de du des la le les l d a au aux un une pour mon ma mes ton ta"),p=F.dK("restaurant resto restau bar cantine brasserie bistrot bistro italien chinois indien japonais mexicain pizzeria grill buffet terrasse libanais thai vietnamien\n"),o=F.dK("abonnement forfait billet billets place places entree entrees appli facture ticket tickets jeu jeux cours cotisation commande repas diner dejeuner courses course vetement mensualite truc trucs colis achat carte station plein livraison sandwich box boutique magasin\n"),n=F.dK("voyage vacance voiture bar marche entree place bebe chien chat maison jeu telephone portable mobile jardin table bureau cheval cours truc chose achat courses course repas dejeuner diner manger sortie soiree fete billet ticket colis cuisine coupe facture famille creme ecole universite fac anniversaire mariage terrasse switch basse assurance boite papier menage eau regle station verre pot coup sac boisson panier couverture serviette serviettes haut formule menu chambre livre carnet magasin boutique garage anniversaires noel visite film\n"),m=B.c("^(?:mes )?(?:shopping|achats?)(?: en ligne)?$|^compras$",!0,!1,!1),l=B.a3("G<nl>"),k=x.N
l=B.bn(["pets",B.d([F.dy("Chien","chiens?|chienne|hund|dog","laisse|chiot|canin|promen"),F.dy("Chat","chats?|chatte|katze|cat","litiere|griffoir|chaton"),F.dy("Cheval","cheval|chevaux|equitation|pferd|horse","marechal|foin|selle"),F.dy("Aquarium","poissons|aquariums?","poisson"),F.dy("Oiseaux","oiseaux?","oiseau|cage")],l),"car",B.d([F.dy("Voiture","voiture|auto|bagnole","roue|pneu|garag|mecan|vidange|frein|controle tech|pare|peage|parking|stationn|amende|ecole|lavage|batterie|revision"),F.dy("Moto",v,v),F.dy("V\xe9lo","velos?","velo"),F.dy("Parking","parking|stationnement","stationn|horodat|parcm")],l),"transit",B.d([F.dy("Bus et train","metro|bus|trains?|sncf|tram","metro|bus|train|tram|ticket|billet|navigo|rer|ter|tgv"),F.dy("Taxi","taxis?|uber|vtc","taxi|uber|vtc|bolt|heetch")],l),"health",B.d([F.dy("Dentiste","dentiste","dent|detart|carie|devital|orthodon|bague|implant|couronne"),F.dy("M\xe9decin","medecins?|docteur","medec|docteur|general|consult|kine|cliniq|hopital|psy|gyneco|pediat|dermat|osteo"),F.dy("Pharmacie","pharmacie|medicaments","pharma|medicament|sirop|ordonnan|ibuprof|doliprane|paracet|aspirin|vitamin|antibio|cachet")],l)],k,B.a3("A<nl>"))
k=B.bt($.dVc(),k)
k.A(0,$.dcD())
return F.aSo(u,p,r,l,k,q,o,m,s,A.eqF(),t,n)})
w($,"f5q","dVc",()=>F.dK("je tu il elle on nous vous ils elles me te se moi toi lui eux leur leurs y en mon ma mes ton ta tes son sa ses notre nos votre vos j m t s n c d l qu\nun une des du de le la les au aux ce cet cette ces ca cela ceci celui celle ceux celles autre autres meme memes certain certains quelque quelques quelqu_un rien\na dans sur sous avec sans par pour chez vers entre contre depuis jusque jusqu jusqu_a pendant selon comme hors devant derriere avant apres pres cote\net ou ni mais donc or car que qui quoi dont si non oui ne pas plus moins tres trop tant aussi encore puis ensuite alors enfin deja toujours jamais bien mal peu beaucoup tout toute tous toutes chaque seulement juste environ presque quasiment vraiment carrement surtout plutot\nai as avons avez ont avais avait avions avaient aurai aura eu eus suis es est sommes etes sont etais etait etions etaient ete etre sera seront serait ayant fait fais faire faites faisait faisais fallu faut\ndepense depenses depenser paye paie_v payer payes payee payees paya regle_v regler achete achetes achetee acheter achat_v coute coutait coutaient coutent couter coutaient valait vaut vaux laisse_v laisser claque craque pris prise prends prend prendre prenait mange_v bu boire\nalle allee allees alles aller vais va vas allons allait venu venue venir viens vient revenu revenue rentre rentree reviens passe_v passee ramene ramener emmene amene rapporte\nmis mise mets met mettre metsmoi note_v noter ajoute ajouter ajoutes enregistre enregistrer inscris inscrire marque marquer rajoute rajouter compte_v veux voudrais voulais veut vouloir besoin ai_besoin peux peut pourrais pourrait pouvez puis_je dois\ncommande commandes commander reserve reserver sorti sortie_v sortis sortir sort recupere recuperer trouve_v\naujourd_hui hier avant_hier demain apres_demain matin midi soir soiree_v nuit apres_midi jour jours journee semaine semaines mois an ans annee annees maintenant tot tard moment instant tout_a_l_heure fois dernier derniere derniers dernieres prochain prochaine premier premiere premiers premieres deuxieme second seconde troisieme quatrieme\nlundi mardi mercredi jeudi vendredi samedi dimanche wk\njanvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre\neuro euros eur centime centimes cents cent_ balles balle dollar dollars franc francs piastres piastre livres_sterling total totale totaux tout_compris somme montant prix tarif quantite\neuh heu hein ben bah bon bonne ah oh eh hop ok okay d_accord salut bonjour bonsoir merci stp svp s_il ecoute tiens regarde voyons voila alors_ disons dis dire pardon attends attend exact exactement crois pense suppose imagine genre peutetre peut_etre sais sait parait franchement sinon bref quoi_ du_coup voila_ zut mince merde putain oups ouf ouais nan nickel super_\nnouveau nouvelle nouveaux nouvelles neuf neufs neuve neuves vieux vieille vieilles ancien ancienne grand grande grands grandes petit petite petits petites gros grosse cher chere chers cheres beau belle beaux bonne bons bonnes joli jolie paire paires deux_\nou_ quand combien ici la_ labas ailleurs dehors dedans loin\nlieu endroit coin mari femme copain copine coloc colocs blonde chum char_ pis interac bancontact retour\npersonne personnes gens monde pote potes ami amis amie amies collegue collegues\ncarte cb bleue credit visa mastercard\nunite unites piece pieces paquet paquets boite_ bouteille bouteilles sachet barquette tranche tranches kilo kilos litre litres gramme gramme grammes pack packs part parts morceau\nargent fric sous_ thune tunes acheter_\n"))
w($,"fhu","dcD",()=>F.dK("donne donnee donnes donner donnent envoye envoyer envoie envois_v transfere transferer transferes vire virer virement virements prete pretee preter emprunte emprunter rembourse remboursee rembourser remboursent rendu rendue rendre rends rend rendent doit devait offert offerte offrir offre encaisse encaisser touche toucher gagne gagner vendu vendue vendus vendre vends vend trouve recu recois recoit recevoir verse versee verser perdu perdre loue louer repare reparer renouvele invite inviter visite_v vu vue utilise souscrit\nretire retiree retirer retire_v retrait retraits retires distributeur dab depose deposer depot recharge_v recharger recharge charge charger bouge bouger deplace deplacer passe passer mets basculer bascule economise economiser epargne_v epargner garde garder place_v placer investi investir investis remis remettre partage partager divise diviser separe fete_v feter rempli remplir reduction remise rabais solde promo offre_v pourboire total paiement mensuel mensuelle prelevement preleve prelevee reservation change_v fini\n"))
w($,"fhm","e4i",()=>B.c("(?<![a-z'])(?:salaire|ma paie|la paie|treizieme mois|(?:m|me|nous) (?:a |ont |avait |avaient |est |doit |ai )?(?:fait )?(?:deja )?(?:paye|payee|payes|donne|donnent|rembourse|remboursee|remboursent|rendu|rend|rendent|verse|versent|vire|envoye|envoie|transfere|prete|offert|refile|file|glisse|avance_v|devait|doit|rapporte|depose|remis|e_transfere)(?! (?:un |une )?(?:reduction|remise|rabais))|(?:m|nous) (?:a |ont )?(?:fait|envoye) (?:un )?(?:virement|paypal|lydia|wero|twint)|(?:remboursement|remboursements|cashback|avoir de)|rembourse(?:e|es|s)? (?:par|de)|(?:j ai |on a |nous avons )?(?:vendu|vendue|vendus|vendues|revendu|touche|encaisse|gagne|recu|recupere \\$?\\d+)|vente (?:de|du|des|d)|vente (?=[a-z])|(?:je )?(?:vends|recois|touche|gagne)|rentree d?argent|gain|gains|heritage|herite|bourse|chomage|allocations?|allocs|apl|paye (?=\\$?\\d+ (?:$|%|par |ce |cette |du ))|dividendes?|(?:un |le )?virement (?:interac )?(?:recu|de(?= (?!\\$?\\d|loyers?|charges|salaires? a|la |mon |ma )))|entree argent|rentree argent|revenus?|trouve \\$?\\d+|(?:mutuelle|secu|securite sociale|caisse maladie|assurance|caf|inami) (?:(?:m|me|nous) )?(?:a |va )?(?:rembourse|rembourser|verse|rend|rendu)|(?:j ai |on a )?(?:rendu|retourne|ramene|renvoye) (?:un|une|le|la|les|des|mon|ma|mes)(?= [a-z]))(?![a-z])",!0,!1,!1))
w($,"fhs","e4n",()=>B.c("(?<![a-z'])(?:lui|leur) (?:ai |a |avons |dois |doit )?(?:deja )?(?:donne|rendu|rembourse|paye|prete|laisse|envoye|vire|fait|offert|devais|dois|verse|avance|refile|file)|(?!.* (?:m|nous) (?:a|ont) (?:ete )?(?:rembourse|rendu|donne))(?:j ai|on a|nous avons|je|j avais) (?:deja )?(?:donne|rendu(?! (?:un|une|le|la|les|des|mon|ma|mes) [a-z])|rembourse|prete|envoye|offert|vire|verse|avance|rends|prends)(?! par)|(?:m|nous) (?:a |ont )?(?:coute|coutent|pris|preleve|facture|debite|demande)|depense|dit que",!0,!1,!1))})()};
(a=>{a["Sg7EL3rYYWiyeeNTb34umPusJrs="]=a.current})($__dart_deferred_initializers__);