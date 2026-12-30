((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,H,K,G,F,L,E,I,M,A={
M2(d){var x
switch(d){case"primo":x=1
break
case"ultimo":x=31
break
default:x=B.aZ(B.C(d,"_",""),null)
break}return x!=null&&x>=1&&x<=31?x:null},
ow(d,e,f){var x=B.ac(B.al(d,e+1,0,0,0,0,0))
return B.al(d,e,f>x?x:f,0,0,0,0)},
dhV(d,e){var x=A.ow(B.M(d),B.W(d),e)
return x.dO(d)?A.ow(B.M(d),B.W(d)+1,e):x},
djR(d,e){var x,w,v,u=B.b("(?<![^ ])(?:"+("(?:fino a(?:l|d|lla)?|sino a(?:l|d)?|finisce (?:a|ad|nel|in)|scade (?:a|ad|nel|in)) (?:(?:la )?fine (?:di |del )?)?(?:"+$.cWZ()+"(?: (?:del |di )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
if(u==null)return null
x=u.b
w=x[3]
if(w!=null){x=w
x.toString
return B.al(B.as(x,null),12,31,0,0,0,0)}w=C.kM.h(0,x[1])
w.toString
x=x[2]
v=B.aZ(x==null?"":x,null)
if(v==null)v=w<B.W(e)?B.M(e)+1:B.M(e)
return B.al(v,w+1,0,0,0,0,0)},
elN(d,e){var x,w,v,u,t=B.al(B.M(e),B.W(e),B.ac(e),0,0,0,0)
A.ehe(d,t)
x=new A.cHA(t)
w=new A.cHX()
v=new A.cHW(d)
v.$2("a (?:domani|dopo|stasera|presto|lunedi)(?= |$)",new A.cHB())
v.$2("(?:di |da |dell |dal )?altroieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:di )?avantieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:2|due) giorni fa",new A.cHC(w))
v.$2("(?:di |da )?ieri(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:la )?notte scorsa|la scorsa notte",new A.cHD(w))
v.$2("dopodomani(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cHO(w))
v.$2("(?:di |da )?oggi(?: stesso)?(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?|(?:di )?(?:stamattina|stamane|stamani|stasera|stanotte)|questa (?:mattina|sera|notte)|questo pomeriggio|(?:poco|un attimo|un momento|un ora|qualche ora|mezz ora) fa|proprio adesso|(?:adesso )?adesso|proprio ora",new A.cHP(w))
v.$2("(?:di|alla|al|nel|in|per la|la) (?:mattina|mattino|pomeriggio|sera|notte)(?! %)|a mezzogiorno",new A.cHQ())
v.$2("(?:per |di )?domani(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cHR(w))
v.$2("(?:circa )?(un|uno|una|\\d{1,3}) (giorn[oi]|settiman[ae]|mes[ei]|ann[oi]) fa",new A.cHS(w,x,t))
v.$2("qualche giorno fa|alcuni giorni fa",new A.cHT(w))
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) della (?:settimana scorsa|scorsa settimana)|(?:la )?(?:settimana scorsa|scorsa settimana) (?:di )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)",new A.cHU(w,t))
v.$2("(?:nella |della |la )?(?:settimana scorsa|scorsa settimana|settimana passata)",new A.cHV(w))
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) (?:prossimo|prossima|che viene)|(?:il |la )?prossim[oa] (lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)",new A.cHE(t,w))
v.$2("(?:per )?(?:la )?(?:settimana prossima|prossima settimana)",new A.cHF(w))
v.$2("(?:per )?(?:il )?(?:mese prossimo|prossimo mese)",new A.cHG(w))
u=$.cWZ()
v.$2("(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(?:(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica) )?(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di )?"+u+"(?: (?:del )?(20\\d\\d))?",new A.cHH(t,w,x))
if(!D.b.B(d.a,new A.cHI())){v.$2("(?:nel |del |il )?(?:mese scorso|scorso mese)",new A.cHJ(w,x,t))
v.$2("(?<!fino |sino |da )(?:(?:a |ad |di |verso )?(?:(inizio|meta|fine) (?:di )?|(?:a|ad|in|di) ))"+u,new A.cHK(t,x,w))}v.$2("(?:tra|fra) (un|uno|una|\\d{1,2}) (giorn[oi]|settiman[ae])",new A.cHL(w))
v.$2("(?:(?:il |l |lo |la |del |della |dal |dalla |al |di |nel |da |ad? )?(?:quest[oa] )?(?:scors[oa] )?)(lunedi|martedi|mercoledi|giovedi|venerdi|sabato|domenica)(?: scors[oa]| passat[oa])?(?: (?:di |nel |in |al |a )?(?:mattina|mattino|mattinata|pomeriggio|sera|notte|mezzogiorno|pranzo(?= \\^)))?",new A.cHM(t,w))
v.$2("(?<!(?:menu|piatto) (?:del )?)(?:(?:il|l|del|dal|al) (?:giorno )?|giorno )(\\d{1,2}_?|primo(?= [@$]| $|$)|(?<=giorno )primo)(?! (?:percent|per cento|che|ee|era|non|x|per|sono|euro)|$ )",new A.cHN(d,t,w,x))},
ehe(d,e){var x,w=new A.cxO(e),v=new A.cxJ(d),u=new A.cxF(w,e)
v.$2("non (?:ee|era|sono) (?:un |una )?(?:(?:spesa|costo|pagamento) )?(?:fiss[oa]|ricorrente|mensile|abbonamento|periodic[oa])|(?:solo|soltanto) (?:per )?(?:una volta|questa volta|questo mese|oggi)|una volta sola|una sola volta|una tantum|(?:una )?spesa (?:unica|singola)|non (?:si ripete|ogni mese|tutti i mesi)",new A.cwU())
x=$.cWZ()
v.$2("(?:(?:(?:una volta|1 volta) )?(?:al|ogni) mese|tutti i mesi|di ogni mese|mensil(?:e|i|mente)|mese per mese)(?: ,)?(?: (?:sempre|a partire|entro))? (?:il |l |al |dal |del )(?:giorno )?(\\d{1,2}_?|primo|ultimo)(?! (?:di |"+x+"|euro|percent))",new A.cwV(u))
v.$2("(?:sempre )?(?:(?:il |l |sempre il |al |dal |entro il )?(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di ogni mese|del mese|d ogni mese)|(?:il |l |al |dal )(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:ogni mese|tutti i mesi|mensilmente|al mese))",new A.cwW(u))
v.$2("(?:ogni|tutti i) (?:giorno )?(\\d{1,2}_?|primo) (?:del|di ogni) mese",new A.cwX(u))
v.$2("(?:(?:a|alla|ogni) )?(?:fine|l ultimo giorno del|ultimo del) (?:di ogni |del |ogni )?mese(?: ogni mese)?",new A.cwY(u))
v.$2("(?:a|all|ad|ogni|al) ?(?:l )?inizio (?:di ogni |del |ogni )?mese(?: ogni mese)?|(?:il )?primo del mese",new A.cwZ(u))
v.$2("ogni (\\d{1,2}) mesi (?:il |l )(?:giorno )?(\\d{1,2}_?|primo|ultimo)",new A.cx_(u))
u=new A.cy3(e,w)
v.$2("(?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))(?: ,)? (?:il |l |a |ad |in )?(?:giorno )?(?:(\\d{1,2}_?|primo|ultimo) (?:di )?)?"+x,new A.cx1(u))
v.$2("(?:il |l |a |ad |in )?(?:giorno )?(?:(\\d{1,2}_?|primo|ultimo) (?:di )?)?"+x+"(?: ,)? (?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))",new A.cx2(u))
v.$2("ogni (?:(\\d{1,2}_?|primo|ultimo) )?"+x,new A.cx3(u))
v.$2("(?:ogni (\\d{1,2}) settimane (?:di |il |la )?|(?:ogni settimana|tutte le settimane|(?<!spesa )settimanale|settimanalmente|a settimana) (?:di |il |la )?|tutti i |tutte le |ogni )(lunedi|martedi|mercoledi|giovedi|venerdi|sabat[oi]|domenic(?:a|he))",new A.cx4(w,new A.cxY(e)))
v.$2("ogni (\\d{1,2}) (giorni|settimane|mesi|anni)",new A.cx5(w))
C.dHV.aJ(0,new A.cx6(v,w))
v.$2("% (?:, )?(?:(?:sempre|a partire|entro) )*(?:il |l |del |dal |al )(?:giorno )?(\\d{1,2}_?|primo|ultimo)(?! (?:di |"+x+"|euro))",new A.cx7(w,e))
v.$2("%(?: (?:, |e |ee )*%)+",new A.cx8())
v.$2("%(?: [^ %]+){0,4}? ((?:a partire |partendo |iniziando |inizia )?(?:da|dal|dall)(?: l)? (?:(domani)|(?:(?:giorno )?(\\d{1,2}_?|primo|ultimo) (?:di )?|(?:prossimo|inizio) (?:di )?)?"+x+"(?: (?:del )?(20\\d\\d))?|(prossimo mese|mese prossimo)))",new A.cx9(e,w))
w=new A.cxA()
v.$2("% (?:, )?(?:fino a(?:l|d|lla)?|sino a(?:l|d)?|finisce (?:a|ad|nel|in)|scade (?:a|ad|nel|in)) (?:(?:la )?fine (?:di |del )?)?(?:"+D.c.F(x,"(","(?:")+"(?: (?:del |di )?20\\d\\d)?|20\\d\\d)",new A.cxa(w,e))
v.$2("% (?:, )?per (?:i prossimi )?(\\d{1,2}) (mesi|anni|settimane)",new A.cxc(e,w))},
cHA:function cHA(d){this.a=d},
cHX:function cHX(){},
cHW:function cHW(d){this.a=d},
cHB:function cHB(){},
cHC:function cHC(d){this.a=d},
cHD:function cHD(d){this.a=d},
cHO:function cHO(d){this.a=d},
cHP:function cHP(d){this.a=d},
cHQ:function cHQ(){},
cHR:function cHR(d){this.a=d},
cHS:function cHS(d,e,f){this.a=d
this.b=e
this.c=f},
cHT:function cHT(d){this.a=d},
cHU:function cHU(d,e){this.a=d
this.b=e},
cHV:function cHV(d){this.a=d},
cHE:function cHE(d,e){this.a=d
this.b=e},
cHF:function cHF(d){this.a=d},
cHG:function cHG(d){this.a=d},
cHH:function cHH(d,e,f){this.a=d
this.b=e
this.c=f},
cHI:function cHI(){},
cHJ:function cHJ(d,e,f){this.a=d
this.b=e
this.c=f},
cHK:function cHK(d,e,f){this.a=d
this.b=e
this.c=f},
cHL:function cHL(d){this.a=d},
cHM:function cHM(d,e){this.a=d
this.b=e},
cHN:function cHN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxO:function cxO(d){this.a=d},
cxJ:function cxJ(d){this.a=d},
cxF:function cxF(d,e){this.a=d
this.b=e},
cwU:function cwU(){},
cwV:function cwV(d){this.a=d},
cwW:function cwW(d){this.a=d},
cwX:function cwX(d){this.a=d},
cwY:function cwY(d){this.a=d},
cwZ:function cwZ(d){this.a=d},
cx_:function cx_(d){this.a=d},
cy3:function cy3(d,e){this.a=d
this.b=e},
cx1:function cx1(d){this.a=d},
cx2:function cx2(d){this.a=d},
cx3:function cx3(d){this.a=d},
cxY:function cxY(d){this.a=d},
cx4:function cx4(d,e){this.a=d
this.b=e},
cx5:function cx5(d){this.a=d},
cx6:function cx6(d,e){this.a=d
this.b=e},
cvV:function cvV(d,e){this.a=d
this.b=e},
cx7:function cx7(d,e){this.a=d
this.b=e},
cx8:function cx8(){},
cw4:function cw4(){},
cw5:function cw5(){},
cx9:function cx9(d,e){this.a=d
this.b=e},
cxA:function cxA(){},
cxa:function cxa(d,e){this.a=d
this.b=e},
cxc:function cxc(d,e){this.a=d
this.b=e},
e4i(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=E.dK("e ed poi dopo inoltre anche pure ma"),c5=E.dK(B.C("di|del|dello|della|dei|degli|delle da|dal|dallo|dalla|dai|dagli|dalle a|ad|al|allo|alla|ai|agli|alle in|nel|nello|nella|nei|negli|nelle su|sul|sullo|sulla|sui|sugli|sulle per con col senza","|"," ")),c6=E.dK("per a sono ee era erano fu costato costata costati costate costa costano costava costavano venuto venuta venuti venute viene vengono totale quasi solo circa pagato pagata pagati pagate speso ho"),c7=E.dK(B.C("il|lo|la|l|i|gli|le|un|uno|una mio mia miei mie dei degli delle","|"," ")),c8=E.dK("ho abbiamo speso pagato comprato preso sono altro altra"),c9=B.b("(?:fino a|sino a|finisce|scade)(?:.*)?$",!0,!1),d0=$.e_j(),d1=B.x($.e_h(),y.a)
D.b.C(d1,$.e_n())
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(a\\s+partire\\s+da(?:l|ll['])?\\s*(?:\\d+\\s+|primo\\s+|prossimo\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(ogni\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)",!1,!1),new A.aPM()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+sa\\s+(?:che|di\\s+aver)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aPN()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(divis[oaie])\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s*(?:\u20ac|euro|[,.]\\d))",!1,!1),new A.aPO()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo\\s+|siamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:e\\s+|ma\\s+)?(?:io\\s+)?(?:ho\\s+)?pag(?:o|ato)\\s+(?:solo\\s+)?(?:la\\s+)?mia\\s+parte(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aPX()))
d1.push(new B.d(B.b("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:e\\s+)?(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+)?(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+(?:rid\xe0|ridanno|restituisce|restituiscono|d\xe0|danno|deve|devono|paga|pagano|rende|rendono)\\s+(?:poi\\s+)?(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!.*\\d)",!1,!1),new A.aPY()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:cambia|correggi|sostituisci)\\s+(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:con|in)\\s+(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\W*$",!1,!1),new A.aPZ()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])la\\s+mia\\s+parte[\\s,:]+(?=\\d)",!1,!1),new A.aQ_()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])di\\s+(?:quei|questi|quelli|i)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?=\\d)",!1,!1),new A.aQ0()))
d1.push(new B.d(B.b("^(?:no\\s+)?([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+no[\\s,]+(?:quello\\s+|quella\\s+)?(?:l'ha|l'hanno|lo|la)\\s+(?:pagat[oa]|paga|pagano)\\s+(?!io)[^\\d]+$",!1,!1),new A.aQ1()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+(?:in\\s+)?[a-z\\d]+[\\s,]+(?:quindi|perci\xf2|allora)\\s+(?:sono\\s+)?(?=\\d)",!1,!1),new A.aQ2()))
d1.push(new B.d(B.b("^\\W*(?:quello\\s+|mettilo\\s+)?(?:in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+[\\s,]+no|non\\s+in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(?:ma\\s+)?(?=in\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\W*$)",!1,!1),new A.aQ3()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:cancella|elimina|togli|leva|rimuovi)\\s+(?:(?:il\\s+|lo\\s+|la\\s+|i\\s+|gli\\s+|le\\s+|l')|quello\\s+(?:di|del|da)\\s+)[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\s+(?!(?:e|di|del|della|in|per|che|con|al|da|dal|pi\xf9|meno|era|erano)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9]{3,}\\s+\\d)",!1,!1),new A.aPP()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mettilo|mettila|segnalo|segnala|metti|segna)\\s+(?:2|due)\\s+volte(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aPQ()))
d1.push(new B.d(B.b("[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+mi\\s+(?:deve|rid\xe0|restituisce|paga|d\xe0)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+di\\s+(?:questo|quello|questi|quelli|l\xec)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1),new A.aPR()))
d1.push(new B.d(B.b("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+o\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:metti|diciamo|meglio|facciamo)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aPS()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:tra|fra)\\s+(?:i\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+(?:i\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:metti|diciamo|facciamo)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aPT()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:scontat[oaie]\\s+da|da)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+(?:scontat[oaie]\\s+)?a\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?:\\s+scontat[oaie])?(?=\\W*$)",!1,!1),new A.aPU()))
d1.push(new B.d(B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:che\\s+)?costava(?:no)?|(?:che\\s+)?veniva(?:no)?|prima)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?[\\s,]+(?:e\\s+|ma\\s+)?(?:ora|adesso|a|(?:l'|li\\s+|le\\s+|lo\\s+|la\\s+)?(?:ho\\s+)?pagat[oaie](?:\\s+solo)?|(?:mi\\s+)?(?:\xe8|sono)\\s+(?:costat|venut)[oaie](?:\\s+solo)?|(?:l'|li\\s+|le\\s+)?ho\\s+pres[oaie]\\s+a)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?",!1,!1),new A.aPV()))
d1.push(new B.d(B.b("^((?:.*?\\s)?(?:da|al|alla|all')\\s*|\\W*)([a-z\xe0-\xff&]+)\\s+e\\s+(?:da\\s+|al\\s+|alla\\s+|all')?([a-z\xe0-\xff&]+)[\\s,]+(?:e\\s+)?(?:erano\\s+|sono\\s+|per\\s+|ho\\s+speso\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?\\W*$",!1,!1),new A.aPW()))
x=B.b("[\\s,.]*(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:e\\s+)?(?:con|aggiungi|metti|mettici|scrivi)\\s+(?:una\\s+|la\\s+|come\\s+)?)?(?:nota|annotazione|commento)(?:\\s*:|\\s+(?:che\\s+(?:dice|dica)|di|con))?\\s+(.+)$",!1,!1)
w=B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])not[ae](?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1)
v=B.b("(?<=\\d(?:\\s*\u20ac|\\s+euro)?)[\\s,.]+(?:(?:e|ma|ah|oh|no)\\s+)*(?=(?:mi\\s+sono\\s+sbagliat[oa]|ho\\s+sbagliato|mi\\s+correggo|correzione)[\\s,]+(?:erano|era|sono|\xe8)?\\s*\\d)",!1,!1)
u=B.b("(?:^|[\\s,.]+)(?:e\\s+|cio\xe8\\s+|quindi\\s+)?(?:(?:in\\s+)?totale|in\\s+tutto|(?:che\\s+)?(?:fa|fanno|sono)|tutto\\s+insieme)(?:\\s+(?:in\\s+totale|in\\s+tutto|sono|fa|fanno|\xe8|di|un\\s+totale\\s+di))*[\\s,:]+([\u20ac$]?\\d[\\d.,]*)(?:\\s*\u20ac|\\s+euro)?(?:\\s+(?:in\\s+totale|totale|in\\s+tutto|tutto))?\\W*$",!1,!1)
t=B.b("(?<![^ ])(?:(?<=\\d a testa )(?:, |e )?(?:siamo|eravamo) (?:in )?\\d{1,2}|(?<=\\d )in \\d{1,2}$|(?:a |ad |in |per |ai )?\\$?\\d+ (?:cose|cosette|minut[oi]|or[ae]|chilometr[oi]|km|kg|gramm[oi]|g|litr[oi]|ml|nott[ei]|grad[oi]|centimetr[oi]|cm|metri|metro(?= di)|gb|giga|calorie|passi|punti|fermate|piani|chil[oi]|ett[oi])(?: di)?|\\$?\\d+ (?:percent|per cento)(?: (?:di )?(?:sconto|mancia))?|(?<!tra |fra )(?:siamo |eravamo |con |per |in )?(?:in )?\\d{1,2} (?:persone|amici|amiche|adulti|colleghi|invitati|bambini(?= .*\\d)))(?![^ ])",!0,!1)
s=y.Y
r=B.c([B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:a|da|per|di|,) )?(\\$?\\d+) (?:l un[oa]|al pezzo|ciascun[oa]|cadaun[oa]|a testa|a persona|a cranio|ognun[oa]|per un[oa]))(?![^ ])",!0,!1),B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,5}?)(?:a|da) (\\$?\\d+))(?![^ ])",!0,!1),B.b("(?<![^ ])(?:(\\d{1,2}) (?:x|per|volte) (\\$\\d+)(?! (?:in|di|per|da)))(?![^ ])",!0,!1)],s)
q=B.b("(?<![^ ])(?:(?:linea|numero|binario|iphone|ipad|ps|playstation|play|galaxy|pixel|camera|stanza|sala|autobus|bus|tram|terminal|volo|episodio|stagione|parte|volume|capitolo|versione|windows|tavolo|strada|uscita|corsia|pompa|taglia|livello|corso|formula|piano|cassa|tipo|under) (\\d{1,4}))(?![^ ])",!0,!1)
p=B.b("^(?:per)$",!0,!1)
o=B.c([B.b("(?<![^ ])(?:(?:(?:e )?(?:(?:(?:(?:mi )?(?:puoi|potresti)|voglio|vorrei|per favore|e|anche|poi|ora|devi) )*(?:crea|creami|creare|fai|fammi|fare|aggiungi|aggiungere|apri|aprire|nuova|voglio|vorrei|mi serve|inserisci)|in|a|con|come|dentro|sotto|(?:mettil[oa]|metti|segnal[oa]) (?:in|sotto)) )*(?:(?:una|la|un|altra|mia) )*(?:nuova categoria|categoria (?:nuova|a parte|apposita|propria))(?: (?:per (?:questo|quello))(?= |$))?(?: (?:chiamata|che si chiama|che si chiami|di nome|con nome|con il nome|per|di|:|,|e chiamala|si chiama))*(?: ((?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|di|del|&) (?:la |il )?)?(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )){0,2}))?)(?![^ ])",!0,!1),B.b("(?<![^ ])(?:(?:e )?(?:(?:(?:mi )?(?:puoi|potresti)|voglio|vorrei|per favore|e|anche|poi|ora|devi) )*(?:crea|creami|creare|fai|fammi|fare|aggiungi|aggiungere|apri|aprire|nuova|voglio|vorrei|mi serve|inserisci) (?:(?:una|la|un|altra|mia) )*categoria(?: (?:chiamata|che si chiama|che si chiami|di nome|con nome|con il nome|per|di|:|,|e chiamala|si chiama))*(?: ((?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|di|del|&) (?:la |il )?)?(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )){0,2}))?)(?![^ ])",!0,!1),B.b("(?<![^ ])(?:(?:in |a |con |come )?una categoria (?:chiamata|che si chiam[ai]) ((?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|di|del|&) (?:la |il )?)?(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )){0,2}))(?![^ ])",!0,!1)],s)
s=B.c([B.b("(?<![^ ])(?:(?:(?:mett[io]|mettil[oaie]|segna|segnal[oaie]|cambia|sposta|spostal[oaie]|passa) )?(?:(?:nella|in|alla|come|per|della|sotto|di) )?(?:la )?categoria (?:ee |sarebbe |dovrebbe essere |a |di |, |in )?((?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?: (?:(?:e|di|del|&) (?:la |il )?)?(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )(?!(?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:per|e|con|poi|a|in|da|metti|mettilo|mettila|segna|questo|quello|favore|anche|o|eh|perche|se|che|puoi|posso|io|ee|era|di|un|altra|volta|male|bene|giusta|sbagliata|grazie|meglio|no|non|gia|qui|ora|ho|ieri|oggi|nuova|la|una|tutto|tutti|tutte|le|i|due|\\^|@) )){0,2}))(?![^ ])",!0,!1)],s)
n=B.b("(?:per (?:questo|quello|questa|quella)|e metti(?:lo|la) li_|per favore)(?= |$)",!0,!1)
m=B.b("(?: |^)(?:e|anche|inoltre|poi|[.,]) ?>|>(?:e |anche |voglio |vorrei |puoi |crea|fai|per favore |nuova |una )",!0,!1)
l=B.b("(?<![^ ])(?:(?:(?:, |\\. |ah |oh |eh |ma |aspetta |beh |uh |ops )*)(?:no(?! (?:problem|grazie))|nono|macche|anzi|scusa(?:mi|te)?|pardon|volevo dire|voglio dire|intendevo|(?:mi )?(?:sono|ero) (?:sbagliat[oa]|confus[oa])|mi sbaglio|ho sbagliato|sbagliat[oa]|mi correggo|correggo|correzione|errore|che dico|ee sbagliat[oa]|era sbagliat[oa]|non ee (?:giusto|corretto|vero)|non ee cosi)(?: (?:no|scusa|scusami|anzi|volevo dire|intendevo|aspetta|, |ma|questo no|quello no))*)(?![^ ])",!0,!1)
k=B.b("(?<![^ ])(?:(?:aspetta|aspetti|un attimo|un momento|un secondo|attimo|vediamo|allora|dunque|cioe|fammi (?:vedere|pensare)|in realta|veramente|ops|a dire il vero)(?: (?:,|aspetta|eh|vediamo|allora))*)(?![^ ])",!0,!1)
j=B.b("(?<![^ ])(?:(?:, )?(?:no (?:, )?(?=non ))?(?:non(?: (?:era|erano|ee|sono|ero|ee stat[oa]))?|no)(?: (?:da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|il|lo|la|l|i|gli|le|un|uno|una))* ([a-z][^ ]*)(?: (?:,|ma|bensi|era|erano|ee|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|il|lo|la|l|i|gli|le|un|uno|una))*)(?![^ ])",!0,!1)
i=y.N
h=B.aK(["contanti","paypal","pay pal","conto corrente","conto risparmio","conto risparmi","conto di risparmio","conto deposito","carta di credito","conto in banca"],i)
g=B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:da|dal|dalla|dall'|con|con la|col|tramite|via|su|sul|sulla)\\s*(?:il\\s+|la\\s+|mio\\s+|mia\\s+)?(paypal|revolut|satispay|postepay|hype|n26|intesa|unicredit|fineco|bper|bnl|mediolanum|isybank|buddybank|widiba|illimity|bancoposta|wise|bunq|klarna|apple pay|google pay|nexi|libretto|salvadanaio|portafoglio|(?:conto|carta)\\s+(?!di|del|da|e|a|in|con|per|corrente)[a-z\xe0\xe8\xe9\xec\xf2\xf9]{3,})(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1)
f=$.e_i()
e=$.e_m()
d=B.b("(?<![a-z])(?:\\$?\\d+ (?:da|dal|dallo|dalla|dai|dagli|dalle) (?:mi[oa] |miei |un |una )*(?:madre|padre|mamma|papa_|babbo|nonna|nonno|nonni|genitori|zia|zio|zii|sorella|fratello|moglie|marito|fidanzato|fidanzata|suocera|suocero|suoceri|figlio|figlia|cugina|cugino|capo|amico|amica|vicino|vicina|collega|cliente|inquilino|coinquilino|coinquilina|agenzia delle entrate|datore|azienda)|(?:da|dal|dallo|dalla|dai|dagli|dalle) (?:mi[oa] |miei )*(?:madre|padre|mamma|papa_|babbo|nonna|nonno|nonni|genitori|zia|zio|zii|sorella|fratello|moglie|marito|fidanzato|fidanzata|suocera|suocero|suoceri|figlio|figlia|cugina|cugino|capo|amico|amica|vicino|vicina|collega|cliente|inquilino|coinquilino|coinquilina|agenzia delle entrate|datore|azienda) \\$?\\d+)(?![a-z])",!0,!1)
a0=B.b("(?<![a-z])(?:mi (?:ha |hanno )(?:pagat[oi]|accreditat[oi]|versat[oi])|mi pagano|(?:mi )?(?:ee|sono) (?:arrivat|entrat)[oi]|incassat[oi])(?![a-z])",!0,!1)
a1=B.b("(?<![a-z])(?:(?:stavo per|volevo) (?:comprare|spendere|pagare|prendere)|non ho (?:comprato|speso|pagato|preso)|quasi compravo|invece di pagare|al posto di pagare|(?:prima|normalmente|di solito) (?:costava|costa|costavano|viene)|scontat[oaie] da|costavano|costava|avrei (?:speso|pagato))(?![a-z])",!0,!1)
a2=B.b("(?<![a-z])manc(?:ia|e)(?![a-z])",!0,!1)
a3=$.d7J()
a4=B.b("(?<![a-z])(?:prelevat[oi]|prelev[aoi]|prelevare|preleviamo|prelievo|ritirat[oi]|ritir[aoi]|ritirare|bancomat|sportello|pres[oi](?= .*(?:al|dal) @)|(?:al|dal) @)(?![a-z@])",!0,!1)
a5=B.b("(?<![a-z])(?:versat[oi]|vers[aoi]|versare|versamento|depositat[oi]|deposit[ai]|depositare)(?![a-z])",!0,!1)
a6=B.b("(?<![a-z])(?:ricaricat[oa]|ricaric[aoi]|ricaricare|riempit[oa])(?![a-z])",!0,!1)
a7=B.b("(?<![a-z])(?:spost[aoi]|spostat[oi]|spostare|spostiamo|pass[aoi]|passat[oi]|passare|trasferisc[oi]|trasferit[oi]|trasferire|trasferimento|giroconto|bonifico|bonificat[oi]|mand[aoi]|mandat[oi]|mandare|invi[ao]|inviat[oi]|inviare|mett[io]|mess[oi]|mettere|vers[aoi]|versat[oi]|versare|port[ao]|portat[oi]|tolt[oi]|togli|tolgo|togliere|prelevat[oi]|preleva|pres[oi]|prendi|prendo|risparmiat[oi]|accantonat[oi]|accantona|investit[oi]|investi|andat[oi]|vanno|va|aggiungi|aggiunt[oi]|ritirat[oi])(?![a-z])",!0,!1)
a8=B.b("(?<![a-z])(?:risparmiat[oi]|risparmi[ao]|risparmiare|accantonat[oi]|accanton[ao]|accantonare|mess[oi] (?:da parte|via)|mett[io] (?:da parte|via)|\\$?\\d+ (?:da parte|via))(?![a-z])",!0,!1)
a9=B.b("(?:^| )(?:altr[iea](?= \\$?\\d)|un (?:altra|altro) volta|un altra volta|di nuovo|la stessa cosa|lo stesso|idem|uguale (?:il|ieri|\\^))(?= |$)",!0,!1)
b0=B.b("(?:^| )(?:(?:i|le) (?:due|tre|quattro|2|3|4)|entramb[ie]|tutt[oaie](?: quanto| quanti)?)(?: (?:erano|era|sono|ee|stat[oaie]|ho|pagat[oaie]|cose|cosa|in|con|col|per|di|da))* [\\^@%](?= |$)",!0,!1)
b1=B.b("^(?:(?:e|ma|pero|che|ah|senti|allora|eh) )*(?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle) (?:l |lo |la |li |le )?(?:era|erano|ee|sono|ee stat[oaie]|sono stat[oaie]|ho pagat[oaie]|pagat[oaie]|va|vanno|mettil[oaie]|in) |(?:era|erano|ee|sono) (?:\\^|@|%|in @|con @|un regalo|un entrata|una spesa(?! ))|(?:erano|sono) \\$?\\d+ $|(?:le|i) (?:due|tre|quattro|2|3|4) (?:\\^|@|erano|sono|in|con|di|da|sbagliat|a meta)|entramb[ie] |tutt[oaie] (?:\\^|@|erano|era|sono|in @|con @) |(?:cancella|cancellare|cancellal[oaie]|elimina|eliminare|eliminal[oaie]|togli|togliere|toglil[oaie]|leva|leval[oaie]|rimuovi|rimuovil[oaie]|annulla|annullal[oaie]|dimentica|dimenticati|scordati|lascia perdere|scarta|scartal[oaie]|butta via|lascia solo|tieni solo) |(?:cambia|cambial[oaie]|correggi|correggil[oaie]|mettil[oaie]|segnal[oaie] (?:in|con|come|su)|spostal[oaie] (?:a|in|su)|passal[oaie] a|lascial[oaie] (?:a|in|su)|fai che|facciamo che) |(?:pagat[oaie] |divis[oaie] |dividi |dividilo |da dividere |lo dividiamo |la dividiamo |l abbiamo (?:pagat[oa]|divis[oa]) |facciamo )?(?:a meta|alla romana)|(?:divis[oaie]|dividi|dividil[oa]|da dividere|lo dividiamo|la dividiamo|dividiamo|condivis[oaie]) (?:per|in|tra|fra|con)|(?:tra|fra) \\d+ (?:[,.]|$|persone)|(?:solo )?(?:la )?meta |\\d+ (?:in )?(?:piu|meno) $|(?:piu|meno) \\d+ $|(?:di |da |in )(?:questo|questi|quello|quelli|queste|quelle|cui|qui|li_) |\\$?\\d+ (?:di (?:questi|quelli|questo|quello|cui)|erano (?:di|per)|sono (?:di|per)|era per)|(?:il|la|l|lo|quell[oa]) (?:prim[oa]|second[oa]|terz[oa]|ultim[oa]|altr[oa]) (?:era|erano|ee|sono|in|con|\\^|@))",!0,!1)
b2=B.c([],y.s)
for(b3=["cancella","elimina","togli","leva","rimuovi","annulla","scarta","metti","segna","cambia","sposta"],b4=b3.length,b5=0;b5<b4;++b5){b6=b3[b5]
for(b7=["lo","la","li","le"],b8=b7.length,b9=0;b9<b8;++b9)b2.push(b6+b7[b9])}b2=D.b.aa(b2," ")
b2=E.dK(B.C("di|del|dello|della|dei|degli|delle da|dal|dallo|dalla|dai|dagli|dalle a|ad|al|allo|alla|ai|agli|alle in|nel|nello|nella|nei|negli|nelle su|sul|sullo|sulla|sui|sugli|sulle per "+b2+" cancella elimina togli leva rimuovi annulla dimentica cambia correggi metti lascia tieni con il lo la l i gli le un una e ed poi come ma pero meno tranne eccetto salvo entrambi entrambe dividiamo diviso divisa dividi dividilo condiviso pagato pagata abbiamo si non che questo quello questa quella ho ha abbiamo hanno se due quasi solo mi ci ti tutto tutti","|"," "))
b3=B.b("^(?:(?:e|ma|beh|allora|anche|eh|ah|ok|okay|va bene|senti|si_|per favore|puoi|potresti|che|mi|scusa|pero) )+(?=.)|^meglio (?=(?:metter|spostar|segnar)l)",!0,!1)
b4=B.b("(?:^| )(?:(?:le|i) (?:due|tre|quattro|2|3|4)(?: cose| spese)?(?! (?:prim|ultim))|entramb[ie](?: le cose| le spese| i movimenti)?|tutt[oaie](?: (?:le spese|i movimenti|le cose|quant[oi]|questo|quello|le altre|gli altri))?)(?= |$)",!0,!1)
b7=B.b("(?:^| )(?:cancella(?:re|l[oaie])?|canc|elimina(?:re|l[oaie])?|togli(?:ere|l[oaie])?|leva(?:re|l[oaie])?|rimuovi(?:l[oaie])?|rimuovere|annulla(?:re|l[oaie])?|dimentica(?:l[oaie]|ti)?(?: di)?|scordat(?:i|el[oaie])(?: di)?|scarta(?:l[oaie])?|fuori|butta(?:l[oaie])? via|via|lascia(?:l[oaie])? perdere|non (?:lo |la |li |le )?(?:segnare|segnarl[oaie]|contare|contarl[oaie]|mettere|metterl[oaie]|aggiungere|aggiungerl[oaie]|registrare|registrarl[oaie]|conta|contano)|non (?:lo|la) voglio|(?:l |lo |la )?(?:ho|avevo) gia (?:segnat[oaie]|mess[oaie]|inserit[oaie]|registrat[oaie])|(?:c )?(?:ee|era) gia)(?= |$)",!0,!1)
b8=B.b("^(?:no )?(?:annulla(?: l ultima modifica| la modifica)?|torna indietro|indietro|ripristina(?:l[oaie])?|recupera(?:l[oaie])?|com era(?: prima)?|come prima|lascial[oaie] com era(?: prima)?|rimettil[oaie](?: com era)?|non (?:lo |la )?(?:cancellare|toglier|eliminar|togliere|eliminare|cancellarl[oaie]|toglierl[oaie]|eliminarl[oaie]))$",!0,!1)
c0=B.b("^(?:ricomincia(?:mo)?(?: da capo| da zero)?|da capo|da zero|(?:cancella|elimina|togli|annulla|leva|rimuovi|dimentica)(?:l[oaie])? (?:tutto|tutti|tutte|tutta la lista|la lista)|lascia perdere tutto)$",!0,!1)
c1=y.i
c2=B.D(y.g,c1)
for(i=B.bq(["prim[oaie]",F.t8,"second[oa]",F.t9,"terz[oa]",F.ta,"quart[oa]",F.tb,"ultim[oa]",F.tc,"precedente|penultim[oa]|altr[oa]|di prima",F.li,"in mezzo|di mezzo|al centro|centrale",F.td,"piu (?:car[oa]|costos[oa]|grande|alt[oa]|grosso)",F.te,"piu (?:economic[oa]|piccol[oa]|bass[oa])|men[oa] (?:car[oa]|costos[oa])",F.tf],i,c1),i=new B.cT(i,B.G(i).i("cT<1,2>")).gI(0);i.k();){c3=i.d
c2.p(0,B.b("(?:^| )(?:il|la|lo|l|al|alla|del|della|dell|dal|quell[oa])(?: (?:spesa|movimento|importo|voce|cosa))? (?:"+c3.a+")(?: (?:spesa|movimento|cosa|voce|importo|che ho detto))?(?= |$)",!0,!1),c3.b)}return new A.a9v(new E.Hg(c4,c5,c6,c7,c8),c9,d0,d1,x,w,v,u,t,r,q,p,o,s,n,m,l,k,j,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b7,b8,c0,c2,B.b("(?:^| )(?:quell[oa]|il|la|lo|le|i) (?:da|di|dei|delle) (\\$?\\d+)(?= |$)",!0,!1),B.b("(?:^| )ref (?:(?:in realta|veramente|anche|solo|lo|la|l|li|le|mi|no|non|!) )*(?:era|erano|ee|sono|stat[oaie]|costat[oaie]|costava|costa|pagat[oaie]|ho pagat[oaie]|venut[oaie]|va|vanno|viene|a \\d|a \\$|per \\d|da \\d|dovrebbe)(?= |$)|^(?:cambia|correggi|metti|sposta|passa|fai|segna|modifica) ",!0,!1),B.b("(?: |^)(?:tranne|eccetto|salvo|a parte|meno|escluso|esclusa|ma non)(?: (?:il|lo|la|l|i|gli|le|un|uno|una|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|quell[oa]))* ([a-z].+)$",!0,!1),B.b("^(?:lascia|lasciami|tieni|tienimi|conserva|segna) (?:solo|soltanto|solamente)|^(?:solo|soltanto|solamente) ",!0,!1),B.b("^(?:e )?(?:ref ?)+(?:era |erano |ee |va )?(?:anche|pure|lo stesso|uguale|idem|neanche)$|^(?:anche|pure|idem) (?:ref ?)+$",!0,!1),B.b("^(?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle) (?!(?:di )?\\^ \\$?\\d)|(?:era|erano|ee|sono|ee stat[oaie]|sono stat[oaie]|costava|ee costat[oaie]|sarebbe)(?= )|(?:(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|cambia|correggi|fai che sia|fallo|falla|facciamo che|(?:ho pagato |pagato )?(?:solo )?(?:la )?mia parte|l ho pagat[oa]|li ho pagati|le ho pagate|l ho comprat[oa]|l ho pres[oa])(?= )|(?:pagat[oaie]|ho pagato|abbiamo pagato) (?:(?:in|con|col|da|su|sul) @|\\^))",!0,!1),B.b("(?<![^ ])(?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle)|(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|cambia|correggi|fallo|falla)(?![^ ])",!0,!1),B.b("^(?:(?:ee|era|questo|fallo|no) )*(?:al contrario|il contrario|viceversa|nell altra direzione|nel altra direzione|dall altra parte|dal altra parte)$",!0,!1),B.b("(?:^| )(?:(?:divi[ds]\\w*|condivi\\w+|pagat[oaie]|spartit[oaie]|siamo|eravamo)(?: \\S+){0,3}? (?:per|in|tra|fra)(?: noi| i)? (\\d+)|divis[oaie] (\\d+)|(?:tra|fra)(?: noi| i)? (\\d+)|^in (\\d+)$|a meta|alla romana|(?:solo )?(?:la )?meta|(?:divis[oaie]|dividi\\w*|condivis[oaie]))(?= |$)",!0,!1),B.b("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:no|scusa|scusate|aspetta|un\\s+attimo)[\\s,]+)*(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:no|aspetta|scusa|secondo|stando|guardo|guardando|ho\\s+guardato|vedo|controllo|controllando|ho\\s+controllato|ho\\s+visto|leggo|a\\s+vedere|come\\s+dice)[\\s,]+)*(?:(?:il|lo|la|l'|sul|sullo|sulla|sull'|nel|nello|nella|nell'|dal|dallo|dalla|dall'|al|allo|alla|all'|mio|mia)\\s*)+(?:totale\\s+(?:del|dello|della)\\s*)?(?:app|applicazione|scontrino|ricevuta|fattura|bolletta|biglietto|conto|estratto\\s+conto|banca|sito|pagina|pos|cassier[ae]|cassa|cameriere|tassista|tassametro|macchinetta|pompa|distributore|colonnina|telefono|cellulare|foglietto|etichetta|cartellino|notifica|mail)(?!\\s+(?:a|al|alla|di|del|della|dello|dell'|per|con)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:\\s+(?:faceva|fa|voleva|vuole|dice(?:va)?(?:\\s+che)?|segna(?:va)?|riporta(?:va)?|indica(?:va)?|mostra(?:va)?|(?:mi\\s+)?ha\\s+(?:detto|preso|segnato|battuto|chiesto|fatto\\s+pagare|addebitato)|mi\\s+(?:dice|segna)|(?:c'\xe8|c'era|ci\\s+sono|sta|stava|trovo|leggo|vedo|risulta(?:no|va)?)(?:\\s+scritto)?))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:me\\s+(?:lo|la|li|le)|mi|ci|ce\\s+(?:lo|la|li|le))\\s+(?:hanno|ha)\\s+(?:pres[oaie]|fatt[oaie]\\s+pagare|chiest[oaie]|mess[oaie]|addebitat[oaie]|scalat[oaie]|spennat[oaie]|spillat[oaie])(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:alla\\s+fine\\s+(?:mi\\s+)?|mi\\s+)(?:\xe8|sono)\\s+(?:venut|costat|uscit)[oaie](?:\\s+a\\s+costare)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mi\\s+)?(?:sono|ero)\\s+(?:sbagliat[oa]|confus[oa]|incasinat[oa])(?:\\s+(?:di|con|su)\\s*(?:il\\s+|la\\s+|l')?(?:numero|importo|prezzo|cifra))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+)?(?:sbagliato|errore\\s+mio|colpa\\s+mia|errore)(?:\\s+(?:il\\s+)?(?:numero|importo|prezzo|cifra))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:lo\\s+)?(?:ricordavo|avevo\\s+(?:in\\s+mente|detto|capito|letto|visto)|ho\\s+(?:detto|capito|letto|visto|messo|scritto))\\s+male(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:non\\s+)?(?:mi\\s+|me\\s+lo\\s+|lo\\s+)?ricordavo\\s+bene(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pensavo|credevo)\\s+(?:di\\s+)?(?:meno|pi\xf9)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pensavo|credevo|ero\\s+convint[oa]|ricordavo)\\s+(?:che\\s+)?(?:fosse(?:ro)?|era(?:no)?|costasse(?:ro)?|di\\s+aver\\s+(?:speso|pagato))(?:\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?)?(?:[\\s,]+(?:e\\s+)?(?:ma|per\xf2|invece)(?:\\s+invece)?)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:l'ho|ho|li\\s+ho)\\s+(?:appena\\s+)?(?:controllato|ricontrollato|verificato|guardato(?:\\s+(?:bene|meglio))?)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ora|adesso)\\s+(?:che\\s+)?(?:ci\\s+penso|lo\\s+vedo|guardo|controllo|vedo)(?:\\s+bene)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:a\\s+)?(?:pensarci|guardar(?:e|ci)|vedere)\\s+(?:bene|meglio)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:in\\s+realt\xe0|a\\s+dire\\s+il\\s+vero|per\\s+la\\s+precisione|precisamente|esattamente|per\\s+essere\\s+(?:precis|esatt)[oaie]|risulta(?:no)?(?:\\s+che)?|(?:hanno|\xe8|ha)\\s+(?:alzato|aumentato|abbassato)\\s+(?:il\\s+prezzo|i\\s+prezzi)|(?:il\\s+)?prezzo\\s+(?:\xe8|era)\\s+(?:salito|aumentato|sceso)(?:\\s+a)?|(?:ora|adesso)\\s+costa(?:no)?|ops|oddio|uffa|accidenti|alla\\s+fine|piuttosto|quasi|(?:il\\s+)?prezzo(?:\\s+(?:finale|giusto|vero|esatto))?\\s+(?:\xe8|era|sono)(?:\\s+stato)?|quello\\s+giusto\\s+\xe8|saranno\\s+stat[ie]|sar\xe0\\s+stat[oa]|[a-z\xe0-\xff]+\\s+mi\\s+ha\\s+(?:addebitato|chiesto|fatto\\s+pagare)|(?:ho\\s+visto|vedo)\\s+(?:ora|adesso)|(?:controllo|guardo|verifico)(?:\\s+(?:un\\s+attimo|un\\s+momento|subito|meglio))?|con\\s+(?:la\\s+tassa(?:\\s+di\\s+soggiorno)?|le\\s+tasse|il\\s+coperto|la\\s+commissione|il\\s+servizio)|tond[oaie]|[a-z\xe0-\xff]+\\s+dice\\s+(?:che|di)|secondo\\s+[a-z\xe0-\xff]+)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pago|pagat[oaie]|dat[oaie]|banconota|prelevat[oaie]|prelievo|ritirat[oaie]|invece\\s+(?:di|che)|al\\s+posto|prima|resto|restitu[a-z\xec]+|ridat[oaie]|rimborsat[oaie]|rimborso|mancia|meno|pi\xf9|sconto|scontat[oaie]|ogni|a\\s+testa|ciascuno|persone|minuti|ore|giorni|versat[oaie]|incassat[oaie]|stipendio|bonifico|alle|limite|saldo|punti)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|%",!1,!1),B.b("^\\W*(?:(?:no|ah|ma|per\xf2|aspetta|quella|quello|la\\s+mancia|la\\s+consegna)[\\s,]+)*(?:(?:gi\xe0|c'|ci|erano|era|\xe8|sono)\\s*)+(?:compres|inclus)[oaie](?:\\s+gi\xe0)?\\W*$",!1,!1),$.e_k(),B.b("(?:^| )(?:scambia|inverti|cambia) (?:(?:i|gli) (?:due )?)?(?:prezzi|importi)(?= |$)|^(?:sono |i prezzi sono |gli importi sono )(?:al contrario|invertiti)$",!0,!1),B.b("^(?:e )?(?:(?:un|ancora un) altr[oa]|ancora un[oa]?|un altra volta) (?:da|a|per|di) \\$?\\d+$",!0,!1),B.b("^(?:(?:e|lo|la|metti|segna|aggiungi|fai) )*(?:un altra volta|di nuovo|lo stesso|la stessa cosa(?: di nuovo)?|ancora un[oa]?|2 volte|due volte|un altr[oa](?: uguale)?|idem|ripeti(?:l[oa])?|raddoppial[oa]|ancora)(?: \\^)?$",!0,!1),B.b("\\d (?:(?:in )?piu|extra|di mancia|in aggiunta)(?= |$)|(?:^| )(?:piu|aggiungi(?:ci)?|somma(?:ci)?|mettici|metti) (?:altri |ancora )?\\$?\\d+(?! (?:in |con |invece|al posto))(?= (?:in piu|di mancia|euro)|$)|mancia (?:di |da )?\\$?\\d+",!0,!1),B.b("\\d (?:(?:in )?meno|di sconto|scontati)(?= |$)|(?:^| )(?:meno|sottrai|togli(?:ci)?|leva(?:ci)?|scala) (?:altri )?\\$?\\d+|(?:sconto|buono|coupon|ribasso) (?:di |da )?\\$?\\d+",!0,!1),B.b("^[^\\d$]*\\$?\\d+ (?:e |, )?(?:no|non|invece di|al posto di|anziche) ",!0,!1),B.b("(?:^| )(?:no|non|invece di|al posto di|da) (?:sono |erano |ee |era )?\\$?\\d+(?: ma| bensi)?|\\d (?:a|ma) \\$?\\d+",!0,!1),B.b("(?:^| )(?:esatti|precisi|esattamente|in totale|in tutto|meglio|metti|facciamo|dovrebbero? essere|dovevano essere)(?= |$)",!0,!1),B.b("^(?:di|da|in) (?:(?:questo|questa|questi|queste|quello|quella|quelli|quelle)|cui|qui|li_|quest importo)(?: |$)|^(?:inclus[oaie]|compres[oaie]|di cui) |^\\$?\\d+ (?:di (?:questi|quelli|questo|quello|cui)|(?:erano|sono|era) (?:di|per|del|della|dei))(?= )",!0,!1),B.b("(?:^| )(?:un entrata|entrata|un rimborso|un accredito|me li hanno dati|me l hanno dato)(?= |$)",!0,!1),B.b("(?:^| )(?:una spesa|un uscita)(?= |$)",!0,!1),B.b("(?:^| )(?:arrotonda(?:l[oa])?|arrotondat[oa])(?= |$)",!0,!1),B.b("^(?:(?:(?:metti|metter|cambia|cambiar|correggi|sposta|spostar|passa|segna|segnar|lascia|alza|abbassa|porta|marca)l[oaie]|metti|segnal[oaie]|segna|cambial[oaie]|cambia|passal[oaie]|spostal[oaie]|sposta|va|vanno|ee|sono|questo|quello|questa|quella|era|dovrebbe|essere|andare|conta|meglio|lo|la) )*(?:in|nel|nello|nella|nei|negli|nelle|a|ad|al|allo|alla|ai|agli|alle|da|dal|dallo|dalla|dai|dagli|dalle|come|sotto|dentro|per)(?= )",!0,!1),B.b("^(?:(?:chiamal[oa]|si chiama|che si chiami|chiamata|ee|sarebbe|meglio|con il nome|di nome|per|metti) )*((?:[a-z][^ ]+)(?: (?:e |di |del )?[a-z][^ ]+)?)$",!0,!1),E.dK("sbagliato sbagliata errore corretto corretta giusto giusta cambia cambialo cambiala correggi correggilo mettilo mettila mettili mettile segnalo segnala passalo passala spostalo spostala lascialo lasciala lascia metti passa sposta fallo falla alzalo abbassalo portalo categoria spesa movimento voce lista essere dovrebbe volta volte meta tra fra diviso divisa dividiamo dividi dividilo dividila dividere romana condiviso abbiamo sconto buono coupon mancia incluso inclusa compreso compresa iva esatti precisi arrotonda arrotondalo entrata aggiungi aggiungici somma sottrai togli toglici perfetto benissimo ottimo pronto figo divertente fame sete caldo freddo pioggia bellissimo attenzione problema momento sicuro dubbio colpa scherzo verita abbastanza pieno piena sbaglio confuso confusa carissimo buonissimo buonissima carta avevamo accordo ricordo sapevo sembra scontrino importo meglio chiamalo chiamala chiama ripeti raddoppia raddoppialo parte vediamo contiamo totale metterlo metterla metterli spostarlo cambiarlo restanti resto bonta invece anziche posto\n"),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:e|ed|o|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|il|lo|la|l|i|gli|le|un|uno|una|col|con|per|tra|fra|che|ogni|tutti|tutte|pi\xf9|meno|eh|ehm|em|mmm|no|scusa|anzi|cio\xe8|dico|aspetta|ma|per\xf2|poi|dopo|anche|inoltre|ho|abbiamo|mi|era|erano|\xe8|sono|speso|pagato|comprato|preso|cancella|elimina|togli|cambia|correggi|metti|mettilo|crea|aggiungi|nuova|nuovo|categoria|chiamata|quasi|circa|restituito|nota|questa|questo|hanno|ha|ci|gli|di questi|di quelli|di cui|dell'|all'|dall'|nell'|l'|un'|d')[\\s.,!?\u2026]*$",!1,!1),B.b("(?:^| )(?:unisci(?:l[oaie])?|mett[ie](?:re)? tutt[oaie] insieme|metti(?:l[oaie])? insieme|in una sola|in un solo|raggruppa(?:l[oaie])?|accorpa(?:l[oaie])?|somma(?:l[ie]| tutto))(?= |$)",!0,!1),B.b("^(?:no )?(?:lascial[oaie](?: li_| stare)?|meglio di no|meglio no|non (?:lo |la )?(?:cancellare|togliere|eliminare|cancellarl[oaie]|toglierl[oaie]|eliminarl[oaie])|tienil[oaie])$",!0,!1),B.b("^\\W*(?:(?:e|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|col|con|per|scorso|scorsa|fino|che)\\s|(?:all|dall|dell|nell|sull)')",!1,!1),B.b("^\\W*(?:(?:eh|ehm|em|allora|e|questo|quello|erano|era|sono|\xe8|per|circa|credo|che|costato|costava|costa|venuto|fa|fanno|come|ho|pagato|speso|stati)\\W+)*(?:\u20ac\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euro)?(?:\\s*(?:e\\s+)?\\d{1,2}(?:\\s*centesimi)?)?(?:\\W+(?:credo|per favore|pi\xf9 o meno|circa))*\\W*$",!1,!1),B.b("^\\W*(?:(?:alle|verso le|dalle|fino alle|sulle|dopo le|prima delle|per le)\\s+(?:\\d{1,2}(?:[:.]\\d\\d)?|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)|all'una)(?:\\s+e\\s+(?:mezza|mezzo|un quarto|\\d\\d))?(?:\\s+(?:(?:di|del)\\s+(?:mattina|mattino|pomeriggio|sera|notte)|con\\s+\\S+|(?:in|da|dal|al|a)\\s+\\S+(?:\\s+\\S+)?))?\\W*$",!1,!1),B.b("^\\W*(?:(?:e|ma)\\s+)?la\\s+prossima(?:\\s+volta)?(?![a-z\xe0-\xff])(?!\\s+(?:semana|settimana|mes)).*$|^\\W*(?:(?:aspetta|un|attimo|momento|secondo|vediamo|eh+|ehm+|em+|mm+|hm+|ah|oh|beh|allora|dunque|fammi|vedere|pensare|guardo|controllo|quanto (?:era|costava|ho speso|\xe8 costato)|cos'altro|che altro|com'era|ok|okay|va bene|grazie|basta cos\xec|\xe8 tutto|tutto qui|nient'altro|ecco)\\W*)+$|^\\W*(?:(?:s\xec|no|ehi|oh|dai|ok|amore|tesoro|mamma|pap\xe0)\\W+)*(?:arrivo(?: subito)?|sto arrivando|(?:adesso |ora )?ti (?:chiamo|richiamo)(?: (?:dopo|pi\xf9 tardi|io))?|amore|tesoro|che dici|cosa dici|non ti sento|mi senti)\\W*$|^\\W*(?:(?:al|alla|in)\\s+)?(?:il\\s+|la\\s+|l')?(?:binario|pompa|porta|uscita|fila|posto|camera|stanza|corsia|cassa|sala|gate|interno)\\s+(?:numero\\s+)?\\d{1,3}(?:\\W+(?:per favore|grazie))?\\W*$|^\\W*(?:(?:al|in)\\s+)?(?:il\\s+)?(?:tavolo|piano)\\s+(?:numero\\s+)?\\d{1,2}(?:\\W+(?:per favore|grazie))?\\W*$|^[^\\d]*(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:ha|hanno|ho|compie|compiono|compio)\\s+\\d{1,2}\\s+anni\\W*$|^[^\\d]*(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:parte|partono|arriva|arrivano|inizia|comincia|apre|aprono|chiude|chiudono|ci vediamo)\\s+(?:alle?|all'|tra|fra)\\s*\\d{1,2}(?:[:.]\\d\\d)?(?:\\s+(?:minuti|ore|e mezza|e un quarto))?\\W*$|^[^\\d]*(?:ti|vi|la)\\s+(?:chiamo|richiamo)\\s+(?:tra|fra)\\s+\\d{1,2}\\s+minuti\\W*$|^[^\\d]*(?:batteria|telefono|cellulare)\\s+(?:\xe8\\s+)?al\\s+\\d{1,2}\\s*(?:%|per\\s*cento)\\W*$|^\\W*(?:(?:fuori|oggi)\\s+)?(?:ci sono|fanno|fa)\\s+\\d{1,2}\\s+gradi(?:\\s+[a-z]+)?\\W*$",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:restituito|ridato|ridati|dato|dati|pagato|pagati|incassato|speso|spesi|prestato|donato|guadagnato|vinto|perso)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]).*\\d|[\u20ac$]\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:euro|centesimi)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|^\\W*(?:e|anche|inoltre)\\s+(?:(?:per|di|da|in|il|la|un|una|i|le)\\s+|(?:l|un)')*[a-z\xe0\xe8\xe9\xec\xf2\xf9]{4,}\\s+\\d[\\d.,]*\\W*$",!1,!1),B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:il|dal|al)\\s+(?:giorno\\s+)?|giorno\\s+|l')\\d{1,2}\\W*$",!1,!1))},
a9v:function a9v(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8){var _=this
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
_.fy=x
_.go=a0
_.id=a1
_.k1=a2
_.k2=a3
_.k3=a4
_.k4=a5
_.p1=a6
_.p2=a7
_.p3=a8
_.p4=a9
_.R8=b0
_.RG=b1
_.x1=b2
_.x2=b3
_.xr=b4
_.y1=b5
_.aL=b6
_.bg=b7
_.H=b8
_.a1=b9
_.a9=c0
_.al=c1
_.ak=c2
_.au=c3
_.ah=c4
_.aO=c5
_.b0=c6
_.aP=c7
_.be=c8
_.cK=c9
_.cQ=d0
_.cF=d1
_.cG=d2
_.ba=d3
_.b3=d4
_.cH=d5
_.dl=d6
_.cY=d7
_.aQ=d8
_.du=d9
_.eD=e0
_.dU=e1
_.ex=e2
_.P=e3
_.eE=e4
_.M=e5
_.ab=e6
_.X=e7
_.bb=e8
_.bo=e9
_.cn=f0
_.d9=f1
_.ho=f2
_.fe=f3
_.dN=f4
_.eW=f5
_.ee=f6
_.dV=f7
_.h9=f8},
aPM:function aPM(){},
aPN:function aPN(){},
aPO:function aPO(){},
aPX:function aPX(){},
aPY:function aPY(){},
aPZ:function aPZ(){},
aQ_:function aQ_(){},
aQ0:function aQ0(){},
aQ1:function aQ1(){},
aQ2:function aQ2(){},
aQ3:function aQ3(){},
aPP:function aPP(){},
aPQ:function aPQ(){},
aPR:function aPR(){},
aPS:function aPS(){},
aPT:function aPT(){},
aPU:function aPU(){},
aPV:function aPV(){},
aPW:function aPW(){},
cW(d){return B.b(d,!1,!1)},
d1_(d){var x=B.aZ(d,null)
return x==null?D.b.bt(C.cKM,d.toLowerCase()):x},
ki(d){var x=B.b("[\u20ac$]",!0,!1),w=B.C(d,x,"")
if(D.c.j(w,",")){x=B.C(w,".","")
x=B.C(x,",",".")}else{x=B.b("\\.(?=\\d{3}(?!\\d))",!0,!1)
x=B.C(w,x,"")}return B.cI(x)},
awS(d,e,f,g){var x,w=A.ki(e)-A.ki(f)
if(w>0){x=D.h.ao(w,2)
x=B.C(x,".",",")+" euro"+g}else{x=d.h(0,0)
x.toString}return x},
efW(d){var x=$.Aw()
return x.z.h(0,x.h_(d))!=null},
cHY:function cHY(){},
cHZ:function cHZ(){},
cI_:function cI_(){},
cIa:function cIa(){},
cIl:function cIl(){},
cIw:function cIw(){},
cIH:function cIH(){},
cIS:function cIS(){},
cJ_:function cJ_(){},
cJ0:function cJ0(){},
cJ1:function cJ1(){},
cI0:function cI0(){},
cI1:function cI1(){},
cI2:function cI2(){},
cI3:function cI3(){},
cI4:function cI4(){},
cI5:function cI5(){},
cI6:function cI6(){},
cI7:function cI7(){},
cI8:function cI8(){},
cI9:function cI9(){},
cIb:function cIb(){},
cIc:function cIc(){},
cId:function cId(){},
cIe:function cIe(){},
cIf:function cIf(){},
cIg:function cIg(){},
cIh:function cIh(){},
cIi:function cIi(){},
cIj:function cIj(){},
cIk:function cIk(){},
cIm:function cIm(){},
cIn:function cIn(){},
cIo:function cIo(){},
cIp:function cIp(){},
cIq:function cIq(){},
cIr:function cIr(){},
cIs:function cIs(){},
cIt:function cIt(){},
cIu:function cIu(){},
cIv:function cIv(){},
cIx:function cIx(){},
cIy:function cIy(){},
cIz:function cIz(){},
cIA:function cIA(){},
cIB:function cIB(){},
cIC:function cIC(){},
cID:function cID(){},
cIE:function cIE(){},
cIF:function cIF(){},
cIG:function cIG(){},
cII:function cII(){},
cIJ:function cIJ(){},
cIK:function cIK(){},
cIL:function cIL(){},
cIM:function cIM(){},
cIN:function cIN(){},
cIO:function cIO(){},
cIP:function cIP(){},
cIQ:function cIQ(){},
cIR:function cIR(){},
cIT:function cIT(){},
cIU:function cIU(){},
cIV:function cIV(){},
cIW:function cIW(){},
cIX:function cIX(){},
cIY:function cIY(){},
cIZ:function cIZ(){},
cBd(d){var x,w,v,u,t=$.dTH(),s=t.h(0,d)
if(s!=null)return s
x=B.b("^(?:(mille)|(.+)mila)(.*)$",!0,!1).q(d)
if(x==null)return null
w=x.b
v=w[1]!=null?1:t.h(0,w[2])
w=w[3]
u=w.length===0?0:t.h(0,w)
return v==null||v===0||u==null?null:v*1000+u},
d1T(d,e){var x,w,v,u,t,s=e<d.length?A.cBd(d[e]):null
if(s==null)return null
x=e+1
w=d.length
if(x<w&&d[x]==="mila"&&s>1){v=s*1000;++x}else v=s
if(v===1000&&x+1<w&&d[x]==="e"){u=A.cBd(d[x+1])
if(u!=null&&u>=100&&u<1000)return new B.d(x+2-e,v+u)}if(v>=1000&&D.e.S(v,1000)===0&&x<d.length){u=A.cBd(d[x])
if(u!=null&&u>=100&&u<1000){v+=u;++x}}if(D.e.S(v,100)===0&&v>=100&&x<d.length){t=A.cBd(d[x])
if(t!=null&&t>1&&t<100){v+=t;++x}}return new B.d(x-e,v)},
elP(d){var x,w,v,u,t,s,r,q,p=null,o={},n=B.b("[\u2018\u2019\xb4`]",!0,!1)
n=B.C(d,n,"'")
x=B.b('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1)
o.a=B.C(n,x," ")
$.dT2().aJ(0,new A.cJ2(o))
n=o.a
x=$.dOC()
n=B.C(n,x," ")
x=$.dRG()
o.a=B.C(n,x," ")
w=B.c([],y.t)
v=new A.cJ4(w)
u=B.ap(o.a,B.b("(?<![a-z\xe0-\xf9])(l|dell|all|dall)'(?=\\d)",!1,!1),new A.cJ3(),p)
o.a=u
for(n=$.dV5().b7(0,u),n=new B.dM(n.a,n.b,n.c),x=y.F;n.k();){t=n.d
if(t==null)t=x.a(t)
s=t.b
r=s[0]
r.toString
q=D.c.V(r)
if(s[2]!=null)A.egz(w,t,q)
else{s=B.b("^[.,;:!?]$",!0,!1)
if(s.b.test(q))w.push(new G.ax(F.bn,q,B.er(",;:",q,0)?",":".",0,p,!1,!1,!1,0,p,!1,p,!1,!1))
else v.$1(q)}}return new G.kW(A.eiE(A.eiJ(A.eiP(w))))},
eiE(d){var x,w,v,u,t,s,r,q,p,o
for(x=y.t,w=0;v=w+1,v<d.length;w=v){u=B.b("^tutt[ei]$",!0,!1)
t=d[w]
s=!1
if(u.b.test(t.c))if(d[v].c==="e"){u=w+2
if(u<d.length){u=d[u]
t=u.e
u=(t==null?0:t)>1&&!u.f}else u=s}else u=s
else u=s
if(u){u=w+3
D.b.de(d,w,u,B.c([G.h9(G.fU(D.b.b_(d,w,u)),"tutti",!0)],x))
continue}u=w+2
t=!1
if(u<d.length){s=B.b("^(?:gli|le|i)$",!0,!1)
r=d[w]
if(s.b.test(r.c)){s=B.b("^(?:prim|ultim)[ei]$",!0,!1)
r=d[v]
if(s.b.test(r.c)){s=d[u]
r=s.e
q=r==null
if((q?0:r)>1)t=(q?9:r)<6&&!s.f}}}if(t){t=w+3
s=G.fU(D.b.b_(d,w,t))
r=d[v].c[0]==="p"?"first":"last"
D.b.de(d,w,t,B.c([G.h9(s,r+"_"+B.e(d[u].e),!0)],x))
continue}p=d[v]
t=B.b("^(?:le|i)$",!0,!1)
s=d[w]
r=!0
if(t.b.test(s.c))if(!p.f){t=p.e
if((t==null?0:t)>=2){t.toString
t=t>5}else t=r}else t=r
else t=r
if(t)continue
if(w>0){t=B.b("^(?:tra|fra|per|in)$",!0,!1)
s=d[w-1]
t=t.b.test(s.c)}else t=!1
if(t)continue
if(u<d.length){t=B.b("^(?:cose|spese|voci)$",!0,!1)
s=d[u]
t=t.b.test(s.c)}else t=!1
if(t)D.b.dK(d,u)
o=u<d.length?d[u]:null
if(o!=null){t=o.a
s=!0
if(t!==F.T)if(!(t===F.am&&!o.w)){t=o.c
t=t==="e"||D.c.ad(t,"de")||t==="di"}else t=s
else t=s}else t=!1
if(t)continue
D.b.de(d,w,u,B.c([G.h9(d[w].b+" "+p.b,"tutti",!0)],x))}return d},
egz(d,e,f){var x,w,v,u,t,s,r,q=null,p=e.b,o=p[2]
o.toString
x=p[4]
w=x==null?q:D.c.V(x).toLowerCase()
if(w==="%"){d.push(I.t3)
return}if(w!=null&&D.c.j("\xba\xaa\xb0",w)){d.push(G.h9(f,o+"_",!0))
return}v=p[1]!=null||p[3]!=null
u=B.b("[.,:'](\\d{1,2})$",!0,!1).q(o)
p=u==null
if(p)x=o
else x=D.c.R(o,0,u.b.index)
t=B.b("[.,]",!0,!1)
s=B.C(x,t,"")
x=s.length
if(x>7){d.push(G.h9(f,"long_number",!0))
return}r=B.as(s,q)*100
if(!p){t=u.b[1]
t.toString
r+=B.as(D.c.nz(t,2,"0"),q)}if(w==="k")d.push(G.eP(F.T,f,r*1000,0,!1,"",!0,!1,!1,q,q,q,!0))
else if(!p||x!==o.length)d.push(G.eP(F.T,f,r,0,!1,"",!0,!1,!1,q,q,q,!0))
else d.push(G.eP(F.T,f,r,0,!1,"",v,!1,!1,q,B.as(s,q),q,!1))},
eiP(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],y.t)
for(x=y.s,w=0;w<a0.length;++w){v=a0[w]
if(v.a!==F.am){d.push(v)
continue}u=B.aD(d)
t=v.c
s=!1
if(t==="mila")if((u==null?e:u.e)!=null)if(!u.r){s=u.e
s.toString
s=s<1000}if(s){d.pop()
t=u.e
t.toString
r=t*1000
q=w+1
p=q<a0.length?a0[q].e:e
if(p!=null&&p>=100&&p<1000){r+=p
w=q}d.push(new G.ax(F.T,u.b+" mila","",r*100,r,!1,!0,!1,0,e,!1,e,!1,!1))
continue}o=B.c([],x)
n=w
for(;;){if(!(n<a0.length&&a0[n].a===F.am))break
o.push(a0[n].c);++n}m=A.d1T(o,0)
if(m!=null){s=!1
if(t==="sei")if(w>0){s=B.b("^(?:tu|ci)$",!0,!1)
l=a0[w-1]
s=s.b.test(l.c)}}else s=!0
if(s){d.push(v)
continue}k=m.a
r=m.b
s=o.length
j=s>k?o[k]:""
if(r<2&&k===1){i=s>2?A.d1T(o,2):e
s=w+2
h=s<a0.length?a0[s].e:e
g=o.length>1?A.d1T(o,1):e
s=$.a3o()
f=!0
if(!s.b.test(j)){s=$.d6z()
if(!s.b.test(j)){t=t==="uno"
if(t)if(j==="e"){s=!0
if(i!=null){l=i.b
l=l>=5&&l<100}else l=!1
if(!l)if(!(h!=null&&h>=5&&h<100))s=o.length>2&&o[2]==="mezzo"}else s=!1
else s=!1
if(!s)t=t&&g!=null&&g.b>=10
else t=f
f=t}}if(!f){d.push(v)
continue}}d.push(new G.ax(F.T,G.fU(D.b.b_(a0,w,w+k)),"",r*100,r,!1,r>=100,!1,0,e,!1,e,!1,!1))
w+=k-1}return d},
eiJ(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="^[a-z]",a2=B.c([],y.t),a3=new A.cAT(a6),a4=new A.cB1(a6),a5=new A.cAX()
for(x=0;x<a6.length;++x){w=a6[x]
if(w.a!==F.T){a2.push(w)
continue}v=w.e
if(v==null){a2.push(w)
v=$.a3o()
u=x+1
t=a3.$1(u)
if(v.b.test(t))x=u
continue}t=$.d6z()
s=x+1
r=a3.$1(s)
t=t.b
if(t.test(r)){a2.push(a5.$2(w.b,v))
x=s
continue}if(!w.f){r=$.a3o()
q=a3.$1(s)
p=r.b.test(q)}else p=!0
r=$.a3o()
q=a3.$1(s)
r=r.b
if(r.test(q))++s
if(J.q(a3.$1(s),"e")){q=B.b("^mezz[oa]$",!0,!1)
o=a3.$1(s+1)
q=q.b.test(o)}else q=!1
if(q){a2.push(a5.$2(w.b,w.d+50))
x=s+1
u=x+1
v=a3.$1(u)
if(r.test(v))x=u
continue}q=B.b("^(?:e|virgola|punto|con)$",!0,!1)
o=a3.$1(s)
n=q.b.test(o)?s+1:s
q=a4.$1(n)
m=(q==null?null:q.e)===0&&a4.$1(n+1)!=null
if(m)++n
l=a4.$1(n)
if(l!=null){q=l.e
q.toString
q=q<100&&v<1e4}else q=!1
if(q){u=n+1
q=a3.$1(u)
k=t.test(q)
t=l.e
t.toString
j=!0
if(t<10)if(!m){q=B.b("^\\d\\d$",!0,!1)
o=l.b
q=q.b.test(o)
j=q}if(!l.f){q=a3.$1(u)
i=r.test(q)}else i=!0
q=B.b("^(?:giorno|il|del|dal|al|tra|fra|sono|ogni)$",!0,!1)
o=x-1
h=a3.$1(o)
g=q.b.test(h)
f=a3.$1(s)
A:{if("virgola"===f||"punto"===f){q=!0
break A}q=!1
if("e"===f||"con"===f){if(!k){if(j)if(!g)q=(!i||!p)&&!A.egJ(a6,x,n,p,i)}else q=!0
break A}if(j)if(!g)if(!J.q(a3.$1(o),"no"))if(!i||!p){o=B.b(a1,!0,!1)
h=w.b
e=G.dq(h)
o=o.b.test(e)
e=B.b(a1,!0,!1)
d=G.dq(l.b)
if(o===e.b.test(d)){o=$.d7s()
e=a3.$1(u)
if(!o.b.test(e)){if(!p){q=B.b(a1,!0,!1)
h=G.dq(h)
q=!q.b.test(h)&&A.dhO(a6,x)&&A.d1E(a6,u)}else q=!1
q=!q}}}break A}if(q){a0=J.q(a3.$1(s),"virgola")||J.q(a3.$1(s),"punto")
v=l.b
if(a0&&!j)t*=10
a2.push(a5.$2(w.b+" "+v,w.d+t))
if(!k){v=a3.$1(u)
v=r.test(v)}else v=!0
x=v?u:n
continue}}a2.push(p?new G.ax(F.T,w.b,"",w.d,v,!0,w.r,!1,0,null,!1,null,!1,!1):w)
x=s-1}return a2},
egJ(d,e,f,g,h){var x,w,v=f+1,u=!1
if(h)if(v<d.length){u=$.a3o()
x=d[v]
u=u.b.test(x.c)}if(u)++v
if(v>=d.length||d[v].a!==F.am)return!1
u=$.d7s()
x=d[v]
if(u.b.test(x.c))return!0
u=!1
if(d[v].c==="in"){x=v+1
if(x<d.length){u=B.b("^(?:piu|meno)$",!0,!1)
x=d[x]
u=u.b.test(x.c)}}if(u)return!0
u=v+1
if(u<d.length&&d[u].c==="cui")return!1
u=B.b("^(?:di|per|del|della|dei|delle)$",!0,!1)
x=d[v]
w=u.b.test(x.c)
if(!A.dhO(d,e))return!1
if(g&&!w)return A.d1E(d,v)
return w||A.d1E(d,v)},
dhO(d,e){var x,w,v
if(e>0&&d[e-1].c==="e")return!1
for(x=e-1;x>=0;--x){w=d[x]
v=w.a
if(v===F.T||v===F.bn)return!1
if(v===F.am&&!w.w)return!0}return!1},
d1E(d,e){var x,w,v=d.length
if(e<v){x=d[e]
x=x.a!==F.am||x.w}else x=!0
if(x)return!1
w=e
for(;;){if(!(w<v&&d[w].a!==F.bn))break
if(d[w].a===F.T)return!1;++w}return!0},
csE:function csE(){},
csD:function csD(d,e,f){this.a=d
this.b=e
this.c=f},
cJ2:function cJ2(d){this.a=d},
cJ4:function cJ4(d){this.a=d},
cJ3:function cJ3(){},
cAT:function cAT(d){this.a=d},
cB1:function cB1(d){this.a=d},
cAX:function cAX(){},
ecY(d,e,f,g){var x,w,v,u=B.H(y.N)
for(x=g.split(","),w=x.length,v=0;v<w;++v)u.D(0,D.c.V(x[v]))
x=$.Av()
u.C(0,x.h(0,d).b)
return new E.u2(e,u,x.h(0,d).c)},
elO(d){var x,w,v,u,t,s=C.dIy.h(0,d)
if(s!=null)return s
x=d.length
if(x<4||$.d7d().j(0,d))return d
w=x>5
if(w){v=B.b("ist[ie]$",!0,!1)
v=v.b.test(d)}else v=!1
if(v)return D.c.R(d,0,x-1)+"a";--x
u=d[x]
t=D.c.R(d,0,x)
if(u==="e"||u==="i"){x=t+"e"
if($.d7d().j(0,x))return x
v=!1
if(w)if(!D.c.bJ(t,"ment")){w=$.dSq()
w=w.b.test(t)}else w=v
else w=v
if(w)return x
if(D.c.bJ(t,"ch")||D.c.bJ(t,"gh"))t=D.c.R(t,0,t.length-1)}A:{if("e"===u){x="a"
break A}if("i"===u){x="o"
break A}if("a"===u||"o"===u){x=u
break A}x=null
break A}if(x==null)return d
w=t.length
return(w>4&&D.c.bJ(t,"i")?D.c.R(t,0,w-1):t)+x},
di3(d){var x=B.b("(?<![a-z])(?:l|d|dell|all|nell|un)'",!0,!1)
return B.C(d,x,"")}},C
J=c[1]
B=c[0]
D=c[2]
H=c[38]
K=c[37]
G=c[25]
F=c[40]
L=c[45]
E=c[23]
I=c[42]
M=c[46]
A=a.updateHolder(c[18],A)
C=c[47]
A.a9v.prototype={
gez(){return $.Aw()},
f_(d){return A.elP(d)},
wg(d){var x=G.dq(d)
return G.h9(d,x,$.Aw().b.j(0,x)||x==="&")},
tk(d,e){return A.elN(d,e)},
Sf(d,e){return A.djR(d,e)},
OK(d){var x,w=B.b("(?<![^ ])(?:(?:il |al |l )?(?:giorno )?(\\d{1,2}_?|primo|ultimo))(?![^ ])",!0,!1).q(d)
if(w==null)x=null
else{x=w.b[1]
x.toString
x=A.M2(x)}return x},
Hp(d){var x=B.b("[eis]$",!0,!1)
return x.b.test(d)||$.dn8().j(0,d)},
J1(d){return D.p},
FO(d){var x=B.b("[aeio]$",!0,!1)
return x.b.test(d)?B.f5(D.c.R(d,0,d.length-1))+"[aeio]":B.f5(d)},
gIZ(){return $.e_l()},
gjR(d){return this.a},
gSg(){return this.b},
gQu(){return this.c},
gRS(){return this.d},
gQA(){return this.e},
gIE(){return this.r},
gS4(){return this.w},
gQo(){return this.x},
gP6(){return this.y},
gQD(){return this.z},
gPw(){return this.Q},
gQd(){return"categoria"},
gQv(){return this.at},
gSm(){return this.ax},
gHb(){return this.ay},
gQc(){return this.ch},
grk(){return this.CW},
gSs(){return this.cx},
gQz(){return this.cy},
gRj(){return C.cHA},
gHS(){return"di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|sui|sugli|sulle|con|col|per|tra|fra|verso|via|e|no|non|tutto|entrambi|tutti|tutte|,|\\.|!!?|@|^"},
gCm(){return"(?:il|lo|la|l|i|gli|le|mio|mia|miei|un|una|nostro|nostra)(?: mio| mia| miei| nostro)?"},
gRk(){return this.fr},
gFX(){return"(?:revolut|satispay|postepay|hype|n26|intesa|intesa sanpaolo|unicredit|fineco|bper|bnl|ing|mediolanum|isybank|buddybank|widiba|illimity|banco posta|bancoposta|sella|wise|bunq|klarna|apple pay|google pay|paypal|pay pal|contanti|risparmi|risparmio|conto(?: [a-z]+)?|carta(?: [a-z]+)?|libretto|salvadanaio|nexi)"},
gSc(){return this.fy},
gPZ(){return this.go},
gJ2(){return this.id},
gPy(){return this.k1},
gIC(){return this.k2},
gQx(){return this.k3},
gw8(){return this.k4},
gId(){return"Mancia"},
gz4(){return this.p1},
gSu(){return this.p2},
gOR(){return this.p3},
gS3(){return this.p4},
gQr(){return this.R8},
gO4(){return this.RG},
gyj(){return"da|dal|dallo|dalla|dai|dagli|dalle|di|del|dello|della|dei|degli|delle"},
gw9(){return"a|ad|al|allo|alla|ai|agli|alle|su|sul|sullo|sulla|sui|sugli|sulle|verso|per"},
gyt(){return"in|nel|nello|nella|nei|negli|nelle"},
gxI(){return this.x1},
gIY(){return this.x2},
gR2(){return this.xr},
gHH(){return this.y1},
gQ9(){return"(?:l |lo |la |li |le )?(?:era|erano|ee|sono|ee stat[oaie]|sono stat[oaie]|ee costat[oaie]|sono costat[oaie]|ee venut[oaie]|sono venut[oaie]|costava|ho pagat[oaie]|va|vanno|anche|metti|cambia)"},
gyy(){return this.aL},
gjz(){return this.bg},
goW(){return this.H},
gwd(){return this.a1},
gDb(){return this.a9},
gz6(){return this.al},
gIa(){return this.ak},
gI0(){return"(?:(?:quell[oa]|il|lo|la|l|i|gli|le|un|uno|una|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|a|ad|al|allo|alla|ai|agli|alle|in|nel|nello|nella|nei|negli|nelle|mio|mia|che|roba) )*"},
gRA(){return this.au},
gGF(){return this.ah},
gR1(){return this.aO},
gNZ(){return this.b0},
gC8(){return this.aP},
gHV(){return this.be},
gtX(d){return this.cK},
gD2(){return this.cQ},
gQw(){return this.cF},
gQy(){return this.cG},
gSr(){return this.ba},
gRc(){return this.b3},
gJe(){return this.cH},
gO0(){return this.dl},
gSb(){return this.cY},
gHz(){return this.aQ},
gHi(){return this.du},
gPs(){return this.eD},
gIJ(){return this.dU},
gPd(){return this.ex},
gHL(){return this.P},
gQC(){return this.eE},
gQB(){return this.M},
gRU(){return this.ab},
gCp(){return this.X},
gRH(){return this.bb},
gzu(){return this.bo},
gvQ(){return this.cn},
gQp(){return this.d9},
gQa(){return this.ho},
gCV(){return this.fe},
gCj(){return this.dN},
gOn(){return this.eW},
gSq(){return this.ee},
gQn(){return this.dV},
gPa(){return this.h9}}
var z=a.updateTypes(["A<ax>(cJ,A<ax>)","A<ax>?(cJ,A<ax>)","r(ax)","~(j,A<ax>?(cJ,A<ax>))","A<ax>(l,A<ax>)","A<ax>(eb,l,A<ax>{start:a0?})","A<ax>?(j,A<ax>[l])","A<ax>?(j?,j,A<ax>)","A<ax>?(ax,a0?)","ax?(l)","ax(j,l)","r(j)","j(j)"])
A.cHA.prototype={
$1(d){var x=this.a
return D.e.a7(B.fm(B.M(x),B.W(x),B.ac(x),0,0,0,0,0).dn(B.fm(B.M(d),B.W(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:89}
A.cHX.prototype={
$2(d,e){return B.c([G.eP(F.ci,G.fU(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],y.t)},
$S:z+4}
A.cHW.prototype={
$2(d,e){return this.a.bV(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1),e)},
$S:z+3}
A.cHB.prototype={
$2(d,e){return B.c([],y.t)},
$S:z+0}
A.cHC.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cHD.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cHO.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cHP.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cHQ.prototype={
$2(d,e){return B.c([],y.t)},
$S:z+0}
A.cHR.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cHS.prototype={
$2(d,e){var x,w=this,v=d.b,u=v[1]
u.toString
x=B.aZ(u,null)
if(x==null)x=1
u=w.a
switch(v[2][0]){case"m":v=w.c
v=u.$2(w.b.$1(A.ow(B.M(v),B.W(v)-x,B.ac(v))),e)
break
case"a":v=w.c
v=u.$2(w.b.$1(A.ow(B.M(v)-x,B.W(v),B.ac(v))),e)
break
case"s":v=u.$2(x*7,e)
break
default:v=u.$2(x,e)
break}return v},
$S:z+0}
A.cHT.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cHU.prototype={
$2(d,e){var x=d.b,w=x[1]
x=C.qw.h(0,w==null?x[2]:w)
x.toString
return this.a.$2(B.dD(this.b)-x+7,e)},
$S:z+0}
A.cHV.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cHE.prototype={
$2(d,e){var x,w=d.b,v=w[1]
w=C.qw.h(0,v==null?w[2]:v)
w.toString
x=D.e.S(w-B.dD(this.a),7)
w=x===0?-7:-x
return this.b.$2(w,e)},
$S:z+0}
A.cHF.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cHG.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cHH.prototype={
$2(d,e){var x,w,v=this,u=d.b,t=u[2]
t.toString
x=A.M2(t)
if(x==null)return null
t=C.kM.h(0,u[3])
t.toString
u=u[4]
u=B.aZ(u==null?"":u,null)
w=A.ow(u==null?B.M(v.a):u,t,x)
u=v.a
if(w.e3(u))w=A.ow(B.M(u)-1,t,x)
return v.b.$2(v.c.$1(w),e)},
$S:z+1}
A.cHI.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cHJ.prototype={
$2(d,e){var x=this.c
return this.a.$2(this.b.$1(A.ow(B.M(x),B.W(x)-1,B.ac(x))),e)},
$S:z+0}
A.cHK.prototype={
$2(d,e){var x,w,v,u,t=d.b,s=C.kM.h(0,t[2])
s.toString
x=this.a
w=s>B.W(x)?1:0
v=B.M(x)-w
t=t[1]
switch(t==null?null:t[0]){case"m":t=B.al(v,s,15,0,0,0,0)
break
case"f":t=B.al(v,s+1,0,0,0,0,0)
break
default:t=B.al(v,s,1,0,0,0,0)
break}u=this.b.$1(t)
return u>=0&&u<92?this.c.$2(u,e):null},
$S:z+1}
A.cHL.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
w=B.aZ(w,null)
if(w==null)w=1
x=x[2]
x.toString
x=D.c.ad(x,"s")?7:1
return this.a.$2(-w*x,e)},
$S:z+0}
A.cHM.prototype={
$2(d,e){var x,w=C.qw.h(0,d.b[1])
w.toString
x=D.e.S(B.dD(this.a)-w,7)
w=x===0?7:x
return this.b.$2(w,e)},
$S:z+0}
A.cHN.prototype={
$2(d,e){var x,w,v,u=this,t=u.a,s=D.b.bt(t.a,D.b.gE(e))
if(s>0){x=B.b("^(?:cancella|elimina|togli|leva|rimuovi|cambia|correggi|annulla|lascia|sono|fuori)$",!0,!1)
t=t.a[s-1]
t=x.b.test(t.c)}else t=!1
if(t)return null
t=d.b[1]
t.toString
w=A.M2(t)
if(w==null)return null
t=u.b
v=A.ow(B.M(t),B.W(t),w)
if(v.e3(t))v=A.ow(B.M(t),B.W(t)-1,w)
return u.c.$2(u.d.$1(v),e)},
$S:z+1}
A.cxO.prototype={
$4$start(d,e,f,g){var x=G.fU(f),w=g==null,v=w?this.a:g
return B.c([G.eP(F.dB,x,0,0,!1,"",!1,!1,!1,null,null,new B.f9(d,e,v,null,!w),!1)],y.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+5}
A.cxJ.prototype={
$2(d,e){return this.a.bV(B.b("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1),e)},
$S:z+3}
A.cxF.prototype={
$3(d,e,f){var x=A.M2(d)
return x==null?null:this.a.$4$start(D.aC,f,e,A.dhV(this.b,x))},
$2(d,e){return this.$3(d,e,1)},
$S:z+6}
A.cwU.prototype={
$2(d,e){return B.c([G.eP(F.dB,G.fU(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],y.t)},
$S:z+0}
A.cwV.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cwW.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null){x=x[2]
x.toString}else x=w
return this.a.$2(x,e)},
$S:z+1}
A.cwX.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cwY.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+1}
A.cwZ.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.cx_.prototype={
$2(d,e){var x=d.b,w=x[2]
w.toString
x=x[1]
x.toString
return this.a.$3(w,e,B.as(x,null))},
$S:z+1}
A.cy3.prototype={
$3(d,e,f){var x,w,v,u=C.kM.h(0,e)
u.toString
x=d==null?1:A.M2(d)
if(x==null)return null
w=this.a
v=A.ow(B.M(w),u,x)
if(v.dO(w))v=A.ow(B.M(w)+1,u,x)
return this.b.$4$start(D.br,1,f,v)},
$S:z+7}
A.cx1.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cx2.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cx3.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cxY.prototype={
$1(d){var x=this.a,w=C.qw.h(0,d)
w.toString
return x.fj(B.cD(D.e.S(w-B.dD(x),7),0,0,0,0,0).a)},
$S:157}
A.cx4.prototype={
$2(d,e){var x=d.b,w=x[1]
w=B.aZ(w==null?"":w,null)
if(w==null)w=1
x=x[2]
x.toString
return this.a.$4$start(D.aO,w,e,this.b.$1(x))},
$S:z+0}
A.cx5.prototype={
$2(d,e){var x,w,v,u=this,t=d.b,s=t[1]
s.toString
x=B.as(s,null)
w=t[2]
A:{v="giorni"===w
if(v&&x===15){t=u.a.$3(D.aO,2,e)
break A}if(v&&D.e.S(x,7)===0){t=u.a.$3(D.aO,D.e.a7(x,7),e)
break A}if(v){t=u.a.$3(D.e7,x,e)
break A}if("settimane"===w){t=u.a.$3(D.aO,x,e)
break A}if("mesi"===w){t=u.a.$3(D.aC,x,e)
break A}t=u.a.$3(D.br,x,e)
break A}return t},
$S:z+0}
A.cx6.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.cvV(this.b,e))},
$S:158}
A.cvV.prototype={
$2(d,e){var x=this.b
return this.a.$3(x.a,x.b,e)},
$S:z+0}
A.cx7.prototype={
$2(d,e){var x,w,v=d.b[1]
v.toString
x=A.M2(v)
w=D.b.gE(e).y
if(x==null||w==null||w.e)return null
return this.a.$4$start(w.a,w.b,e,A.dhV(this.b,x))},
$S:z+1}
A.cx8.prototype={
$2(d,e){var x=B.z(e).i("n<1>"),w=B.x(new B.n(e,new A.cw4(),x),x.i("w.E"))
if(w.length===0)return B.c([D.b.gE(e)],y.t)
x=B.a3(new B.n(w,new A.cw5(),B.z(w).i("n<1>")))
return B.c([x==null?D.b.gE(w):x],y.t)},
$S:z+0}
A.cw4.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cw5.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cx9.prototype={
$2(d,e){var x,w,v,u,t,s,r=this,q=D.b.gE(e).y
if(q==null)return null
x=d.b
w=x[3]
v=A.M2(w==null?"":w)
if(v==null)v=q.e?B.ac(q.c):1
if(x[2]!=null){w=r.a
u=B.al(B.M(w),B.W(w),B.ac(w)+1,0,0,0,0)}else if(x[6]!=null){w=r.a
u=A.ow(B.M(w),B.W(w)+1,v)}else{w=C.kM.h(0,x[4])
w.toString
t=x[5]
s=B.aZ(t==null?"":t,null)
t=s==null
u=A.ow(t?B.M(r.a):s,w,v)
if(t&&u.dO(r.a))u=A.ow(B.M(r.a)+1,w,v)}w=B.x(r.b.$4$start(q.a,q.b,B.c([D.b.gE(e)],y.t),u),y.D)
D.b.C(w,D.b.b_(e,1,e.length-x[1].split(" ").length))
return w},
$S:z+1}
A.cxA.prototype={
$2(d,e){var x=d.y
if(x==null||e==null)return null
return B.c([G.eP(F.dB,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.f9(x.a,x.b,x.c,e,x.e),!1)],y.t)},
$S:z+8}
A.cxa.prototype={
$2(d,e){var x=D.b.gE(e),w=d.b[0]
w.toString
return this.a.$2(x,A.djR(D.c.a8(w,2),this.b))},
$S:z+1}
A.cxc.prototype={
$2(d,e){var x,w,v=d.b,u=v[1]
u.toString
x=B.as(u,null)
u=D.b.gE(e).y
w=u==null?null:u.c
if(w==null)w=this.a
u=D.b.gE(e)
switch(v[2]){case"settimane":v=w.fj(B.cD(7*x-1,0,0,0,0,0).a)
break
case"anni":v=B.al(B.M(w)+x,B.W(w),B.ac(w)-1,0,0,0,0)
break
default:v=B.al(B.M(w),B.W(w)+x,B.ac(w)-1,0,0,0,0)
break}return this.b.$2(u,v)},
$S:z+1}
A.aPM.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aPN.prototype={
$1(d){return""},
$S:0}
A.aPO.prototype={
$1(d){return B.e(d.h(0,1))+" in "+B.e(d.h(0,2))},
$S:0}
A.aPX.prototype={
$1(d){return B.e(d.h(0,2))+" euro diviso in "+B.e(d.h(0,1))},
$S:0}
A.aPY.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.aPZ.prototype={
$1(d){var x,w=$.Aw(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.h_(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.h_(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="non era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.aQ_.prototype={
$1(d){return"la mia parte "},
$S:0}
A.aQ0.prototype={
$1(d){return"di questi "},
$S:0}
A.aQ1.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))},
$S:0}
A.aQ2.prototype={
$1(d){return"erano "},
$S:0}
A.aQ3.prototype={
$1(d){return"mettilo "},
$S:0}
A.aPP.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.aPQ.prototype={
$1(d){return"un altra volta"},
$S:0}
A.aPR.prototype={
$1(d){return"meno "+B.e(d.h(0,1))},
$S:0}
A.aPS.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.aPT.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.aPU.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.aPV.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.aPW.prototype={
$1(d){var x,w,v=$.Aw(),u=d.h(0,2)
u.toString
x=v.z
if(x.h(0,v.h_(u))!=null){u=d.h(0,3)
u.toString
if(x.h(0,v.h_(u))!=null){v=B.b("[,.]",!0,!1)
u=d.h(0,4)
x=d.h(0,5)
w=!1
if(!v.b.test(B.e(u)+B.e(x))){v=d.h(0,5)
v.toString
if(B.as(v,null)>9){v=d.h(0,5)
v.toString
if(B.as(v,null)<100){v=d.h(0,0)
v.toString
v=!D.c.j(v,B.b("\\d\\s+euro\\s+e|\u20ac",!0,!1))}else v=w}else v=w}else v=w}else v=!0}else v=!0
if(v){v=d.h(0,0)
v.toString}else v=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return v},
$S:0}
A.cHY.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cHZ.prototype={
$1(d){return"meno "+B.e(d.h(0,1))},
$S:0}
A.cI_.prototype={
$1(d){var x=d.h(0,1)
return"cancella "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.cIa.prototype={
$1(d){return""},
$S:0}
A.cIl.prototype={
$1(d){return"ho pagato"},
$S:0}
A.cIw.prototype={
$1(d){return B.e(d.h(0,1))+" a met\xe0"},
$S:0}
A.cIH.prototype={
$1(d){return B.e(d.h(0,3))+" euro"},
$S:0}
A.cIS.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.cJ_.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.cJ0.prototype={
$1(d){var x=d.h(0,1)
x.toString
return"diviso in "+(A.d1_(x)+1)},
$S:0}
A.cJ1.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cI0.prototype={
$1(d){return", a met\xe0"},
$S:0}
A.cI1.prototype={
$1(d){var x=d.h(0,1)
if(x==null)x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return"diviso in "+(D.c.ad(x,"t")?3:4)},
$S:0}
A.cI2.prototype={
$1(d){return B.e(d.h(0,3))+" euro"+B.e(d.h(0,2))},
$S:0}
A.cI3.prototype={
$1(d){var x,w,v,u=d.h(0,1)
u.toString
x=d.h(0,4)
x.toString
w=d.h(0,3)
if(w==null)w=""
v=$.Aw()
if(v.z.h(0,v.h_(w))!=null)w=B.e(d.h(0,2))+" "+B.e(d.h(0,3))
else{w=d.h(0,2)
w.toString}return A.awS(d,u,x,w)},
$S:0}
A.cI4.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cI5.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.ki(w)
x=d.h(0,2)
x.toString
x=D.h.ao(w*(100-B.as(x,null))/100,2)
return B.C(x,".",",")+" euro"},
$S:0}
A.cI6.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.ki(w)
x=d.h(0,2)
x.toString
x=D.h.ao(w*(100-B.as(x,null))/100,2)
return B.C(x,".",",")+" euro"},
$S:0}
A.cI7.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.awS(d,w,x,"")},
$S:0}
A.cI8.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.ki(w)
x=d.h(0,1)
x.toString
if(w*2>A.ki(x)){w=d.h(0,2)
w.toString
w=A.ki(w)
x=d.h(0,1)
x.toString
x=w<A.ki(x)
w=x}else w=!1
if(w)w=B.e(d.h(0,2))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cI9.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.ki(w)
x=d.h(0,1)
x.toString
if(w>A.ki(x))w=B.e(d.h(0,2))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cIb.prototype={
$1(d){return B.e(d.h(0,1))+" euro per "+B.e(d.h(0,3))},
$S:0}
A.cIc.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.cId.prototype={
$1(d){var x,w,v=d.h(0,1)
v.toString
v=A.ki(v)
x=d.h(0,2)
x.toString
x=A.ki(x)
w=d.h(0,4)
w.toString
if(Math.abs(v-x-A.ki(w))<0.005)v=", "+B.e(d.h(0,2))+" euro "+B.e(d.h(0,3))+", "+B.e(d.h(0,4))+" euro "+B.e(d.h(0,5))
else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cIe.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cIf.prototype={
$1(d){return"cancella"},
$S:0}
A.cIg.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cIh.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.cIi.prototype={
$1(d){return""},
$S:0}
A.cIj.prototype={
$1(d){return"erano "+B.e(d.h(0,2))+" euro"},
$S:0}
A.cIk.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))},
$S:0}
A.cIm.prototype={
$1(d){return"cancella"},
$S:0}
A.cIn.prototype={
$1(d){return"anche "},
$S:0}
A.cIo.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cIp.prototype={
$1(d){return"un'altra volta"},
$S:0}
A.cIq.prototype={
$1(d){return"diviso in "+B.e(d.h(0,1))},
$S:0}
A.cIr.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.ki(w)
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
x=D.h.ao(w*(100-B.as(x,null))/100,2)
return B.C(x,".",",")+" euro"},
$S:0}
A.cIs.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.awS(d,w,x,"")},
$S:0}
A.cIt.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.cIu.prototype={
$1(d){var x=new B.i4(B.c([d.h(0,2),d.h(0,3),d.h(0,4),d.h(0,5)],y.m),y.X).gE1()
return B.e(x==null?B.a6(B.aW()):x)+" euro"},
$S:0}
A.cIv.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,3)
x.toString
return A.awS(d,w,x,"")},
$S:0}
A.cIx.prototype={
$1(d){return B.e(d.h(0,3))+" euro "},
$S:0}
A.cIy.prototype={
$1(d){var x,w=$.Aw(),v=d.h(0,1)
v.toString
x=w.z
if(x.h(0,w.h_(v))!=null){v=d.h(0,2)
v.toString
v=x.h(0,w.h_(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w="non era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
return w},
$S:0}
A.cIz.prototype={
$1(d){var x,w=d.h(0,3)
w.toString
w=A.ki(w)
x=d.h(0,1)
x.toString
if(w<A.ki(x)){w=d.h(0,2)
w.toString
w=!D.b.B(D.c.bW(D.c.V(w),B.b("\\s+",!0,!1)),A.elQ())}else w=!1
if(w)w=B.e(d.h(0,3))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cIA.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.cIB.prototype={
$1(d){return"cancella"},
$S:0}
A.cIC.prototype={
$1(d){return""},
$S:0}
A.cID.prototype={
$1(d){return B.e(d.h(0,2))+B.e(d.h(0,3))+" erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cIE.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))+" euro in pi\xf9"},
$S:0}
A.cIF.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cIG.prototype={
$1(d){return B.e(d.h(0,2))+" euro"},
$S:0}
A.cII.prototype={
$1(d){return""},
$S:0}
A.cIJ.prototype={
$1(d){return"eravamo in "+B.e(d.h(0,1))},
$S:0}
A.cIK.prototype={
$1(d){return"cancella"},
$S:0}
A.cIL.prototype={
$1(d){return"erano "},
$S:0}
A.cIM.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.ki(w)
x=d.h(0,2)
x.toString
x=D.h.ao(w/A.d1_(x),2)
return B.C(x,".",",")+" euro"},
$S:0}
A.cIN.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.ki(w)
x=d.h(0,2)
x.toString
if(w<A.ki(x))w=B.e(d.h(0,1))+" euro"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cIO.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cIP.prototype={
$1(d){return""},
$S:0}
A.cIQ.prototype={
$1(d){var x=d.h(0,1)
return"meno "+B.e(x==null?d.h(0,2):x)+" euro"},
$S:0}
A.cIR.prototype={
$1(d){return"erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cIT.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.ki(w)
x=d.h(0,1)
x.toString
x=D.h.ao(w/A.d1_(x),2)
return B.C(x,".",",")+" euro"},
$S:0}
A.cIU.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=new B.i4(B.c([d.h(0,3),d.h(0,4),d.h(0,5)],y.m),y.X).gE1()
return A.awS(d,w,x==null?B.a6(B.aW()):x,"")},
$S:0}
A.cIV.prototype={
$1(d){return"cancella "+B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cIW.prototype={
$1(d){return""},
$S:0}
A.cIX.prototype={
$1(d){return"erano "+B.e(d.h(0,1))+" euro"},
$S:0}
A.cIY.prototype={
$1(d){return"a met\xe0"},
$S:0}
A.cIZ.prototype={
$1(d){return"mancia di "+B.e(d.h(0,1))+" euro"},
$S:0}
A.csE.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=y.N,j=y.S,i=B.D(k,j)
for(x=B.bl(C.yN,0,k),w=J.a_(x.a),x=x.b,v=new B.bP(w,x);v.k();){u=v.c
u=u>=0?new B.d(x+u,w.gu()):B.a6(B.aW())
i.p(0,u.b,u.a)}i.p(0,"un",1)
i.p(0,"una",1)
for(x=B.bl(C.dsW,0,k),w=J.a_(x.a),x=x.b,v=new B.bP(w,x);v.k();){u=v.c
u=u>=0?new B.d(x+u,w.gu()):B.a6(B.aW())
t=u.b
s=20+10*u.a
i.p(0,t,s)
for(u=t.length-1,r=s+1,q=1;q<10;++q){p=C.yN[q]
o=q===1
n=o||q===8?D.c.R(t,0,u):t
i.p(0,n+p,s+q)
if(o)i.p(0,n+"un",r)}}k=B.io(i,k,j)
for(m=1;m<10;++m){l=(m===1?"":C.yN[m])+"cento"
k.p(0,l,m*100)
i.aJ(0,new A.csD(k,l,m))}return k},
$S:471}
A.csD.prototype={
$2(d,e){var x,w,v
if(e===0)return
x=this.a
w=this.b
v=this.c*100+e
x.p(0,w+d,v)
if(D.c.ad(d,"o"))x.p(0,D.c.R(w,0,w.length-1)+d,v)},
$S:257}
A.cJ2.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.C(w,d,e)},
$S:186}
A.cJ4.prototype={
$1(d){var x,w,v=C.dLr.h(0,d.toLowerCase()),u=v==null,t=u?$.dXa().q(d.toLowerCase()):null
if(t!=null){u=t.b[1]
x=u.length+1
u=C.WF.h(0,u)
u.toString
this.a.push(G.h9(D.c.R(d,0,x),u,!0))
this.$1(D.c.a8(d,x))
return}w=D.c.F(d,B.b("_(?:Shop|Fondo)$",!0,!1),"")
w=D.c.V(B.C(w,"_"," "))
u=u?G.dq(d):v
this.a.push(G.h9(w,u,$.Aw().b.j(0,u)||u==="&"))},
$S:21}
A.cJ3.prototype={
$1(d){var x
switch(d.h(0,1).toLowerCase()){case"l":x="il "
break
case"dell":x="del "
break
case"all":x="al "
break
default:x="dal "
break}return x},
$S:0}
A.cAT.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:40}
A.cB1.prototype={
$1(d){var x,w=!1
if(d>=0){x=this.a
if(d<x.length){w=x[d]
w=w.a===F.T&&w.e!=null}}return w?this.a[d]:null},
$S:z+9}
A.cAX.prototype={
$2(d,e){return G.eP(F.T,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+10};(function installTearOffs(){var x=a._static_1
x(A,"elQ","efW",11)
x(A,"elR","elO",12)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.iS,[A.cHA,A.cHI,A.cxO,A.cxF,A.cy3,A.cxY,A.cw4,A.cw5,A.aPM,A.aPN,A.aPO,A.aPX,A.aPY,A.aPZ,A.aQ_,A.aQ0,A.aQ1,A.aQ2,A.aQ3,A.aPP,A.aPQ,A.aPR,A.aPS,A.aPT,A.aPU,A.aPV,A.aPW,A.cHY,A.cHZ,A.cI_,A.cIa,A.cIl,A.cIw,A.cIH,A.cIS,A.cJ_,A.cJ0,A.cJ1,A.cI0,A.cI1,A.cI2,A.cI3,A.cI4,A.cI5,A.cI6,A.cI7,A.cI8,A.cI9,A.cIb,A.cIc,A.cId,A.cIe,A.cIf,A.cIg,A.cIh,A.cIi,A.cIj,A.cIk,A.cIm,A.cIn,A.cIo,A.cIp,A.cIq,A.cIr,A.cIs,A.cIt,A.cIu,A.cIv,A.cIx,A.cIy,A.cIz,A.cIA,A.cIB,A.cIC,A.cID,A.cIE,A.cIF,A.cIG,A.cII,A.cIJ,A.cIK,A.cIL,A.cIM,A.cIN,A.cIO,A.cIP,A.cIQ,A.cIR,A.cIT,A.cIU,A.cIV,A.cIW,A.cIX,A.cIY,A.cIZ,A.cJ4,A.cJ3,A.cAT,A.cB1])
x(B.lk,[A.cHX,A.cHW,A.cHB,A.cHC,A.cHD,A.cHO,A.cHP,A.cHQ,A.cHR,A.cHS,A.cHT,A.cHU,A.cHV,A.cHE,A.cHF,A.cHG,A.cHH,A.cHJ,A.cHK,A.cHL,A.cHM,A.cHN,A.cxJ,A.cwU,A.cwV,A.cwW,A.cwX,A.cwY,A.cwZ,A.cx_,A.cx1,A.cx2,A.cx3,A.cx4,A.cx5,A.cx6,A.cvV,A.cx7,A.cx8,A.cx9,A.cxA,A.cxa,A.cxc,A.csD,A.cJ2,A.cAX])
w(A.a9v,E.r8)
w(A.csE,B.mT)})()
B.um(b.typeUniverse,JSON.parse('{"a9v":{"r8":[]}}'))
var y=(function rtii(){var x=B.a4
return{w:x("X<j,j>"),I:x("X<j,l>"),Y:x("F<cY>"),s:x("F<j>"),t:x("F<ax>"),m:x("F<j?>"),X:x("i4<j>"),a:x("+(cY,j(e0))"),g:x("cY"),F:x("cJ"),N:x("j"),D:x("ax"),i:x("kx"),S:x("l")}})();(function constants(){var x=a.makeConstList
C.cXI=x(["konto","giro","banc","conto","account","bank","checking"],y.s)
C.cRP=x(["conto corrente","conto bancario","conto in banca","conto","conto principale","banca","carta di debito","bancomat","carta"],y.s)
C.dX5=new E.h1("main","account_balance_rounded",C.cXI,C.cRP)
C.dB8=x(["bargeld","bar","contant","cash","portafogli","efectivo"],y.s)
C.cGt=x(["contanti","contante","cash","portafoglio","portafogli"],y.s)
C.dX6=new E.h1("cash","mdi_cash",C.dB8,C.cGt)
C.dDx=x(["tagesgeld","spar","rispar","saving","librett","deposit","salvad"],y.s)
C.dtm=x(["conto risparmio","conto risparmi","conto di risparmio","conto deposito","conto dei risparmi","risparmi","risparmio","libretto","libretto di risparmio","libretto postale","salvadanaio"],y.s)
C.dXf=new E.h1("savings","",C.dDx,C.dtm)
C.dgy=x(["paypal","pay pal","conto paypal","conto pay pal"],y.s)
C.dXe=new E.h1("paypal","",K.mv,C.dgy)
C.cwi=x(["carta di credito","visa","mastercard"],y.s)
C.dXj=new E.h1("credit","",M.PK,C.cwi)
C.cOo=x(["depot","broker","azioni","investiment","borsa","aktien","etf"],y.s)
C.dBG=x(["broker","conto titoli","investimenti","deposito titoli"],y.s)
C.dX9=new E.h1("stocks","",C.cOo,C.dBG)
C.cHA=x([C.dX5,C.dX6,C.dXf,C.dXe,C.dXj,C.dX9],B.a4("F<h1>"))
C.yN=x(["zero","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci","undici","dodici","tredici","quattordici","quindici","sedici","diciassette","diciotto","diciannove"],y.s)
C.cKM=x(["","","due","tre","quattro","cinque","sei","sette","otto","nove","dieci"],y.s)
C.dsW=x(["venti","trenta","quaranta","cinquanta","sessanta","settanta","ottanta","novanta"],y.s)
C.eE1=new B.aB(["food","Spesa",35,"spesa, la spesa, supermercato, alimentari, generi alimentari, cibo, mercato, dispensa"])
C.eEr=new B.aB(["eat","Ristoranti",16,"ristoranti, ristorante, mangiare fuori, bar, bar e ristoranti, bar ristoranti, caff\xe8, colazioni, pranzi, cene, pranzi e cene, uscite a cena"])
C.eFT=new B.aB(["care","Igiene",14,"igiene, bellezza, cosmetici, cura personale, cura del corpo, profumeria, estetica"])
C.eDW=new B.aB(["hair","Parrucchiere",25,"parrucchiere, barbiere, capelli"])
C.eE3=new B.aB(["clothes","Vestiti",45,"vestiti, abbigliamento, moda, vestiario"])
C.eFk=new B.aB(["shoes","Scarpe",65,"scarpe, calzature"])
C.eGy=new B.aB(["jewelry","Gioielli",60,"gioielli, gioielleria, accessori"])
C.eEp=new B.aB(["tech","Tecnologia",60,"tecnologia, elettronica, informatica, computer, tecnica"])
C.eET=new B.aB(["phone","Telefono",20,"telefono, cellulare, telefonia, internet e mobile, internet e telefono"])
C.eDJ=new B.aB(["photo","Fotografia",80,"fotografia, foto"])
C.eFx=new B.aB(["music","Musica",40,"musica, strumenti musicali"])
C.eEu=new B.aB(["gaming","Videogiochi",45,"videogiochi, giochi, gaming"])
C.eFS=new B.aB(["office","Ufficio",15,"ufficio, lavoro, cancelleria, cartoleria"])
C.eEZ=new B.aB(["school","Scuola",30,"scuola, studio, studi, universit\xe0, uni, istruzione, formazione, corsi"])
C.eFE=new B.aB(["books","Libri",15,"libri, lettura"])
C.eF8=new B.aB(["home","Pulizia",18,"pulizia, pulizie, casalinghi, casa"])
C.eFL=new B.aB(["kitchen","Cucina",30,"cucina"])
C.eEP=new B.aB(["decor","Arredo",35,"arredo, arredamento, decorazioni"])
C.eGk=new B.aB(["furniture","Mobili",70,"mobili, arredamento, arredo"])
C.eEk=new B.aB(["tools","Fai da te",25,"fai da te, bricolage, attrezzi, ferramenta, lavori in casa, riparazioni, ristrutturazione"])
C.eDI=new B.aB(["garden","Giardino",25,"giardino, giardinaggio, piante"])
C.eDG=new B.aB(["crafts","Lavoretti",15,"lavoretti, creativit\xe0, cucito"])
C.eDH=new B.aB(["hobby","Hobby",30,"hobby, passioni, passatempi"])
C.eFd=new B.aB(["fun","Tempo libero",25,"tempo libero, tempo libero e hobby, svago, divertimento, intrattenimento, uscite"])
C.eFI=new B.aB(["party","Feste",30,"feste, festa, serate"])
C.eFn=new B.aB(["sport","Sport",35,"sport, palestra, fitness, allenamento"])
C.eEW=new B.aB(["outdoor","Montagna",50,"montagna, campeggio, escursioni"])
C.eFt=new B.aB(["bike","Bici",40,"bici, bicicletta, ciclismo"])
C.eFF=new B.aB(["fuel","Benzina",50,"benzina, carburante, rifornimento, gasolio"])
C.eG9=new B.aB(["parking","Parcheggio",5,"parcheggio, parcheggi, sosta"])
C.eDQ=new B.aB(["car","Auto",80,"auto, macchina, automobile, veicolo, moto"])
C.eFj=new B.aB(["transit","Trasporti",12,"trasporti, trasporto, mezzi, mezzi pubblici, trasporti pubblici, mobilit\xe0, spostamenti, taxi"])
C.eDl=new B.aB(["travel","Viaggi",180,"viaggi, viaggio, vacanze, vacanza, ferie"])
C.eGz=new B.aB(["kids","Bambini",25,"bambini, bambino, bambina, figli, figlio, figlia, bimbi, bimbo, bimba, famiglia, neonato"])
C.eGe=new B.aB(["toys","Giocattoli",20,"giocattoli"])
C.eEl=new B.aB(["pets","Animali",30,"animali, animali domestici, animale"])
C.eDE=new B.aB(["health","Salute",22,"salute, farmacia, medico, medici, sanit\xe0, medicine, benessere"])
C.eFu=new B.aB(["subs","Abbonamenti",13,"abbonamenti, abbonamento, abbonamenti e contratti"])
C.eFc=new B.aB(["gifts","Regali",30,"regali, regalo, donazioni, beneficenza"])
C.eEt=new B.aB(["smoke","Tabacco",6,"tabacco, fumo, sigarette, tabacchi"])
C.eF_=new B.aB(["power","Elettricit\xe0",70,"elettricit\xe0, luce, energia, gas, luce e gas, corrente"])
C.eEd=new B.aB(["housing","Casa",300,"casa, casa e affitto, affitto, abitazione, mutuo, bollette, utenze, spese fisse"])
C.eDy=new B.aB(["insurance","Assicurazioni",60,"assicurazioni, assicurazione, polizze"])
C.eFw=new B.aB(["savings","Risparmi",100,"risparmi, risparmio, investimenti"])
C.eFb=new B.aB(["income","Stipendio",1800,"stipendio, salario, entrate, paga"])
C.eGo=new B.aB(["post","Posta",8,"posta, spedizioni"])
C.eEy=new B.aB(["gov","Tasse",40,"tasse, imposte, burocrazia, multe"])
C.dEd=x([C.eE1,C.eEr,C.eFT,C.eDW,C.eE3,C.eFk,C.eGy,C.eEp,C.eET,C.eDJ,C.eFx,C.eEu,C.eFS,C.eEZ,C.eFE,C.eF8,C.eFL,C.eEP,C.eGk,C.eEk,C.eDI,C.eDG,C.eDH,C.eFd,C.eFI,C.eFn,C.eEW,C.eFt,C.eFF,C.eG9,C.eDQ,C.eFj,C.eDl,C.eGz,C.eGe,C.eEl,C.eDE,C.eFu,C.eFc,C.eEt,C.eF_,C.eEd,C.eDy,C.eFw,C.eFb,C.eGo,C.eEy],B.a4("F<+(j,j,u,j)>"))
C.dN5={"la met\xe0":0,"met\xe0":1,"un terzo":2,"la terza parte":3,"un quarto":4,"la quarta parte":5,"un quinto":6,"un sesto":7,"due terzi":8,"tre quarti":9}
C.dHF=new B.X(C.dN5,[2,2,3,3,4,4,5,6,1.5,1.3333333333333333],B.a4("X<j,eq>"))
C.dN2={"(?:five|5)\\s+guys":0,"trading\\s+212":1,"now\\s+tv":2,"ho\\.?\\s+mobile":3,"very\\s+mobile":4,"wind\\s*(?:3|tre)":5,"(?:modello|rimborso(?:\\s+del)?)\\s+730":6,"(?:office|microsoft)\\s+365":7,"(?:da|di|era)\\s+mango(?=\\W|$)(?!\\s+\\d+\\s+chil)":8,"da\\s+limoni":9,"(?:donato|offerta|donazione)\\s+al\\s+fai":10,"l'altro\\s+ieri|ieri\\s+l'altro|l'altroieri|altro\\s+ieri|avant'?ieri":11,"pi[u\xf9]\\s+o\\s+meno|e\\s+qualcosa|e\\s+rotti|e\\s+passa|o\\s+gi[u\xf9]\\s+di\\s+l[i\xec]":12,"(?:un\\s+|mezz[oa]\\s+|due\\s+|tre\\s+|quattro\\s+|cinque\\s+|\\d+\\s+)?(?:chil[oi]|kg|ett[oi]|litr[oi])\\s+(?:e\\s+mezzo\\s+)?(?:di|d')(?!\\s*\\d)":13,"mezz'?\\s*(?:chilo|etto|litro|ora)":14,"un\\s+paio\\s+di\\s+(?=euro)":15,"un\\s+paio\\s+di(?=.*\\d\\s*(?:\u20ac|euro)?\\s*(?:l'un|ciascun|cadaun|al\\s+paio|al\\s+pezzo))":16,"un\\s+paio\\s+di":17,"una\\s+decina(?:\\s+di)?":18,"una\\s+quindicina(?:\\s+di)?":19,"una\\s+ventina(?:\\s+di)?":20,"una\\s+trentina(?:\\s+di)?":21,"una\\s+quarantina(?:\\s+di)?":22,"una\\s+cinquantina(?:\\s+di)?":23,"una\\s+sessantina(?:\\s+di)?":24,"un\\s+centinaio(?:\\s+di)?":25,"mezz(?:o|')\\s*euro":26,"al\\s+(?:cinquanta|50)\\s+(?:per\\s*cento|%)|fifty\\s+fifty":27,"(?:il|lo|un|uno|del|l'|dell'|col|con\\s+il)\\s*\\S+\\s+per\\s*cento(?:\\s+di\\s+sconto)?":28,"d'accordo|a\\s+proposito|per\\s+dire|niente\\s+male":29}
C.dHJ=new B.X(C.dN2,["Five_Guys","Trading_212","Now_TV","Ho_Mobile","Very_Mobile","WindTre","rimborso spese","abbonamento","da Mango_Shop","da Limoni_Shop","donazione Fai_Fondo","altroieri"," "," "," ","2 ","2"," ","10","15","20","30","40","50","60","100","50 centesimi","a met\xe0"," "," "],y.w)
C.dSy={lunedi:0,martedi:1,mercoledi:2,giovedi:3,venerdi:4,sabato:5,domenica:6,sabati:7,domeniche:8}
C.qw=new B.X(C.dSy,[1,2,3,4,5,6,7,6,7],y.I)
C.dPP={"(?:ogni|al) trimestre|trimestral(?:e|i|mente)":0,"(?:ogni|al) semestre|semestral(?:e|i|mente)|(?:2|due) volte al(?: l)? anno":1,"quindicinale|(?:2|due) volte al mese|bisettimanale":2,"bimestral(?:e|i|mente)|ogni bimestre":3,"(?:(?:(?:una volta|1 volta) )?(?:al|ogni) mese|tutti i mesi|di ogni mese|mensil(?:e|i|mente)|mese per mese)":4,"ogni settimana|tutte le settimane|(?<!spesa )settimanale|settimanalmente|(?:una volta )?(?:a|alla) settimana":5,"ogni giorno|tutti i giorni|giornalier[oa]|quotidianamente|al giorno":6,"(?:(?:(?:una volta|1 volta) )?(?:al(?: l)?|ogni) anno|al anno|tutti gli anni|annual(?:e|i|mente))":7,"(?:(?:ee|era|come) )?(?:un |una )?(?:spesa|costo|pagamento|movimento|addebito) (?:fiss[oa]|ricorrente|periodic[oa])|(?:ee |come )(?:un |una )?(?:ricorrente|fiss[oa])|ricorrente|domiciliat[oa]":8}
C.dHV=new B.X(C.dPP,[H.l3,H.l4,H.l2,I.r_,H.fb,H.l1,H.l0,H.l5,H.fb],B.a4("X<j,+(eb,l)>"))
C.dU2={l:0,un:1,d:2,dell:3,all:4,nell:5,dall:6,sull:7,coll:8,quell:9,quest:10,c:11,m:12,s:13,t:14,anch:15,dev:16,quant:17,tutt:18,altr:19,v:20}
C.WF=new B.X(C.dU2,["l","un","di","del","al","nel","dal","sul","col","quel","questo","ci","mi","si","ti","anche","deve","quanto","tutto","altro","vi"],y.w)
C.dMH={uovo:0,regali:1,telefoni:2,persone:3,piante:4,corone:5,poltrone:6,pesche:7,pesca:8,corsa:9,corse:10,luca:11,multi:12,andrea:13,asciugamani:14,cinesi:15,uomini:16,cinema:17,offerte:18,aerei:19,amici:20,padelle:21,scale:22,spese:23,sale:24,sala:25,pere:26,pero:27,case:28,caso:29,more:30,gonfiabili:31,penne:32,mele:33,monete:34,guanti:35,maglioni:36,maglione:37,segale:38,canzoni:39}
C.dIy=new B.X(C.dMH,["uova","regalo","telefono","persona","pianta","corona","poltrona","pesche","pesche","corsa","corsa","luca","multi","andrea","asciugamano","cinesi","uomo","cinema","offerta","aereo","amico","padella","scala","spesa","sale","sala","pera","pero_","casa","caso","mora","gonfiabile","penna","mela","moneta","guanto","maglione","maglione","segale","canzone"],y.w)
C.dPp={"\xe8":0,"e'":1,"c'\xe8":2,"cos'\xe8":3,"com'\xe8":4,"dov'\xe8":5,"cio\xe8":6,"c'era":7,"com'era":8,"cos'era":9,"quant'\xe8":10,"quant'era":11,"t\xe8":12,the:13,"th\xe8":14,"pap\xe0":15,"d\xe0":16,"s\xec":17,"l\xe0":18,"l\xec":19,"po'":20}
C.dLr=new B.X(C.dPp,["ee","ee","ee","ee","ee","ee","cioe","era","era","era","ee","era","teh","teh","teh","papa_","da_","si_","la_","li_","po"],y.w)
C.dSQ={gennaio:0,febbraio:1,marzo:2,aprile:3,maggio:4,giugno:5,luglio:6,agosto:7,settembre:8,ottobre:9,novembre:10,dicembre:11}
C.kM=new B.X(C.dSQ,[1,2,3,4,5,6,7,8,9,10,11,12],y.I)
C.dRy={due:0,tre:1,quattro:2,cinque:3,sei:4,sette:5,otto:6,nove:7,dieci:8}
C.dLH=new B.X(C.dRy,[2,3,4,5,6,7,8,9,10],y.I)
C.e0Y=new B.d(F.m0,"(?:(?:e|pi\xf9|con|ho lasciato|abbiamo lasciato|un|il) )*{p} ?(?:%|per ?cento) di mancia")
C.e1L=new B.d(F.ev,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:eravamo|siamo|eravamo andati|siamo andati) (?:in )?{n}(?: (?:persone|amici|amiche|collegh[ie]|coinquilin[ie]|fratelli|sorelle))?(?: a (?:partecipare|dividere|pagare))?(?! ?(?:\u20ac|euro))|(?:in )?{n} (?:persone|amici|amiche)|(?<=, ?)in {n}(?= ?,| ?$)|(?<=\\d(?: euro)? )in {n}(?= ?$)")
C.e24=new B.d(F.h6,"(?:(?:e|pi\xf9|con|ho|abbiamo|lasciato|dato|messo|altri) )*{s} (?:di|per la|per le) (?:mancia|spedizione|spese di spedizione|consegna)")
C.e2j=new B.d(F.et,"(?:(?:e|ma|con|col|c'era|avevo|avevano|aveva|meno|in|mi|hanno|ha|fatto|scontat[oaie]|ridott[oaie]|era|erano|al|saldo|la tessera|sconto|del|di|un|uno|il|lo|dell') ?)*{p} ?(?:%|per ?cento)(?: (?:di (?:sconto|ribasso)|in meno|scontat[oaie]))?(?! (?:di (?:mancia|iva)|in pi\xf9))")
C.e3W=new B.d(F.ew,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:lo|la|li|le|l'|ce |va|poi|abbiamo|ho|facciamo|fatt[oaie]|pagat[oaie]|paghiamo|divis[oaie]|dividiamo|smezziamo) ?)*(?:a met\xe0|alla romana|in parti uguali|met\xe0 per uno|(?:ognuno|ciascuno) (?:paga |ha pagato |mette )?(?:per s\xe9|la sua parte|il suo|la sua|(?:la )?met\xe0)|divis[oaie]|dividiamo|divido|abbiamo diviso|smezzat[oaie]|condivis[oaie]|{who} (?:mi )?(?:ha pagato|paga|mette|d\xe0|ha dato|ha messo) la sua parte)")
C.e4r=new B.d(F.h6,"(?:e |pi\xf9 )?(?:con |la )*(?:consegna|spedizione)(?: (?:di|a|da))? {s}")
C.e5o=new B.d(F.et,"meno {f}")
C.e7M=new B.d(F.cR,"(?:dopo|gi\xe0 tolto) (?:(?:lo|uno) )?sconto di {s}")
C.e8U=new B.d(F.ec,"(?:con|tra|fra) (?!(?:la carta|carta|contanti|il|lo|la|un|una|i|le|gli|satispay|paypal|bancomat) ?)(?:mio |mia )?[a-z\xe0-\xff]+(?:, ?(?:mio |mia )?[a-z\xe0-\xff]+)*(?: e (?!io)(?:mio |mia )?[a-z\xe0-\xff]+)?")
C.e9i=new B.d(F.h4,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:io|solo|la mia parte|\xe8|era|pago|ho pagato|metto|ho messo|pagato|ne) )*(?<!seconda ){f}(?: (?:\xe8 mio|\xe8 mia|\xe8 il mio|lo pago io|la pago io|lo metto io|la metto io|tocca a me))?(?: (?:di|del|della|dello|dei)(?= ))?(?! (?:chilo|litro|kg|ora|prezzo|di (?:chilo|litro|ora)))")
C.ebb=new B.d(F.ec,"(?:mio |mia )?[a-z\xe0-\xff]+(?= e io)|(?<=io e )(?:mio |mia )?[a-z\xe0-\xff]+")
C.ebf=new B.d(F.dA,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:me l'|me li |me le |l'|li |le )?(?:ho|hanno|\xe8|sono)? ?)?(?:ridott|ribassat|scontat|mess|pres|pagat|fatt|comprat|abbassat|trovat|lasciat|sces|cost)[oaie] (?:solo )?a {s}")
C.ebI=new B.d(F.cQ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:mi|me ne) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno) in {n}")
C.ecO=new B.d(F.cR,"(?:e |ma )?(?:ognuno|ciascuno) (?:ha pagato|paga|mette|ha messo) (?:il suo|la sua(?: parte)?)(?=.*\\d)")
C.edp=new B.d(F.cR,"la mia parte (?:del|della|di)(?= )")
C.eem=new B.d(F.eu,"(?:e )?(?:ho )?(?:dato|pagato)(?: con)? (?:(?:una banconota|un pezzo|uno) da )?{s}(?= ?,|(?: (?:in|a|al|alla) [a-z\xe0-\xff]+)? ?,)")
C.efh=new B.d(F.et,"(?:con|col|c.era) (?:il|un) {s} di sconto")
C.egp=new B.d(F.cQ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?<g>(?:mi[oa] )?[a-z\xe0-\xff]+ e (?:mi[oa] )?(?!io)[a-z\xe0-\xff]+) (?:mi |me ne )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno|l.uno)")
C.eh9=new B.d(F.ev,"(?:in|per) {n}(?= \\d)")
C.ehp=new B.d(F.cD,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:ognuno|ciascuno) (?:ha messo |mette |ha pagato |paga )?{s}")
C.ekp=new B.d(F.h7,"(?:tra|fra) (?:noi )?{n}(?: (?:persone|amici|amiche))?(?= ?,|$)")
C.eks=new B.d(F.h5,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:alla cassa )?(?:scontat[oaie] (?:di|per)|(?:mi |me ne |ci )?(?:hanno|ha) (?:tolto|scalato|scontato|abbonato)|rimborsat[oi]|mi (?:hanno|ha) (?:ridato|restituito|rimborsato)|(?:con (?:la tessera|i punti|i buoni) )?meno|ho dato dentro .{0,24}? per) {s}(?! (?:di (?!buon|sconto|resto)|per ))(?: (?:di|per) (?:buon[oi]|sconto)(?: pasto)?)?")
C.ekT=new B.d(F.h5,"(?:(?:e|ma|con|usando|ho usato|avevo|avevamo|c'era|meno|un|uno|una|lo|il|la|mi|ci|hanno|ha|fatto|scontat[oaie]) )*(?:(?<=(?:con|un|una|lo|il|la|usato|usando|avevo|avevamo) )(?:buono|buono sconto|buono regalo|coupon|bonus|sconto(?: (?:soci|fedelt\xe0|tessera|studenti))?|gift card|carta regalo)(?: (?:di|da))? {s}(?=$| ?,| (?:e|ma) |\\s*$)|(?:sconto|ribasso)(?: (?:soci|fedelt\xe0|tessera|studenti))? di {s}|{s} (?:di|con (?:il|un)|per (?:il|lo)|in) (?:sconto|buon[oi](?: pasto)?|coupon|bonus|punti|ribasso|meno))")
C.elk=new B.d(F.ew,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*met\xe0 io,? (?:e )?met\xe0 {who}")
C.elm=new B.d(F.ew,"(?:tutti uguale|in modo equo)")
C.elE=new B.d(F.cD,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:di cui |solo )?(?:(?:la mia (?:parte|quota|met\xe0)|la (?:parte|quota) mia|il mio(?: conto)?|la mia|a me) ?,? ?(?:(?:\xe8|era|sono|erano|fa|viene|vengono|tocca|toccano|spetta|spettano) )?(?:di )?(?:solo )?|mi (?:tocca|toccano) |(?:io )?(?:ne |ci )?(?:pago|metto|ho messo|ho pagato|ho messi|ho pagati) (?:solo |soltanto |io )|io (?:ne |ci )?(?:pago|metto|ho messo|ho pagato|ho messi) (?:solo )?|ho messo io |ne (?:pago|metto|ho messi|ho pagati) (?:solo )?|noi (?:ne |ci )?(?:mettiamo|paghiamo|abbiamo messo) |io (?:solo )?){s}(?: (?:a testa|di quelli))?")
C.emT=new B.d(F.cQ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:di cui )?(?:{who} (?:mi |me ne |me li |ne |ci )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:(?:gi\xe0|ancora|solo|indietro|un bonifico di|la sua parte|la sua quota)~)*{s}(?: (?:indietro|di quelli))?(?! (?:per|di) )|(?:mi|me ne|me li) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:gi\xe0 |ancora |indietro )?{s}(?: indietro)?(?! (?:per|di) )|{who} mi ha fatto un bonifico di {s}|(?:un [a-z\xe0-\xff]+(?= era per)|uno|una|(?:il|la|i|le|quello|quella) [a-z\xe0-\xff]+ di (?!me){who}) (?:di {who} )?(?:era|erano|\xe8|sono)(?: (?:di|per) {who})?,? ?{s}|{s} (?:li|le|me li|l') ?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {who}|(?:meno )?{s} (?:che )?(?:sono|erano) (?:di|per) (?!me)(?<p>{who})(?= ?,|$))")
C.enf=new B.d(F.cR,"un giro a testa")
C.enU=new B.d(F.iO,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:{f} (?:la|lo|li|me la|me lo) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) (?:il |la )?{who}|{who} (?:mi |me ne |ne )?(?:(?:ha|hanno) gi\xe0 (?:dato|pagato|messo|reso)|(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere)) (?:(?:la sua|la mia) (?=met\xe0))?{f}|(?:mi|me ne) (?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {f}(?: {who})?)")
C.er0=new B.d(F.dA,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:con|al) )?(?:(?:lo|il codice|il) sconto(?: (?:soci|fedelt\xe0|tessera|studenti))?|(?:col|con il) codice|alla fine|in tutto|alla cassa|in saldo|in offerta|in sconto|in promozione|adesso|ora)~(?:(?:erano|era|sono|\xe8|fanno|fa|viene|vengono|ho|l'ho|li ho|le ho|pagat[oaie]|a) ?)*{s}(?! (?:di|in meno))")
C.era=new B.d(F.iQ,"(?:che )?(?:costava(?:no)?|veniva(?:no)?|stava(?:no)?)(?: a)?(?= {s})")
C.eu8=new B.d(F.eu,"(?:e )?(?:ho )?pagat[oaie] con (?:(?:una banconota|uno) da )?{s}(?= ?$)")
C.eut=new B.d(F.cQ,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:i miei |le mie |i |le |gli )?{n} (?:amic[hie]+|collegh?[ie]|coinquilin[ie]|fratelli|sorelle|cugin[ie]) (?:mi |me ne )?(?:paga|pagano|pagher\xe0|mette|mettono|metter\xe0|copre|coprono|d\xe0|danno|rid\xe0|ridanno|rende|rendono|restituisce|restituiscono|rimborsa|rimborsano|deve|devono|versa|manda|ha pagato|hanno pagato|ha messo|hanno messo|ha dato|hanno dato|ha ridato|hanno ridato|ha reso|ha restituito|hanno restituito|ha rimborsato|hanno rimborsato|ha versato|ha mandato|ha coperto|ha fatto avere|fa avere) {s} (?:a testa|ciascuno|ognuno|l.uno)")
C.evD=new B.d(L.or,"(?:e )?(?:(?:da )?(?:divis[oaie]|dividere|divido|dividiamo) )?(?:con|tra me e|fra me e|io e) (?:(?:altri|altre|i miei|le mie|i|le|gli) )?{n} (?:amic[hie]+|collegh?[ie]|coinquilin[ie]|fratelli|sorelle|cugin[ie]|persone)|(?:e )?(?:io e|con) altr[ie] {n}")
C.evF=new B.d(F.h7,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:ce |lo|la|li|le|l'|da|siamo|abbiamo|va|poi) ?)*(?:(?:divi[ds][a-z]*|fatt[oa] alla romana|alla romana) (?:(?:per|in|tra|fra) )?|(?:divi[ds][a-z]*|sparti(?:t[oa]|re|amo)|condivis[oaie]|paghiamo|pagat[oaie]|smezzat[oa]) (?:(?:tutto|alla romana|il conto|equamente) )?(?:per|in|tra|fra) )(?:(?:noi|i) )?{n}(?: (?:parti|persone|amici|amiche))?(?! ?(?:\u20ac|euro))")
C.evM=new B.d(F.cD,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:a testa|a persona) (?:sono |fanno |viene |vengono )?{s}(?= ?,|$)")
C.ewF=new B.d(F.iP,"(?:e )?(?:(?:mi (?:ha|hanno) dato )?{s} di resto|(?:il )?resto (?:di |era |sono )?{s})")
C.exj=new B.d(F.cR,"(?:(?:il|un) )?conto(?: (?:era|\xe8|sono|erano|di|in)(?= )| del(?:la)?| lo)?")
C.ey_=new B.d(F.cD,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:sono|fanno|fa|viene|vengono|erano) )?(?:(?:a testa|ciascuno|ognuno|a persona) {s}|{s} (?:a testa|ciascuno|ognuno|a persona|per uno|a cranio)|{s} (?:sono miei|sono i miei|\xe8 mio))")
C.eyU=new B.d(F.dA,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:(?:li |le )?ho |l.ho )?pagat[oaie] (?:solo )?{s} (?:con lo sconto|in saldo|in offerta|scontat[oaie])")
C.ezG=new B.d(F.k7,"(?:(?:e|ma|per\xf2|poi|quindi|cio\xe8|allora) )*(?:che )?(?:(?:prima|normalmente|di solito|invece di|al posto di|di listino|invece che|anzich\xe9|(?:il )?prezzo (?:pieno|originale|intero)(?: era)?) )+(?:(?:costava(?:no)?|veniva(?:no)?|stava(?:no)?|era(?:no)?|a) )*{s}")
C.eAC=new B.d(F.ec,"con (?:il mio|la mia) [a-z\xe0-\xff]+")
C.eAD=new B.d(F.cD,"(?:(?:e|quindi|il conto|lo|la|abbiamo) )*divis[oaie] (?:in|per|tra) (?:due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\\d) ?,? ?(?:quindi )?(?:sono|fanno|fa|viene|vengono) {s}")
C.eBu=new B.d(F.eu,"(?<=pagato .{1,25})con (?:(?:una banconota|uno) da )?{s}")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fby","e_h",()=>{var w="assicurazione"
return B.c([E.aV("^\\W*(?:(?:e|anche|poi|ah|inoltre) )*(?:ho |abbiamo )(?:vinto|venduto|reso|restituito) [^\\d,\u20ac$]*?(?:ma|e|poi) (?:ho )?(?:pagato|comprato|preso) (?!{s})",""),E.aV("(?:rimborso|restituzione) (?:del prestito|del mutuo)","prestito"),E.aV("entrat[ae] (?:al |alla |allo |all'|agli |in )","biglietto "),E.aV("(?:per )?(?:festeggiare|festeggiando) (?:(?:la|una) vendita|(?:che )?ho (?:venduto|vinto|incassato))[^\\d,\u20ac$]*",""),E.aV("(?:perch\xe9|siccome|visto che) ho (?:reso|restituito|rimandato) (?:l'|gli |le |il |la |i )(?:altr[oaie]|vecchi[oaie]?|prim[oaie])",""),E.aV("(?:ho )?(?:guadagnato|perso|preso) (?:peso|chili|tempo|muscoli)(?: (?:quindi|cos\xec))?",""),E.aV("(?:per )?(?:festeggiare|festeggiando) (?:il |la |lo |un |una |le |l')(?:mi[oa] )?(?:bonus|premio|tredicesima|quattordicesima|stipendio|rimborso|mance|vincita|promozione|aumento|liquidazione)(?: (?:del|della|delle|dell'|di) ?(?:lavoro|azienda|natale|tasse|produzione))?",""),E.aV("(?:con|coi) (?:i )?soldi (?:del|della|dello|delle|dell') ?(?:mi[oa] )?(?:bonus|premio|tredicesima|quattordicesima|stipendio|rimborso|mance|vincita|promozione|aumento|liquidazione)(?: (?:del|della|delle|dell'|di) ?(?:lavoro|azienda|natale|tasse|produzione))?",""),E.aV("(?:con|col) (?:il |la |lo |le )?(?:mi[oa] )?(?:bonus|premio|tredicesima|quattordicesima|stipendio|rimborso|mance|vincita|promozione|aumento|liquidazione)(?: (?:del|della|delle|dell'|di) ?(?:lavoro|azienda|natale|tasse|produzione))?",""),E.aV("(?:ho )?(?:speso|usato) (?:il|la|lo|le) (?:mi[oa] )?(?:bonus|premio|tredicesima|quattordicesima|stipendio|rimborso|mance|vincita|promozione|aumento|liquidazione)(?: (?:del|della|delle|dell'|di) ?(?:lavoro|azienda|natale|tasse|produzione))? (?:per|in)","speso"),E.aV("impost[ae] sul(?: reddito|la casa|l'auto)","tasse"),E.aV("(?:su )?(?:come |per )(?:negoziare|chiedere|contrattare) (?:lo|il|un|l') ?(?:stipendio|aumento)",""),E.aV("(?:su come |per )guadagnare(?: (?:soldi|di pi\xf9))?",""),E.aV("(?:a )?(?:interessi zero|zero interessi|senza interessi|tasso zero)",""),E.aV("(?:era|erano) (?:gi\xe0 |tutt[oi] )?(?:esaurit[oiae]|vendut[oiae]|finit[oiae])(?: (?:allora|quindi|cos\xec))?",""),E.aV("(?:provvigion[ei]|commission[ei]) (?:per |all'|dell'|di |del |della )?(?:agenzia|agente|mediatore)(?: immobiliare)?","affitto agenzia"),E.aV("premio (?:annuale )?(?:dell'|di )assicurazione",w),E.aV("assicurazione (?:annullamento|cancellazione|rimborso)",w),E.aV("(?:spese|costi|costo) (?:di|del|per il) (?:reso|restituzione)","spese di spedizione"),E.aV("(?:ho )?(?:ricevuto|\xe8 arrivat[oa]|mi \xe8 arrivat[oa]) (?:l'ordine|il pacco|un pacco|la bolletta|la fattura|il mio ordine)(?: (?:di|da|del|della))?",""),E.aV("(?:ho |abbiamo )?(?:restituito|riportato|reso) (?:l'|la |il |i |lo )((?:(?:auto|macchina|furgone|scooter|bici|moto|monopattino) (?:a noleggio|noleggiat[oa])|libr[oi] (?:alla|in|della) biblioteca)),?(?: e)?(?: (?:ho )?pagato)?(?= {s}| {w} {s})","$1"),E.aV("(?:(?:ma|che) )?(?:{w} )?me (?:l[oiea]|ne) (?:rid\xe0|rende|restituisce|restituir\xe0|rimborser\xe0|render\xe0|ridar\xe0|rimborsa)(?: (?:dopo|domani|poi|presto))?(?![\\s,]*(?:{s}|(?:la|una) (?:met\xe0|sua|parte)|un terzo))",""),E.aV("(?:(?:ma|che) )?(?:non (?:ancora|me l[oiae] hanno ancora|mi hanno ancora|li hanno ancora)|mai|ancora non) (?:mi hanno )?(?:stat[oiae] )?(?:rimborsat|res|restituit|pagat|ridat|ricevut|vendut)[oiae]",""),E.aV("perch\xe9 (?:me l'|mi |ne )?(?:avevano|hanno|aveva|ha) (?:addebitato|fatto pagare|preso|pagato|prelevato) (?:due volte|il doppio|troppo|di pi\xf9)",""),E.aV("(?:contributo|sussidio|bonus) (?:del|dello|dal) (?:comune|stato|governo)","sussidio"),E.aV("(caparra|cauzione) (?:restituita|resa|ridata|rimborsata)","mi hanno ridato la $1"),E.aV("mi (?:ha|hanno) (?:risarcito|indennizzato)(?: di| con)?","mi hanno rimborsato"),E.aV("(?:ho tirato su|mi sono fatt[oa]) ({s})(?: con)?","ho guadagnato $1"),E.aV("(?:ho )?(?:riportato (?:i |gli )?)?(?:vuoti|vuoto) (?:restituit[oi]|res[oi]|riportat[oi])","rimborso vuoti"),E.aV("(?:ho )?(?:preso|avuto|ricevuto) ({s}) di (?:premio|bonus|incentivo)(?: di (?:natale|produzione))?","bonus $1"),E.aV("(?:premio|incentivo) (?:di produzione|del lavoro|dal lavoro|dal capo|aziendale)","bonus"),E.aV("(?:ho )?(?:fatto|preso|ricevuto|avuto) ({s}) (?:di|in) manc[ei]a?","guadagnato $1"),E.aV("(?:ho )?(?:rispedit|rimandat|spedit|mandat|riportat)[oa](?: indietro)? (?=(?:il|lo|la|i|gli|le|un|una) {w}(?: {w})* {s})(?<=(?:indietro|rispedito) )","ho restituito "),E.aV("(?<!\\d.*)(?:e )?l(?:'|i |e )(?:ho )?(?:res|restituit|rispedit|riportat|rimandat)[oaie](?: indietro)?(?=[\\s,]+{s}\\W*$)"," rimborso "),E.aV("(?:ho )?(?:subaffittato|subaffitto)","incassato"),E.aV("{w} mi ha comprato (?:il|lo|la|i|gli|le|l') ?({t}) per (?={s})","venduto $1 per "),E.aV("storno","rimborso"),E.aV("(?:ho )?(?:riavuto|recuperato|ripreso) (?:la|il) (?=cauzione|caparra|deposito)","mi hanno ridato la ")],B.a4("F<+(cY,j(e0))>"))})
x($,"fbB","e_j",()=>E.cLA("indietro|riavuto|recuperato|ripreso|restituito|reso|ridat[oa]|riportato|rimborso|rimborsato|vendut[oaie]|vendita|rispedito","(?:spese di )?(?:spedizione|pulizia|gestione)|spese|pulizie|commission[ei]|danni|riparazioni|tariffa|trattenuta","meno|togliendo|si sono tenuti|hanno trattenuto|trattenuti","non|ancora|voglio|devo","di|del|della|delle|per|la|il|le|i|in|un|una|e|ma|che|su|vinted|subito|ebay|pagato|ho|euro"))
x($,"f2O","cWZ",()=>{var w=C.kM.gcl()
return"("+w.aa(w,"|")+")"})
x($,"erT","dn9",()=>A.e4i())
x($,"erS","dn8",()=>E.dK("caffe bar film toast auto foto moto sushi cocktail spritz hamburger croissant kebab drink taxi teh gin sandwich smoothie jeans polo yogurt cd tramezzino ticket t-shirt poke snack uova paia"))
x($,"fbD","e_l",()=>E.bky("vuot[oaie]|pien[oaie]|cancella|elimina|togli|leva|rimuovi|cambia|correggi|scambia|scusa|anzi|sbagliat[oa]|(?<!io e |con |in |me e )altr[oaie]|\\d (?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)|(?:ogni|al) (?:mese|settimana|anno|giorno)|regalat[oaie]|stipendio|vendut[oaie]|ho (?:restituito|riportato|reso)|guadagnato|vinto|per (?:il )?(?:mio |suo |tuo )?compleanno|(?<! e )(?:mamma|pap\xe0|madre|padre|nonn[aoi]|genitori|zi[aoi]|suocer[aoi]|capo) mi (?:ha |hanno )?(?:dat[oi]|d\xe0|danno)|rimborso|rate|batteria|(?:e poi|ah|anche) (?:[a-z\xe0-\xff]+ )?(?:mi|me ne) (?:ha|hanno)","centesim[oi]",C.dLH,B.c([C.edp,C.exj,C.e7M,C.er0,C.ebf,C.e2j,C.efh,C.e0Y,C.e5o,C.ekT,C.eks,C.eyU,C.ezG,C.e24,C.e4r,C.eut,C.egp,C.ebI,C.ewF,C.eBu,C.eu8,C.eem,C.ehp,C.elm,C.enf,C.elk,C.evM,C.eAD,C.ecO,C.elE,C.ey_,C.enU,C.e9i,C.emT,C.evD,C.evF,C.ekp,C.eh9,C.e1L,C.e3W,C.e8U,C.eAC,C.ebb,C.era],B.a4("F<+(fZ,j)>")),"euro","(\\d+)(?:\\s*(?:\u20ac|euro))?\\s+e\\s+(\\d\\d)(?!\\s*(?:%|\u20ac|euro|per|di|li|le|l.|me|mi|sono|erano|a|in(?!\\s+(?:due|tre|quattro|cinque|sei|sette|otto|nove|dieci|\\d)))(?![a-z\xe0-\xff]))","anche|poi|inoltre|ah|eh|allora|e|ma|per\xf2|cio\xe8|quindi|poi|in|con|di|da|per|a|tra|fra|che|un|una|il|la|lo|io|ho|abbiamo|ce|ne",C.dHF,"era|erano|\xe8|sono|(?:\xe8|sono) costat[oaie]|costava(?:no)?|(?:\xe8|sono) venut[oaie]|fa|fanno|viene|vengono","(?!(?:io|mi|me|ci|si|se|lo|la|le|li|gli|ne|che|e|ho|ha|abbiamo|non|solo|noi|parte|met\xe0|resto|poi|anche|il|a|di|ma|per\xf2|sconto|cassa)(?![a-z\xe0-\xff]))(?:(?:il mio|la mia|i miei|le mie|mio|mia|un|una|gli|l') ?)?[a-z\xe0-\xff]+"))
x($,"fbC","e_k",()=>A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:con|col|c'era|avevano|aveva|e|ma|meno|in|mi|hanno|ha|fatto|scontat[oaie]|ridott[oaie]|era|erano|al)\\s+)*(?:(?:un|uno|il|lo)\\s+)?(?:sconto\\s+)?(?:(?:del|di|al)\\s+(?:un\\s+)?|dell')?(\\d\\d?)\\s*(?:%|per\\s*cento)(?:\\s+(?:di\\s+(?:sconto|ribasso)|in\\s+meno|scontat[oaie]))?(?!\\s+(?:di\\s+mancia|in\\s+pi\xf9))"))
x($,"fbF","e_n",()=>B.c([new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])((?:cancella|elimina|togli)\\s+(?:questo|quello|quella|l'ultimo|l'ultima))\\s+(?!(?:e|di|da|per|in|che)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?=[a-z\xe0-\xff].*\\d)"),new A.cHY()),new B.d(A.cW("^\\W*(?:(?:e|ma|alla\\s+fine)\\s+)*(?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+da\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:l[oaie]\\s+(?:restituisco|rendo|riporto|rimando|ho\\s+res[oaie])|(?:l'|l[oaie]\\s+)ho\\s+(?:restituit|riportat)[oaie])(?=\\W*$)"),new A.cHZ()),new B.d(A.cW("^\\W*(?:(?:alla\\s+fine|per\xf2|ma)[\\s,]+)+(?:((?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+no|niente\\s+((?:il\\s+|la\\s+|lo\\s+|i\\s+|gli\\s+|le\\s+|l')?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+))(?=\\W*$)"),new A.cI_()),new B.d(A.cW("[\\s,]+(?:la\\s+)?met\xe0\\s+(?:del|della|dello)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:\xe8|era)\\s+\\S+$"),new A.cIa()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])ho\\s+anticipato(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIl()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:abbiamo\\s+)?(?:fatto|facciamo)\\s+a\\s+met\xe0\\s+(\\D+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))"),new A.cIw()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:diviso\\s+)?(?:in|per|tra)\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?:quindi|cio\xe8|allora|fanno|fa|sono)\\s+(?:sono\\s+|fanno\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:a\\s+testa|ciascuno|ognuno|a\\s+persona)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIH()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:e\\s+)?(?:(?:abbiamo\\s+)?(?:fatto|facciamo|pagato|diviso)\\s+)?alla\\s+romana[\\s,]+(?:eravamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIS()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?:e\\s+|quindi\\s+)*(?:abbiamo\\s+(?:diviso|fatto\\s+alla\\s+romana)|dividiamo|si\\s+divide|diviso|(?:paghiamo\\s+|pagato\\s+)?alla\\s+romana)(?:\\s+(?:tutto|il\\s+conto|alla\\s+romana))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cJ_()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:la|lo|li|le|l'|che)\\s*)?(?:divid[oe]|(?:da\\s+)?dividere|dividiamo|divider\xf2|(?:ho|abbiamo)\\s+divis[oaie]|divis[oaie])\\s+(?:con|insieme\\s+a)\\s+(?:altr[ie]\\s+|(?:i|le)\\s+(?:miei\\s+|mie\\s+)?)?(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+"),new A.cJ0()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:la|lo|li|le|l'|che)\\s*)?(?:divid[oe]|(?:da\\s+)?dividere|dividiamo|divider\xf2|(?:ho|abbiamo)\\s+divis[oaie]|divis[oaie])\\s+(?:con|insieme\\s+a)\\s+(?:(?:il|la)\\s+)?(?:(?:mio|mia)\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cJ1()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:io\\s+)?(?:ho\\s+)?(?:pagato|pago|messo|metto)\\s+(?:solo\\s+|io\\s+)?(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s+\\d)|(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ognuno|ciascuno)\\s+(?:paga|mette|ha\\s+pagato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cI0()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:io\\s+)?(?:ho\\s+)?(?:pago|pagato|messo|metto)\\s+(?:solo\\s+|soltanto\\s+)?(?:io\\s+)?un\\s+(terzo|quarto)|un\\s+(terzo|quarto)\\s+(?:lo\\s+(?:pago|metto)|l'ho\\s+(?:pagato|messo))\\s+io|solo\\s+un\\s+(terzo|quarto))(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cI1()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?!(?:euro|e|poi|anche|ah|inoltre|ma)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+){0,4}?)[\\s,]+(?:ma\\s+|e\\s+)?(?:io\\s+)?(?:(?:ci\\s+|ne\\s+)?(?:metto|ho\\s+mess[oi])(?:\\s+solo|\\s+soltanto|\\s+io)?|(?:ma\\s+)?(?:io\\s+)?(?:ho\\s+pagato|pago)\\s+(?:solo|soltanto)|la\\s+mia\\s+(?:quota|parte)(?:\\s+(?:\xe8|era|sono|erano|fa))?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cI2()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?!(?:euro|e|poi|anche|ah|inoltre|ma)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+){0,4}?)[\\s,.]+(?:ma\\s+|e\\s+(?!poi)|per\xf2\\s+)*(?!(?:e|poi|anche|ah|inoltre)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:(?:mio\\s+|mia\\s+|un\\s+|la\\s+|il\\s+|gli\\s+|i\\s+)*([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+)?(?:mi|me\\s+ne|me\\s+li)\\s+(?:ha\\s+|hanno\\s+)?(?:gi\xe0\\s+|poi\\s+)?(?:dat[oi]|ridat[oi]|restituit[oi]|res[oi]|rimborsat[oi]|mandat[oi]|fatto\\s+(?:un\\s+)?bonifico\\s+di|dev[eo]|devono|fa\\s+avere|manda|rimborsa|rid\xe0|d\xe0|ridanno|danno|rende|restituisce|restituiscono)\\s+(?:gi\xe0\\s+|indietro\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?:\\s+indietro)?(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cI3()),new B.d(A.cW("(?:(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+)?(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])mi\\s+(?:ha|hanno)\\s+(?:gi\xe0\\s+|poi\\s+)?(?:dato|ridato|restituito|reso|pagato|rimborsato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cI4()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:meno\\s+(?:il\\s+)?|scontat[oaie]\\s+(?:del|di(?:\\s+un)?)\\s+)(\\d\\d?)\\s*(?:%|per\\s*cento)(?:\\s+di\\s+sconto)?"),new A.cI5()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:con\\s+)?(?:il\\s+|un\\s+)?(\\d\\d?)\\s*(?:%|per\\s*cento)\\s+(?:in\\s+)?meno(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cI6()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:meno\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:di\\s+|per\\s+il\\s+)(?:buono|buoni(?:\\s+pasto)?|sconto|coupon|bonus)|(?:ma\\s+)?(?:con|usando|ho\\s+usato)\\s+(?:un\\s+|una\\s+|il\\s+|la\\s+)?(?:gift\\s+card|carta\\s+regalo|buono|coupon|bonus|sconto)\\s+(?:da|di)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?!\\s*(?:%|per\\s*cento))"),new A.cI7()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?con\\s+(?:lo\\s+|il\\s+(?:codice\\s+|buono\\s+)?)sconto\\s+(?:soci\\s+|fedelt\xe0\\s+|tessera\\s+)?(?:a\\s+|sono\\s+|era(?:no)?\\s+|viene\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cI8()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?con\\s+la\\s+mancia\\s+(?:sono\\s+|erano\\s+|fa\\s+|fanno\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cI9()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+per\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+(?!euro|person)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+[aei])(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIb()),new B.d(A.cW("(?<!(?:costava|costavano|veniva|venivano|prima|da)\\s)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?(?:alla\\s+fine\\s+)?(?:(?:l'|li\\s+|le\\s+)?(?:ho\\s+)?pagat[oaie]\\s+(?:solo\\s+)?|(?:l'|li\\s+|le\\s+)ho\\s+(?:pres|comprat)[oaie]\\s+a\\s+|(?:ne|gliene|gli)\\s+ho\\s+(?:dat[oi]|lasciat[oi])\\s+|(?:ho\\s+)?arrotondato\\s+a\\s+)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?:\\s+(?:con\\s+(?:lo|uno)\\s+sconto|in\\s+saldo|in\\s+offerta|scontat[oaie]|in\\s+tutto|con\\s+la\\s+mancia))?(?=\\W*$)"),new A.cIc()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,:]+(?:di\\s+cui\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:di|per|da)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+(?:e\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:di|per|da)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cId()),new B.d(A.cW("^\\W*(?:no\\s+|ma\\s+)?((?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0|mia|parte|altr|rest)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:l'ha|l'hanno|li\\s+ha|le\\s+ha|me\\s+l'ha)\\s+(?:pagat|offert|mess)[oaie]\\s+(?!io)\\D+$"),new A.cIe()),new B.d(A.cW("^\\W*(?:ma\\s+|no\\s+)?(?:offre|ha\\s+offerto|ha\\s+pagato|paga)\\s+(?:tutto\\s+)?(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|la(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|il(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|un|tutto(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|met\xe0)(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?:\\s+(?:lei|lui|tutto))?(?=\\W*$)"),new A.cIf()),new B.d(A.cW("^\\W*(?:no[\\s,]+)?((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)[\\s,]+no\\W*$"),new A.cIg()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(in\\s+contanti|con\\s+la\\s+carta|ieri)[\\s,]+(tutt[ie](?:\\s+e\\s+(?:due|tre))?|entramb[ie]|tutto)(?=\\W*$)"),new A.cIh()),new B.d(A.cW("^\\W*(?:no\\s+)?(?:ho\\s+sbagliato|mi\\s+sono\\s+sbagliat[oa]|scusa)[\\s,]+(?=(?:(?:il|lo|la|i|gli|le)\\s+|l')[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+era)"),new A.cIi()),new B.d(A.cW("^\\W*(?:no\\s+)?non\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIj()),new B.d(A.cW("^\\W*((?:l'ultim|il\\s+prim|la\\s+prim|il\\s+second|la\\s+second|il\\s+terz|la\\s+terz)[oa])[\\s,]+no\\W*$"),new A.cIk()),new B.d(A.cW("^\\W*(?:no\\s+)?lascia(?:mo)?\\s+(?:stare|perdere)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIm()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:mi\\s+(?:sono|ero)|ho|avevo)\\s+dimenticat[oa]\\s+(?=\\D*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))"),new A.cIn()),new B.d(A.cW("^(\\W*(?:in\\s+realt\xe0\\s+)?(?:era(?:no)?|sono)\\s+)(?:due|tre|quattro|cinque|sei|[2-6])\\s+(?!euro|e(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|con|in|per|di|a(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])|giorn|settiman|mes|cent|volt|person)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$))"),new A.cIo()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])di\\s+nuovo(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIp()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:lo|la|li|le)\\s+)?(?:paghiamo|pagat[oaie]|abbiamo\\s+pagato|siamo|dividiamo)\\s+in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?:\\s+a\\s+(?:dividere|pagare))?(?=\\W*$)"),new A.cIq()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|con|c'era|avevo|mi\\s+hanno\\s+fatto|ho\\s+avuto)\\s+)*(?:(?:il|lo|un|uno)\\s+)?(?:sconto\\s+(?:del(?:l')?\\s*|di\\s+)?(\\d\\d?)\\s*(?:%|per\\s*cento)|(\\d\\d?)\\s*(?:%|per\\s*cento)\\s+di\\s+(?:sconto|ribasso))(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIr()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|con|c'era|avevo|mi\\s+hanno\\s+fatto|ho\\s+avuto)\\s+)*(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+(?:sconto|ribasso|buono)|(?:lo\\s+|uno\\s+)?sconto\\s+(?:di|da)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIs()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|poi|per\xf2|me|l'|lo|la|li|le|ho|hanno|\xe8|sono|era|erano|stat[oaie])\\s*)*(?:ridott|scontat|pres|pagat|fatt|comprat|abbassat|trovat|lasciat|sces|vendut)[oaie]\\s+(?:solo\\s+)?a\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIt()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|per\xf2|di\\s+cui)\\s+)*(?:(?:il\\s+mio|la\\s+mia|il\\s+nostro|la\\s+nostra)\\s+(?:(?:conto|quota|parte|met\xe0|totale)\\s+)?(?:(?:\xe8|era|sono|erano|fa|viene)\\s+(?:di\\s+)?)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|(?:di\\s+)?mi[eo]i?\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|a\\s+me\\s+(?:tocca(?:no)?|toccano|vengono)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|(?:io\\s+)?ne\\s+(?:pago|metto|ho\\s+(?:mess|pagat)[oi])\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIu()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:ma|e|per\xf2|di\\s+cui)\\s+)*(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:li|le|me\\s+li|l')\\s*(?:mette|paga|d\xe0|ha\\s+mess[oi]|ha\\s+pagat[oi]|ha\\s+dat[oi]|deve|rid\xe0)\\s+(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))(?:mio\\s+|mia\\s+|il\\s+|la\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+|(?:mio\\s+|mia\\s+|il\\s+|la\\s+)*(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:ne\\s+|ci\\s+)?(?:mette|ha\\s+messo|(?:ne\\s+)?paga|ne\\s+ha\\s+(?:messi|pagati))\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIv()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:a\\s+rate|in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+rate)[\\s,]+(?:da\\s+|di\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?=al\\s+mese|ogni\\s+mese|mensili)"),new A.cIx()),new B.d(A.cW("^\\W*(?:no\\s+)?(?:il\\s+|lo\\s+|la\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+era\\s+(?:in\\s+realt\xe0\\s+)?(?:un\\s+|uno\\s+|una\\s+|un')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cIy()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+((?:[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+){1,5}?)(?:ho\\s+)?pagato\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIz()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:(?:e\\s+|ma\\s+)?(?:ognuno|ciascuno)\\s+(?:ha\\s+pagato|paga|mette|ha\\s+messo)?\\s*(?:il\\s+suo|la\\s+sua(?:\\s+parte)?)?[\\s,]+)?(?:e\\s+|ma\\s+)?io\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIA()),new B.d(A.cW("^\\W*(?:poi\\s+|ma\\s+|per\xf2\\s+)*(?:l'|li\\s+|le\\s+)ho\\s+(?:poi\\s+)?(?:restituit|res|riportat|ridat)[oaie](?:\\s+indietro)?(?=\\W*$)"),new A.cIB()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+paia(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?!\\s+di)"),new A.cIC()),new B.d(A.cW("^\\W*(?:no\\s+)?(?:era(?:no)?|costava(?:no)?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cID()),new B.d(A.cW("^\\W*aggiungi\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:al|allo|alla|ai|agli|alle|all')\\s*(?!lista|conto|tutt)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cIE()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:mio|mia|il|la)\\s+)*(?!io(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+(?:ne\\s+|ci\\s+)?(?:mette|paga|ha\\s+messo|ha\\s+pagato)\\s+(?:la\\s+)?met\xe0(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIF()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|e\\s+)?noi\\s+(?:ne\\s+|ci\\s+)?(?:mettiamo|paghiamo|abbiamo\\s+(?:messo|pagato))\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIG()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:pagat[oaie]\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)\\s+rate(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cII()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo|siamo)\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?=\\W*$)"),new A.cIJ()),new B.d(A.cW("^\\W*(?:ma\\s+|no\\s+)?(?:mi|me\\s+l'|ci)\\s*ha\\s+offert[oa]\\s+(?:tutto\\s+)?(?!un)(?:mio\\s+|mia\\s+)?[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$)"),new A.cIK()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:(?:era\\s+)?in\\s+(?:offerta|saldo|promozione)\\s+a|alla\\s+cassa\\s+(?:erano|era|sono|\xe8))\\s+(?=(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$))"),new A.cIL()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:e\\s+)?(?:(?:lo\\s+|la\\s+)?abbiamo\\s+)?(?:divis[oaie]|da\\s+(?:dividere|spartire))\\s+(?:(?:in|per|tra)\\s+)?(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)(?:\\s+(?:parti|persone))?(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIM()),new B.d(A.cW("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:ma\\s+|prima\\s+)?(?:costava(?:no)?|veniva(?:no)?|prima\\s+era(?:no)?)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$|[\\s,.]+(?:(?:ah|e|poi|anche|inoltre)\\s+)+(?!\\d|ora))"),new A.cIN()),new B.d(A.cW("^\\W*(?:e\\s+|ma\\s+)?(?!(?:la|una|mia|mi|si|io)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+paga\\s+((?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0)([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)(?=\\W*$)"),new A.cIO()),new B.d(A.cW("(?<=\\d(?:\\s+euro)?)[\\s,.]+(?:e\\s+|ma\\s+)?(?!(?:la|una|mia|mi|si|io)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9]))[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+\\s+paga\\s+(?:(?:il|lo|la|i|gli|le)\\s+|l')(?!met\xe0)[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+(?=\\W*$)"),new A.cIP()),new B.d(A.cW("^\\W*(?:ma\\s+|e\\s+)?(?:meno\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+(?:di|per)\\s+(?:buoni?(?:\\s+pasto)?|sconto|coupon)|(?:con\\s+)?(?:una?\\s+|la\\s+|il\\s+)?(?:gift\\s+card|carta\\s+regalo|buono(?:\\s+sconto)?|coupon)\\s+(?:da|di)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d))(?=\\W*$)"),new A.cIQ()),new B.d(A.cW("^\\W*(?:ma\\s+|e\\s+)?(?:era\\s+|erano\\s+)?(?:ridott|scontat|abbassat)[oaie]\\s+a\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIR()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:eravamo\\s+|siamo\\s+)?in\\s+(due|tre|quattro|cinque|sei|sette|otto|nove|dieci|[2-9]|1\\d)[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+(?:e\\s+|ma\\s+)?(?:io\\s+)?(?:ho\\s+)?pag(?:o|ato)\\s+solo\\s+la\\s+mia(?=\\W*$)"),new A.cIT()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+)?(?:dato|pagato)\\s+(?:con\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)((?:\\s+(?:in|a|al|alla)\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)?)[\\s,]+(?:e\\s+)?(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+resto|(?:il\\s+)?resto\\s+(?:di\\s+|era\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)|mi\\s+(?:ha|hanno)\\s+dato\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)\\s+di\\s+resto)(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIU()),new B.d(A.cW("^\\W*(?:no\\s+|ma\\s+)?((?:il|lo|la|i|gli|le)\\s+|l')([a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)\\s+(?:era|erano|\xe8|sono)\\s+(?:compres|inclus|gratis|gratuit|offert|omaggio)[oaie]?(?=\\W*$)"),new A.cIV()),new B.d(A.cW("^.*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)[\\s,]+offert[oaie]\\s+da\\s+\\D+$"),new A.cIW()),new B.d(A.cW("^\\W*(?:ah\\s+)?s\xec[\\s,]+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIX()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:lo|la|li|le)\\s+(?:facciamo|paghiamo|dividiamo)\\s+a\\s+met\xe0(?:\\s+io\\s+e\\s+[a-z\xe0\xe8\xe9\xec\xf2\xf9&']+)?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])"),new A.cIY()),new B.d(A.cW("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'])(?:ho\\s+(?:dato|lasciato)\\s+)(?:la\\s+|una\\s+)?mancia[\\s,]+(?:di\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euro))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIZ())],B.a4("F<+(cY,j(e0))>")))
x($,"f3P","dTH",()=>new A.csE().$0())
x($,"f2H","a3o",()=>B.b("^(?:euro|euri|eurini|eur|e_|dollar[oi]|usd|franch?[oi]|chf|sterlin[ae])$",!0,!1))
x($,"eYk","d6z",()=>B.b("^(?:centesim[oi]|cents?)$",!0,!1))
x($,"f5k","dV5",()=>B.b("([\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,]\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|[\xba\xb0\xaa]|k\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|it)\\b)?|&|[.,;:!?]",!1,!1))
x($,"eYH","dOC",()=>B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9'\\d])(?:(?:alle|dalle|sulle|verso\\s+le|dopo\\s+le|prima\\s+delle|fino\\s+alle|entro\\s+le|intorno\\s+alle|per\\s+le(?=\\s+\\S+(?:\\s+(?:e|di|del)\\s|\\W*$)))\\s+|(?:all|dall)'(?=una(?![a-z])))(?:\\d{1,2}(?:[:.,]\\d\\d)?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euro))(?:\\s+(?:e|meno)\\s+(?:mezza|mezzo|un\\s+quarto|quarto|tre\\s+quarti|dieci|venti|venticinque|cinque|\\d{1,2})(?!\\s*(?:\u20ac|euro|centesimi)))?(?:\\s+in\\s+punto)?(?:\\s+(?:di|del|della)\\s+(?:mattina|mattino|pomeriggio|sera|notte))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])",!1,!1))
x($,"f1j","dRG",()=>B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?:sono\\s+(?:gi[a\xe0]\\s+|quasi\\s+)?le\\s+|[e\xe8]\\s+(?:gi[a\xe0]\\s+|quasi\\s+)?l')(?:\\d{1,2}(?:[:.,]\\d\\d)?|una|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici)(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euro))(?:\\s+(?:e|meno)\\s+(?:mezza|mezzo|un\\s+quarto|quarto|tre\\s+quarti|dieci|venti|venticinque|cinque|\\d{1,2})(?!\\s*(?:\u20ac|euro|centesimi)))?(?:\\s+in\\s+punto)?(?:\\s+(?:di|del|della)\\s+(?:mattina|mattino|pomeriggio|sera|notte))?(?![a-z\xe0\xe8\xe9\xec\xf2\xf9])(?=\\W*(?:$|[.,!?]))",!1,!1))
x($,"f37","dT2",()=>{var w,v,u=B.D(y.g,y.N)
for(w=C.dHJ.gdq(),w=w.gI(w);w.k();){v=w.gu()
u.p(0,B.b("(?<![a-z\xe0\xe8\xe9\xec\xf2\xf9\\d_])(?:"+v.a+")(?![a-z\xe0\xe8\xe9\xec\xf2\xf9_])",!1,!1),v.b)}return u})
x($,"f7C","dXa",()=>{var w=C.WF.gcl()
return B.b("^("+w.aa(w,"|")+")'(.+)$",!0,!1)})
x($,"f9f","d7s",()=>B.b("^(?:persone|amici|minuti|ore|giorni|settimane|mesi|anni|percent|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)$",!0,!1))
x($,"eXk","dNl",()=>{var w,v,u,t=B.D(y.N,B.a4("u2"))
for(w=0;w<47;++w){v=C.dEd[w].a
u=v[0]
t.p(0,u,A.ecY(u,v[1],v[2],v[3]))}return t})
x($,"f4_","d7d",()=>E.dK("luce pesce chiave carne pane latte sale salame cane veste nave fiore notte noce olive dente sapone melone limone peperone canone mare monte ponte cuore piede rene ape neve torre febbre tosse voce croce pepe\ngiornale mobile regionale collare animale ospedale canale pettine vite rete arte serie specie superficie classe fine mese ale sede fame parte forte grande dolce verde\ninfermiere sangue seme verme cognome nome base cenone pellet moglie madre padre\n"))
x($,"f2f","dSq",()=>B.b("(?:zion|sion|gion|chion|gon|lon|son|ton|ron|don|tor|sor|ent|ant|al|il|ier|tric|trin)$",!0,!1))
x($,"fbA","Aw",()=>{var w=$.dNl(),v=A.di3("eat =3: caff\xe8, caffettino, caff\xe8 macchiato, caff\xe8 al bar, cappuccino, cappuccio, macchiato, marocchino, espresso, decaffeinato, orzo, ginseng, caff\xe8 d'orzo, caff\xe8 lungo, latte macchiato, americano, teh, teh caldo, teh freddo al bar, matcha, chai, cioccolata calda, cornetto, cornetti, brioche, bombolone, bomboloni, gelato, gelati, cono gelato, granita, granite, frapp\xe8, frullato, smoothie, spremuta, centrifuga, crepe, crepes, waffle, toast, tramezzino, tramezzini, pizzetta, pizzette, trancio di pizza, pezzo di pizza, focaccina, arancino, arancini, suppl\xec, cannolo, cannoli, sfogliatella, pasticcino, pasticcini, colazione, colazioni, merenda, merende, spuntino, donut, muffin\neat =6: coca, coca zero, birra, birre, birretta, birrette, birrozza, spritz, aperitivo, aperitivi, apericena, aperol, prosecco, calice, calici, calice di vino, bicchiere di vino, bibita, bibite, amaro, amari, digestivo, shottino, shottini, cicchetto, cicchetti, negroni, media chiara\nfun eat =12: cocktail, drink, gin tonic, mojito, long drink, bevute, giro di birre, giro di drink, bottiglia al tavolo\neat =13: men\xf9, men\xf9 del giorno, men\xf9 fisso, panino, panini, piadina, piadine, tigella, tigelle, pizzata, tagliatelle, grigliatona, fonduta, raclette, bourguignonne, focacceria, piadineria, arancino, arancini, focaccia ripiena, panzerotto, panzerotti, hamburger, burger, pizza, pizze, pizza margherita, pizza al taglio, pizza d'asporto, kebab, kebap, falafel, burrito, taco, tacos, hot dog, ramen, sushi, poke, pok\xe9, noodles, insalatona, pranzo veloce, tavola calda, rosticceria, pollo allo spiedo, patatine fritte, fritto misto, fritti, food truck, piatto unico, primo piatto, brunch, pranzo di lavoro, pausa pranzo, buoni pasto, tagliere, lampredotto, porchetta\neat =25: pranzo, pranzi, pranzare, pranzato, cena, cene, cenare, cenato, cenetta, pranzo fuori, cena fuori, mangiare fuori, mangiato fuori, mangiare, mangiato, cena aziendale, cena di natale, cenone, ristorante, ristoranti, cibo a domicilio, cibo d'asporto, da asporto, asporto, domicilio, buffet, pizzeria, trattoria, osteria, agriturismo, braceria, steakhouse, grigliata, giapponese, cinese, messicano, indiano, tailandese, greco, vegetariano, hamburgeria, paninoteca, sushi all you can eat, all you can eat, cena di pesce, conto del ristorante\neat =7: bar, bistrot, gelateria, pasticceria, caffetteria, pub, birreria, enoteca, mensa, chiosco, chioschetto, paninaro, pizzaiolo, piadineria, friggitoria, sala da teh, wine bar\nfood =35: spesa, spesa settimanale, spesa della settimana, spesa del mese, spesa grande, spesona, spesa al mercato, supermercato, supermercati, super, supermarket, ipermercato, discount, mercato, mercato rionale, alimentari, generi alimentari, cibo, minimarket, negozio di alimentari, dispensa, provviste, ortofrutta, fruttivendolo, verduraio, negozio biologico, erboristeria, gastronomia\nfood =4: latte, pane, pagnotta, filone di pane, pancarr\xe8, pan carr\xe8, panini per casa, uova, uovo, burro, margarina, formaggio, formaggi, mozzarella, mozzarelle, ricotta, parmigiano, grana, pecorino, gorgonzola, stracchino, mascarpone, yogurt, panna, farina, zucchero, sale, pepe, riso, pasta, spaghetti, penne, gnocchi, tortellini, ravioli, lasagne, cereali, avena, muesli, miele, marmellata, nutella, crema di nocciole, ketchup, maionese, senape, olio, olio d'oliva, olio extravergine, aceto, aceto balsamico, spezie, tofu, hummus, fagioli, lenticchie, ceci, piselli, pomodoro, pomodori, pomodorini, passata, passata di pomodoro, pelati, sugo, pesto, patate, patata, cipolla, cipolle, aglio, carote, cetrioli, lattuga, insalata, spinaci, broccoli, cavolfiore, funghi, peperoni, peperone, avocado, mais, zucchine, zucchina, melanzane, melanzana, finocchi, carciofi, zucca, radicchio, rucola, frutta, verdura, verdure, frutta e verdura, mele, mela, banane, banana, arance, arancia, limoni, limone, fragole, mirtilli, lamponi, uva, melone, anguria, ananas, mango, pere, pera, pesche, albicocche, ciliegie, kiwi, mandarini, clementine, cachi, fichi, castagne, noci, mandorle, arachidi, pistacchi, frutta secca, coca cola, cocacola, pepsi, fanta, aranciata, chinotto, limonata, estath\xe9, teh freddo, succo, succhi, succo di frutta, succo d'arancia, acqua, acqua frizzante, acqua naturale, bottiglia d'acqua, bottigliette d'acqua, cassa d'acqua, casse d'acqua, energy drink, red bull, monster, tisana, tisane, bustine di teh, caff\xe8 macinato, caff\xe8 in grani, caff\xe8 in polvere, cialde, cialde del caff\xe8, capsule del caff\xe8, capsule, latte d'avena, latte di mandorla, latte di soia, cioccolato, cioccolata, tavoletta di cioccolato, cioccolatini, caramelle, gomme, gomme da masticare, chewing gum, patatine, sacchetto di patatine, popcorn, biscotti, grissini, taralli, cracker, crackers, fette biscottate, snack, merendine, focaccia, pizza surgelata, surgelati, piatti pronti, barrette, ghiaccio, brodo, dado, zuppa, minestrone, olive, tonno, scatolette di tonno, pangrattato, lievito, torta, torte, crostata, pandoro, panettone, torrone, colomba, uovo di pasqua, dolci, dolce\nfood =12: carne, manzo, macinato, carne macinata, bistecca, bistecche, fettine, pollo, petto di pollo, maiale, vitello, agnello, bacon, pancetta, guanciale, prosciutto, prosciutto crudo, prosciutto cotto, salame, salumi, affettati, mortadella, bresaola, speck, salsiccia, salsicce, wurstel, w\xfcrstel, tacchino, salmone, merluzzo, orata, branzino, pesce, gamberi, gamberetti, vongole, cozze, calamari, polpo, vino, vini, bottiglia di vino, bottiglie di vino, vino rosso, vino bianco, spumante, champagne, vodka, whisky, gin, rum, tequila, liquore, grappa, limoncello, alcolici, cassa di birra, confezione di birre, macelleria, macellaio, pescheria, pescivendolo, salumeria, salumiere, panificio, panetteria, forno, panettiere, fornaio, torta di compleanno, caseificio\ncare =8: shampoo, sciampo, balsamo, maschera per capelli, gel, bagnoschiuma, doccia schiuma, docciaschiuma, sapone, saponetta, sapone per le mani, dentifricio, spazzolino, spazzolini, filo interdentale, collutorio, deodorante, rasoio, rasoi, lamette, schiuma da barba, dopobarba, crema, crema idratante, crema mani, crema viso, crema solare, protezione solare, burrocacao, burro di cacao, cotton fioc, dischetti di cotone, cotone, assorbenti, assorbente, tamponi, fazzoletti, fazzolettini, salviette, salviettine, lacca, tinta, tinta per capelli, elastici per capelli, spazzola, pettine, pinzette, tagliaunghie, lima per unghie, preservativi, profilattici, gel igienizzante, amuchina, struccante, prodotti per l'igiene, bagno schiuma\ncare =22: trucco, trucchi, rossetto, mascara, fondotinta, correttore, smalto, smalto per unghie, profumo, colonia, cosmetici, siero viso, piastra per capelli, phon, asciugacapelli, arricciacapelli, spazzolino elettrico, profumeria, make up\nhair care =22: parrucchiere, parrucchiera, taglio di capelli, taglio capelli, taglio, tagliare i capelli, tagliato i capelli, piega, colpi di sole, meches, barbiere, barba, salone di bellezza, centro estetico, estetista\ncare =35: manicure, pedicure, unghie, ceretta, depilazione, laser, epilazione, pulizia del viso, massaggio, massaggi, spa, terme, sauna, solarium, lampada abbronzante, tatuaggio, tattoo, piercing, sopracciglia, ciglia\nclothes =32: camicia, camicie, maglietta, magliette, t shirt, t-shirt, maglia, maglie, polo, camicetta, top, maglione, maglioni, felpa, felpe, cardigan, giacca, giacche, jeans, pantaloni, pantalone, pantaloncini, bermuda, shorts, leggings, tuta, gonna, vestito, vestiti, abito, abiti, completo, cappotto, giubbotto, giubbino, piumino, impermeabile, k way, gilet, cravatta, cintura, sciarpa, guanti, cappello, cappellino, berretto, costume, costume da bagno, bikini, pigiama, pigiami, accappatoio, vestaglia, divisa, abbigliamento, vestiti invernali, costume di carnevale, smoking, canottiera, canotta\nkids clothes =25: vestiti per bambini, vestiti dei bambini, vestiti per il bambino, vestiti per la bambina, body per neonato, tutina, tutine, scarpine\nclothes =12: calzini, calze, intimo, biancheria intima, mutande, boxer, slip, reggiseno, collant, lavanderia, tintoria, sarta, sarto, sartoria, orlo dei pantaloni\nclothes jewelry =40: borsa, borse, borsetta, portafoglio nuovo, portamonete, occhiali da sole, ombrello, zaino, zainetto, marsupio\nshoes clothes =65: scarpe, scarpa, scarpe da ginnastica, scarpe da corsa, scarpe da calcio, sneakers, stivali, stivaletti, sandali, tacchi, ciabatte, infradito, pantofole, mocassini, negozio di scarpe, calzolaio, solette, lacci, scarponi, scarponcini\njewelry clothes gifts =70: orologio, collana, orecchini, bracciale, braccialetto, anello, anello di fidanzamento, fedi, gioiello, gioielli, gioielleria, orologeria, spilla\ntech =22: caricatore, caricabatterie, caricabatteria, carica batterie, cavo, cavetto, cavo usb, cavo hdmi, adattatore, power bank, powerbank, chiavetta, chiavetta usb, chiavetta internet, scheda di memoria, mouse, tappetino del mouse, cover, cover del telefono, custodia, custodia del telefono, pellicola, vetro temperato, prolunga, ciabatta elettrica, presa multipla, pile, batterie, cartucce, cartuccia, cartucce della stampante, inchiostro, toner, router, modem, webcam\ntech =90: cuffie, cuffiette, auricolari, airpods, tastiera, cassa bluetooth, casse, altoparlante, altoparlanti, hard disk, disco esterno, ssd, monitor, stampante, scanner, smartwatch, orologio intelligente, kindle, alexa, proiettore, soundbar, telecomando, scheda video, drone, cambio schermo, schermo del telefono, riparazione del telefono, riparazione del cellulare, riparazione del computer, aggiustare il telefono\ntech =650: portatile, computer, computer portatile, laptop, pc, pc portatile, macbook, imac, tablet, ipad, iphone, telefono nuovo, cellulare nuovo, smartphone, televisione, televisore, tv, tele, smart tv, macchina fotografica, fotocamera\ntech gaming =45: controller, joystick, joypad, mouse da gaming\ngaming fun tech =350: playstation, play, xbox, nintendo switch, nintendo, console, steam deck\ngaming fun =35: videogioco, videogiochi, gioco per la play, gioco della play, steam, skin, dlc, v bucks\nmusic fun tech =30: corde per chitarra, corde della chitarra, vinile, vinili, cd, spartiti, spartito, plettri, bacchette da batteria\nmusic fun hobby =250: chitarra, pianoforte, tastiera musicale, ukulele, violino, basso, microfono, amplificatore\nmusic kids school fun =40: lezione di chitarra, lezioni di chitarra, lezioni di piano, lezioni di pianoforte, lezioni di musica, lezioni di canto, corso di musica\noffice school =8: penna, penne biro, biro, matita, matite, quaderno, quaderni, blocco note, bloc notes, carta per stampante, risma di carta, risma, buste, graffette, pinzatrice, cartellina, raccoglitore, raccoglitori, evidenziatore, evidenziatori, pennarello, pennarelli, gomma da cancellare, righello, post it, calcolatrice, agenda, calendario, cartoleria, cancelleria, materiale per ufficio, colla, scotch, nastro adesivo, fotocopie, fotocopia, copie, stampe, stampare, copisteria\nschool office =40: materiale scolastico, libri di testo, libri di scuola, libri scolastici, ripetizioni, lezioni private, lezione privata, lezioni di inglese, corso, corso di inglese, corso online, corso di lingua, workshop, seminario, gita, gita scolastica, mensa scolastica, mensa della scuola, buoni mensa, udemy, esame, tassa d'esame, diario scolastico\nschool =600: retta, retta scolastica, retta universitaria, tasse universitarie, iscrizione all'universit\xe0, universit\xe0, master, scuola, rata dell'universit\xe0\nbooks fun school =16: libro, libri, romanzo, fumetto, fumetti, manga, ebook, audiolibro, libreria del centro, libreria\nbooks fun subs =3: rivista, riviste, giornale, giornali, quotidiano, edicola, giornalaio\nhome care =6: carta igienica, carta da cucina, carta casa, scottex, rotolo di carta, tovaglioli, tovagliolini, detersivo, detersivi, detersivo per i piatti, detersivo per la lavatrice, pastiglie per la lavastoviglie, pastiglie lavastoviglie, sale per lavastoviglie, ammorbidente, candeggina, ammoniaca, prodotti per la pulizia, prodotti per pulire, sgrassatore, lavapavimenti, lavavetri, spugne, spugna, spugnette, strofinacci, panni, sacchi della spazzatura, sacchetti della spazzatura, sacchi immondizia, alluminio, carta stagnola, pellicola trasparente, carta forno, sacchetti freezer, scopa, mocio, secchio, paletta, guanti di gomma, deodorante per ambienti, insetticida, zampirone, lampadina, lampadine, fiammiferi, accendigas, anticalcare, disgorgante, smacchiatore, stendino, mollette, grucce, asse da stiro, bidone, pattumiera, cose per la casa, roba per la casa, casalinghi, pulizie, pulizia\nhome clothes =8: lavatrice a gettoni, lavanderia a gettoni, lavanderia self service, bucato\nkitchen home furniture =22: padella, padelle, pentola, pentole, pentolino, casseruola, teglia, piatto, piatti, ciotola, ciotole, tazza, tazze, tazzina, tazzine, bicchiere, bicchieri, calici di cristallo, posate, forchette, cucchiai, cucchiaini, coltello, coltelli, cavatappi, apriscatole, apribottiglie, contenitori, contenitore, tupperware, stoviglie, presine, bilancia da cucina, caraffa filtrante, filtri per l'acqua, pelapatate, grattugia, scolapasta, colino, borraccia, moka, tovaglia, grembiule\nkitchen home tech =60: tostapane, bollitore, frullatore, mixer, minipimer, macchina del caff\xe8, macchinetta del caff\xe8, microonde, forno a microonde, friggitrice ad aria, air fryer, robot da cucina, bimby, planetaria, pentola a pressione, sbattitore, spremiagrumi\nhome tech furniture =300: aspirapolvere, folletto, roomba, lavatrice, asciugatrice, frigorifero, frigo, congelatore, freezer, lavastoviglie, forno nuovo, piano cottura, fornelli, ferro da stiro, ventilatore, stufa, stufetta, termosifone, condizionatore, climatizzatore, deumidificatore, umidificatore, macchina da cucire, elettrodomestico, elettrodomestici\nhome housing =45: colf, donna delle pulizie, signora delle pulizie, impresa di pulizie, badante, domestica\ndecor furniture home =30: candela, candele, vaso, vasi, cornice, cornici, poster, quadro, quadri, specchio, tappeto, tappeti, tende, tenda, veneziane, tapparelle, cuscino, cuscini, guanciali, coperta, coperte, plaid, piumone, copripiumino, lenzuola, lenzuolo, federa, federe, asciugamano, asciugamani, tappetino, tappetino da bagno, zerbino, tenda della doccia, tovagliette, lampada, lampade, lampadario, luci di natale, lucine, sveglia, scatole, scatola, cesto, cesta, decorazioni, addobbi, addobbi di natale, albero di natale, palline di natale, presepe, carta da parati, appendiabiti\nfurniture =230: divano, divani, poltrona, poltrone, sedia, sedie, tavolo, tavolino, scrivania, sedia da ufficio, libreria nuova, scaffale, scaffali, mensola, mensole, armadio, cassettiera, com\xf2, credenza, comodino, comodini, letto, rete del letto, materasso, materassi, topper, sgabello, sgabelli, mobile, mobili, mobile tv, mobiletto, culla\ntools home =18: cacciavite, viti, vite, bulloni, chiodi, martello, punte del trapano, chiave inglese, pinza, pinze, sega, metro a nastro, scala, cassetta degli attrezzi, carta vetrata, vernice, pennello, pennelli, rullo, pittura, pittura per le pareti, stucco, silicone, colla forte, attak, nastro isolante, legno, assi di legno, piastrelle, rubinetto, soffione, cerniere, tasselli, lucchetto, serratura, copia delle chiavi, duplicato chiavi, duplicato delle chiavi, chiavi, interruttore, presa, ferramenta, bricolage, attrezzi, attrezzo, materiale edile\ntools home housing =110: trapano, avvitatore, tuttofare, idraulico, elettricista, fabbro, imbianchino, falegname, muratore, riparazione, riparazioni, ristrutturazione, tecnico della caldaia, revisione della caldaia, manutenzione della caldaia, manutenzione caldaia, caldaia, spurgo\ngarden home =16: pianta, piante, semi, terriccio, terra per i vasi, concime, fertilizzante, vaso per piante, annaffiatoio, tubo dell'acqua, pala, rastrello, cesoie, vivaio, garden center, giardinaggio, giardino, carbone, carbonella, basilico\ngarden home furniture =180: tagliaerba, tosaerba, barbecue, griglia, mobili da giardino, ombrellone da giardino, giardiniere, piscina gonfiabile\ncrafts hobby fun =13: lana, gomitoli, gomitolo, stoffa, stoffe, tessuto, tessuti, filo, fili, aghi, perline, tela, tele, acquerelli, acrilici, colori, pastelli, tempere, matite colorate, pennelli da pittura, adesivi, glitter, plastilina, das, argilla, merceria, cucito\nhobby fun =35: modellino, modellini, miniature, warhammer, carte pokemon, carte pok\xe9mon, bustine pokemon, figurine, pacchetti di figurine, telescopio, corso di ceramica, corso di ballo, lezioni di ballo, lezione di ballo, corso di cucina, corso di pittura, ceramica\nfun =12: cinema, film, biglietto del cinema, biglietti del cinema, biglietti cinema, biglietto cinema, teatro, biglietti del teatro, biglietto del teatro, museo, musei, biglietto del museo, mostra, mostre, galleria d'arte, zoo, acquario, luna park, parco divertimenti, parco acquatico, giostre, circo, bowling, minigolf, escape room, karaoke, bingo, sala giochi, biliardo, pattinaggio, pista di pattinaggio, go kart, kart, spettacolo comico, visita guidata, audioguida, gita in barca, giro in barca, lotteria, biglietto della lotteria, gratta e vinci, grattino, grattini, superenalotto, lotto, schedina, scommessa, scommesse, totocalcio, casin\xf2, gioco da tavolo, giochi da tavolo, gioco di societ\xe0, giochi di societ\xe0, puzzle, carte da gioco, mazzo di carte, gioco, giochi, svago\nfun party =45: concerto, concerti, biglietti del concerto, biglietto del concerto, biglietti per il concerto, festival, spettacolo, opera, balletto, musical, biglietti, discoteca, ingresso in discoteca, disco, serata, serata fuori, festa, partita, partita di calcio, biglietti della partita, biglietto della partita, stadio, guardaroba, ingresso\nparty fun home =18: palloncini, decorazioni per la festa, fuochi d'artificio, petardi, botti, piatti di carta, bicchieri di plastica, festa di compleanno, coriandoli, stelle filanti\nsport fun =35: palestra, quota della palestra, abbonamento palestra, abbonamento in palestra, abbonamento della palestra, abbonamento alla palestra, yoga, lezione di yoga, lezioni di yoga, corso di yoga, pilates, lezione di pilates, spinning, crossfit, personal trainer, allenatore, nuoto, corso di nuoto, lezioni di nuoto, piscina, arrampicata, bouldering, ping pong, tennis, campo da tennis, lezioni di tennis, padel, campo da padel, campo di padel, lezione di padel, badminton, squash, golf, calcio, calcetto, campo da calcetto, scuola calcio, pallavolo, basket, arti marziali, karate, judo, boxe, danza, scuola di danza, equitazione, lezione di equitazione, sci, skipass, ski pass, noleggio sci, snowboard, surf, gara, iscrizione alla gara, maratona, mezza maratona, pettorale, certificato medico sportivo\nsport fun =28: pallone, palla, palline, palline da tennis, palline da padel, racchetta, manubri, pesi, tappetino yoga, tappetino da yoga, corda per saltare, occhialini, cuffia da piscina, proteine, creatina, integratori sportivi, borsa da palestra, borsone, skateboard, monopattino a spinta, pattini, scarponi da sci, tapis roulant, cyclette, maglia da calcio\noutdoor sport travel fun =45: tenda da campeggio, sacco a pelo, fornelletto, torcia, frigo portatile, campeggio, canna da pesca, esche, licenza di pesca, kayak, canoa, bastoncini da trekking, rifugio\nbike transit sport car =28: bici, bicicletta, biciclette, riparazione della bici, riparazione bici, camera d'aria, lucchetto della bici, casco, casco da bici, luci della bici, pompa della bici, ruota della bici, catena della bici, monopattino, monopattino elettrico, ciclofficina\nfuel car transit =50: benzina, gasolio, diesel, carburante, benzinaio, distributore, stazione di servizio, rifornimento, fare benzina, fatto benzina, messo benzina, messo la benzina, pieno, fatto il pieno, fare il pieno, metano, gpl, pieno di benzina, pieno di metano, pieno di gpl, pieno di gasolio, pieno di diesel, verde\nfuel car transit =15: ricarica dell'auto, ricarica auto, ricarica della macchina, ricaricare la macchina, ricaricato la macchina, ricaricato l'auto, colonnina, colonnina di ricarica\nparking car fuel transit =4: parcheggio, parcheggi, parcheggiare, parcheggiato, parchimetro, strisce blu, grattino del parcheggio, garage, autorimessa, sosta, ticket del parcheggio\ncar fuel transit =9: autolavaggio, lavaggio auto, lavaggio della macchina, lavaggio dell'auto, lavaggio macchina, lavare la macchina, lavato la macchina, lavare l'auto, pedaggio, pedaggi, casello, autostrada, liquido lavavetri, arbre magique, area c, ztl\ncar fuel transit =180: auto, macchina, automobile, meccanico, carrozziere, carrozzeria, gommista, elettrauto, officina, riparazione della macchina, riparazione dell'auto, riparazione auto, tagliando, tagliando auto, tagliando della macchina, revisione, revisione auto, revisione della macchina, revisione dell'auto, cambio olio, cambio gomme, gomme, gomme della macchina, gomme dell'auto, gomme auto, ruote della macchina, gomme invernali, pneumatici, pneumatico, ruote, ruota, freni, pastiglie dei freni, parabrezza, tergicristalli, batteria della macchina, batteria dell'auto, batteria auto, olio motore, ricambi, rata della macchina, rata dell'auto, rata auto, bollo, bollo auto, bollo della macchina, bollo dell'auto, scuola guida, autoscuola, lezione di guida, lezioni di guida, guida, patente, rinnovo patente, rinnovo della patente, carro attrezzi, moto, motorino, scooter, vespa, revisione della moto, casco della moto, casco da moto\ncar fuel transit gov =70: multa, multe, multa per divieto di sosta, multa per eccesso di velocit\xe0\ninsurance car housing =70: assicurazione auto, assicurazione della macchina, assicurazione dell'auto, assicurazione macchina, assicurazione della moto, assicurazione moto, rc auto, assicurazione del motorino, assicurazione dello scooter\ntransit =6: autobus, scuolabus, bus, corriera, pullman, biglietto dell'autobus, biglietto autobus, biglietto del bus, biglietti dell'autobus, biglietto del pullman, metro, metropolitana, biglietto della metro, biglietti della metro, biglietto metro, tram, filobus, biglietto del tram, carnet, carnet di biglietti, abbonamento mezzi, abbonamento dei mezzi, abbonamento ai mezzi, abbonamento autobus, abbonamento dell'autobus, abbonamento metro, abbonamento della metro, abbonamento mensile dei mezzi, mezzi, mezzi pubblici, biglietto, vaporetto, funicolare, car sharing, bike sharing\ntransit =30: treno, treni, biglietto del treno, biglietti del treno, biglietto treno, biglietti treno, regionale, intercity, abbonamento treno, abbonamento del treno, traghetto, biglietto del traghetto, aliscafo\ntransit =12: taxi, corsa in taxi, corsa del taxi, navetta, ncc, passaggio\ntravel transit fun =180: volo, voli, aereo, biglietto aereo, biglietti aerei, biglietto dell'aereo, biglietti dell'aereo, hotel, albergo, alberghi, notte in hotel, notte in albergo, ostello, bed and breakfast, b&b, casa vacanze, casa al mare, appartamento vacanze, viaggio, viaggi, vacanza, vacanze, ferie, weekend fuori, gita fuori porta, crociera, alloggio, pernottamento, villaggio, resort, noleggio auto, noleggio macchina, autonoleggio, macchina a noleggio, assicurazione viaggio, settimana bianca\ntravel transit fun =35: valigia, valigie, trolley, bagaglio, bagagli, bagaglio in stiva, adattatore da viaggio, visto, fototessera, fototessere, tassa di soggiorno, souvenir, calamita, deposito bagagli, cartolina, cartoline\ntravel fun =25: ombrellone, ombrellone e lettini, lettino, lettini, stabilimento balneare, stabilimento, bagno al mare, spiaggia, lido\nkids care =18: pannolini, pannolino, salviette per neonati, omogeneizzati, omogeneizzato, latte in polvere, latte artificiale, ciuccio, ciucci, biberon, cose per il bambino, cose per la bambina, cose per i bambini, cose per il neonato, bavaglino, bavaglini, neonato, bimbo, bimba, bambini\nkids =150: passeggino, carrozzina, seggiolino, seggiolino auto, seggiolone, baby monitor, asilo, asilo nido, nido, scuola materna, baby sitter, babysitter, tata, mantenimento, assegno di mantenimento, centro estivo, campo estivo, grest, doposcuola, ludoteca, retta dell'asilo\nkids fun =9: gonfiabili, giostra, gonfiabile\nkids gifts =10: paghetta, paghetta dei bambini, topolino dei denti\ntoys kids fun gifts =22: giocattolo, giocattoli, lego, bambola, bambole, barbie, peluche, pupazzo, pupazzi, playmobil, macchinina, macchinine, aquilone, bolle di sapone, negozio di giocattoli\npets =25: cibo per il cane, cibo per cani, cibo del cane, cibo per il gatto, cibo per gatti, cibo del gatto, crocchette, crocchette per il cane, crocchette del cane, crocchette per il gatto, crocchette del gatto, scatolette per il gatto, scatolette del gatto, mangime, mangime per i pesci, mangime per pesci, mangime dei pesci, cibo per pesci, cibo per i pesci, cibo dei pesci, pesce rosso, pesci rossi, pesciolino rosso, pesciolini, piante per l'acquario, piante d'acquario, filtro dell'acquario, filtro per l'acquario, pompa dell'acquario, mangime per uccelli, lettiera, sabbia per il gatto, sabbia del gatto, sabbietta, snack per il cane, biscotti per il cane, guinzaglio, collare, collare del cane, pettorina, gioco per il cane, gioco per il gatto, sacchetti per il cane, cuccia, cuccia del cane, tiragraffi, negozio di animali, fieno, antiparassitario, antipulci, boccia dei pesci, cane, cagnolino, cani, gatto, gatti, gattino, gatta, cucciolo, criceto, coniglio, cavallo, mangime del cavallo, maniscalco, ferri di cavallo, gabbia, acquario dei pesci\npets health =70: veterinario, veterinaria, vaccino del cane, vaccini del cane, vaccino del gatto, toelettatura, toelettatore, dog sitter, pensione per cani, pensione del cane, addestratore, assicurazione del cane\nhealth care =12: medicina, medicine, medicinali, medicinale, farmaco, farmaci, ricetta, ticket sanitario, ticket, antidolorifico, antidolorifici, aspirina, aspirine, ibuprofene, paracetamolo, tachipirina, moment, oki, sciroppo, sciroppo per la tosse, spray nasale, collirio, cerotti, bende, garze, vitamine, vitamina, integratori, integratore, antibiotico, antibiotici, termometro, antistaminico, pastiglie, pastiglie per la gola, pillola, pillole, farmacia, parafarmacia, pronto soccorso kit, test di gravidanza, test covid, liquido per lenti a contatto, pomata, tappi per le orecchie, inalatore, magnesio, mascherine, fermenti lattici, omeopatia\nhealth =65: medico, medici, dottore, dottoressa, visita, visita medica, visita specialistica, visita dal dottore, ospedale, clinica, dentista, dentisti, pulizia dei denti, igiene dentale, otturazione, devitalizzazione, corona dentale, apparecchio, apparecchio dei denti, ortodontista, impianto, terapia, terapista, psicologo, psicologa, psicoterapeuta, psichiatra, fisioterapia, fisioterapista, fisio, osteopata, dermatologo, dermatologa, ottico, oculista, visita oculistica, visita dermatologica, visita ginecologica, lenti a contatto, lentine, radiografia, lastra, risonanza, ecografia, esami del sangue, esame del sangue, analisi, analisi del sangue, vaccino, vaccini, operazione, intervento, pronto soccorso, ambulanza, ginecologo, ginecologa, pediatra, podologo, agopuntura, apparecchio acustico, stampelle, ortopedico, cardiologo, nutrizionista, dietologo, logopedista\nhealth =160: occhiali, occhiali nuovi, occhiali da vista, montatura\nsubs =12: abbonamento, abbonamenti, abbonamento mensile, streaming, vpn, cloud, spazio cloud, abbonamento al giornale, patreon, hosting, dominio, antivirus, pay tv, quota associativa\nphone subs housing =18: bolletta del telefono, bolletta del cellulare, tariffa del telefono, contratto del telefono, contratto telefonico, sim, scheda sim, ricarica, ricarica telefonica, ricarica del telefono, ricarica telefono, ricarica del cellulare, ricarica cellulare, ricaricare il telefono, ricaricato il telefono, ricaricato il cellulare, credito telefonico, giga, telefono, cellulare, telefonino\nsubs housing tech =40: internet, bolletta internet, bolletta di internet, wifi, wi-fi, fibra, adsl, telefono fisso, linea fissa, canone rai\nhousing =800: affitto, affitto di casa, affitto della casa, affitto dell'appartamento, canone d'affitto, pigione, mutuo, rata del mutuo, casa, appartamento, stanza, affitto della stanza, caparra, cauzione, acconto casa\npower housing =70: luce, bolletta della luce, bolletta luce, elettricit\xe0, bolletta dell'elettricit\xe0, corrente, bolletta della corrente, gas, bolletta del gas, bolletta gas, bombola, bombola del gas, riscaldamento, spese di riscaldamento, luce e gas, bolletta luce e gas, legna, pellet, sacchi di pellet\nhousing =45: acqua di casa, bolletta dell'acqua, bolletta acqua, condominio, spese condominiali, spese di condominio, spese del condominio, rata del condominio, quota condominiale, tari, tassa sui rifiuti, tassa rifiuti, rifiuti, imu, trasloco, camion per il trasloco, cantina, box, allarme, antifurto, bolletta, bollette, fattura, fatture, utenze\ninsurance housing =60: assicurazione, assicurazioni, polizza, polizza casa, assicurazione della casa, assicurazione sulla casa, assicurazione casa, assicurazione sulla vita, polizza vita\ninsurance health =60: assicurazione sanitaria, assicurazione medica, polizza sanitaria, assicurazione dentistica\ngifts =30: regalo, regali, regalino, regalini, pensierino, pensiero, regalo di compleanno, regalo di natale, regali di natale, regalo di nozze, matrimonio, lista nozze, buono regalo, carta regalo, gift card, bomboniere, bomboniera, busta per il matrimonio, colletta, befana, regalo per la festa della mamma, battesimo, comunione, cresima, laurea\ngifts home =22: fiori, mazzo di fiori, mazzo di rose, rose, tulipani, orchidea, fiorista, fioraio, mimosa, mimose, stella di natale\ngifts =4: biglietto di auguri, biglietto d'auguri, biglietto di compleanno, biglietti di natale, carta da regalo, carta regalo da pacchi, sacchetto regalo\ngifts gov =20: donazione, donazioni, offerta, offerta in chiesa, elemosina, beneficenza, chiesa, raccolta fondi, senzatetto, crowdfunding\nsmoke food fun =6: tabacco, sigarette, sigaretta, pacchetto di sigarette, pacco di sigarette, stecca di sigarette, tabacchi, tabaccaio, tabaccheria, cartine, filtri, filtrini, tabacco da rollare, accendino, accendini, sigaretta elettronica, svapo, liquido per sigaretta elettronica, sigaro, sigari, shisha, narghil\xe8, cannabis, heets, terea, iqos\npost office home =7: francobollo, francobolli, spedizione, spedizioni, spese di spedizione, pacco, pacchi, corriere, posta, raccomandata, raccomandate, ufficio postale, bollettino, bollettini, bollettino postale\ngov housing =50: dichiarazione dei redditi, caf, patronato, modello 730, commercialista, avvocato, avvocata, notaio, passaporto, rinnovo passaporto, rinnovo del passaporto, carta d'identit\xe0, carta di identit\xe0, spid, certificato, certificato di nascita, marca da bollo, marche da bollo, commissione, commissioni, commissione della banca, commissioni bancarie, spese bancarie, spese del conto, canone del conto, interessi, contributi, inps, sindacato, permesso di soggiorno, anagrafe, comune\ngov housing =250: tasse, tassa, imposte, imposta, irpef, iva, f24, agenzia delle entrate\nsavings =100: etf, pac, fondo, fondi, fondo d'investimento, fondo pensione, azioni, cripto, criptovalute, bitcoin, buoni fruttiferi, btp, investimento\nincome =1800: stipendio, salario, busta paga, tredicesima, quattordicesima, paga, pensione, mensilit\xe0, liquidazione, tfr\nincome =250: bonus, premio produzione, premio di produzione, lavoretto, lavoretto extra, disoccupazione, naspi, assegno unico, reddito di cittadinanza, sussidio, borsa di studio, dividendo, dividendi, cedola, cedole, straordinari, diritti d'autore, provvigione, provvigioni, rimborso 730, rimborso spese\n"),u=A.di3("food =38: esselunga, coop, la coop, ipercoop, conad, conad city, spazio conad, carrefour, carrefour express, carrefour market, lidl, eurospin, md, md discount, aldi, penny, penny market, pam, pam local, panorama, despar, eurospar, interspar, crai, sigma, tigros, iper, bennet, famila, il gigante, unes, u2, viaggiator goloso, todis, tuod\xec, sisa, simply, auchan, naturas\xec, natura s\xec, eataly, cortilia, everli, prix, in's, in's mercato, dpi\xf9, a&o, migross, basko, ekom, dec\xf2, dok, metro cash and carry, elite supermercati, supermercati tigre, spak, rossetto, al\xec supermercati, al\xec, mercat\xf2, borello, gulliver, sole 365, sole365, ard discount, ard, spar, migros, coop svizzera, denner, volg, manor food\nfood home clothes =70: coin, la rinascente, rinascente, upim, oviesse, manor, globus\neat =6: starbucks, 12oz, venchi, grom, cioccolatitaliani, la romana, amorino, illy, lavazza, bar centrale, autogrill, chef express\neat =13: mcdonald's, mcdonalds, mc donald's, mc donalds, mcdonald, mcdrive, mc drive, mc, burger king, kfc, domino's, dominos, old wild west, roadhouse, roadhouse grill, rossopomodoro, spizzico, la piadineria, spontini, poke house, i love poke, alice pizza, wiener haus, wienerhaus, lowengrube, l\xf6wengrube, doppio malto, signorvino, miscusi, pescaria, billy tacos, five_guys, subway, america graffiti, calavera, flower burger, panino giusto, that's vapore, obic\xe0, eccellenze campane, sorbillo, temakinho, zushi, daruma, rom'antica, ciao ristorante, fratelli la bufala, burgez, pie, pizzium, popeyes\neat =22: glovo, just eat, justeat, uber eats, ubereats, deliveroo, too good to go, foodora, foodracers, alfonsino\ncare =18: tigot\xe0, acqua e sapone, acqua & sapone, sephora, douglas, kiko, kiko milano, lush, bottega verde, l'erbolario, erbolario, yves rocher, pinalli, marionnaud, limoni_shop, caddy's, caddys, la gardenia, rituals, the body shop, body shop, wycon, nyx, dm, risparmio casa, saponi e profumi, equivalenza, rossmann, na\xefma, naima\nhair care =25: jean louis david, toni & guy, tony & guy\nclothes =45: zara, h&m, hm, ovs, benetton, united colors, terranova, calliope, primark, piazza italia, intimissimi, calzedonia, tezenis, yamamay, stradivarius, bershka, pull and bear, pull & bear, pull bear, mango_shop, alcott, subdued, conbipel, original marines, shein, zalando, vinted, uniqlo, massimo dutti, kiabi, gutteridge, tally weijl, liu jo, liujo, pinko, twinset, twin set, guess, gucci, prada, max mara, sisley, stefanel, harmont & blaine, levi's, levis, c&a, asos, tommy hilfiger, lacoste, calvin klein, ck, diesel store, carpisa, desigual, brandy melville, lovable, goldenpoint, golden point, camicissima, nara camicie, pepco, new yorker, bata abbigliamento, privalia, kasper\nshoes clothes =65: geox, pittarosso, pittarello, scarpe & scarpe, scarpe e scarpe, foot locker, footlocker, bata, deichmann, aw lab, awlab, primadonna, birkenstock, dr martens, vans, converse, crocs, snipes, nero giardini, superga, camper, clarks\njewelry clothes gifts =60: pandora, swarovski, stroili, stroili oro, bluespirit, blue spirit, morellato, brosway, trollbeads, bulgari\nsport clothes fun =50: nike, adidas, puma, decathlon, decatlon, cisalfa, cisalfa sport, maxi sport, df sport, sportler, sport specialist, game 7 athletics, intersport, new balance, asics, under armour, the north face, north face, salomon\ntech =90: mediaworld, media world, media market, mediamarkt, unieuro, euronics, trony, comet, expert elettronica, apple store, apple, samsung, xiaomi, huawei, back market, eprice, monclick, swappie, refurbed, r store, juice, wegil, galimberti\ngaming fun tech =45: gamestop, game stop, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games, gamelife\nhome furniture =30: zara home, h&m home, maisons du monde, kasanova, casa_shop, tiger, flying tiger, thun, coincasa, coin casa, lagostina, bialetti, croff, l'isola che non c'\xe8, happy casa, sorelle ramonda\nhome food =8: action, tedi, negozio dei cinesi, dai cinesi, cinesi, bazar, tutto a un euro, maury's, maurys\nfurniture home =80: ikea, mondo convenienza, conforama, poltronesof\xe0, poltrone e sof\xe0, chateau d'ax, jysk, divani & divani, divani e divani, mercatone uno, westwing, lovethesign, eminflex, emma materassi, calligaris, natuzzi\ntools home garden =40: leroy merlin, leroy, brico, bricocenter, brico center, brico io, bricoio, bricoman, tecnomat, obi, bricofer, brico ok, bauhaus, self italia, w\xfcrth\ngarden home =25: viridea, floricoltura\ncrafts hobby fun =18: tiger creativo, opitec, hobbyland, fai da te creativo, legami\nbooks fun school =18: feltrinelli, la feltrinelli, mondadori, mondadori store, ibs, libraccio, giunti, giunti al punto, libreria universitaria, ubik, amazon kindle, buffetti\nfuel car transit =48: eni, eni station, agip, q8, ip, ip matic, tamoil, esso, shell, api, totalerg, total erg, erg, repsol, enercoop, retitalia, costantin, beyfin, enel x, be charge, becharge, tesla supercharger, ionity, free to x, neogasauto, avia, bp\ncar =60: norauto, midas, euromaster, driver center, feu vert, autodoc, carglass, aci, bosch car service, first stop, motorizzazione\ncar transit fuel =15: telepass, unipolmove, autostrade, autostrade per l'italia, easypark, easy park, mycicero, moneygo, saba, apcoa, quick no problem\ntransit =12: uber, freenow, free now, it taxi, ittaxi, bolt, trenitalia, italo, frecciarossa, frecciabianca, frecciargento, trenord, atm, atac, gtt, anm, actv, amat, tper, tplinea, at bus, flixbus, itabus, marino bus, marinobus, blablacar, bla bla car, lime, dott, bird, ridemovi, enjoy, share now, sharenow, zity, cooltra, leonardo express, malpensa express, circumvesuviana, sbb, ffs, moovit\ntravel transit fun =160: airbnb, booking, booking.com, ryanair, ita airways, ita, easyjet, wizz air, wizzair, volotea, vueling, alitalia, neos, aeroitalia, lufthansa, air france, tirrenia, moby, grimaldi, grimaldi lines, gnv, toremar, corsica ferries, costa crociere, msc crociere, msc, alpitour, veratour, valtur, eden viaggi, expedia, trivago, edreams, volagratis, lastminute, hostelworld, skyscanner, nh hotel, nh, ibis, hertz, europcar, sixt, avis, maggiore, budget noleggio, locauto, leasys, b&b hotel, best western\nkids clothes =30: pr\xe9natal, prenatal, chicco, io bimbo, iobimbo, bimbo store, bimbostore, brums, mayoral, okaidi, idex\xe8\ntoys kids fun gifts =28: toys center, toys, citt\xe0 del sole, la citt\xe0 del sole, imaginarium, rocco giocattoli, lego store, disney store, toysuper\npets =35: arcaplanet, maxi zoo, maxizoo, l'isola dei tesori, isola dei tesori, zooplus, robinson pet shop, pet store conad, fortesan, giulius, giulius pet shop, demas\nhealth =45: salmoiraghi, salmoiraghi e vigan\xf2, grandvision, grand vision, nau, avanzi, vision ottica, ottica avanzi, fielmann, amplifon, vitaldent, dentalpro, dental pro, santagostino, centro medico santagostino, humanitas, synlab, bianalisi, lloyds farmacia, lafarmacia, miodottore, serenis, unobravo, efarma, amicafarmacia, redcare, farma\xe8, holland & barrett\nsubs fun =13: netflix, spotify, spotify family, canone dazn, abbonamento dazn, disney plus, disney+, disney, amazon prime, prime video, prime, dazn, infinity, mediaset infinity, now_tv, now tv, sky, sky go, nowtv, timvision, tim vision, raiplay, apple music, apple tv, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, paramount plus, paramount+, discovery plus, discovery+, eurosport, audible, storytel, kindle unlimited, tidal, deezer, twitch, adobe, photoshop, canva, chatgpt, chat gpt, claude, notion, tinder, bumble, duolingo, strava, linkedin, linkedin premium, corriere della sera, la repubblica, repubblica, gazzetta dello sport, il sole 24 ore, il post, il fatto quotidiano, hbo, hbo max, max_tv, aruba, babbel, playstation network\nsport fun =32: mcfit, mc fit, virgin active, fitactive, fit active, anytime fitness, 20 hours, 24hours fitness, getfit, get fit, fitprime, gympass, wellhub, urban sports, technogym, orangetheory, california academy, aspria, sportcity, tonic, playtomic\nphone subs housing =30: tim, vodafone, wind, windtre, wind tre, wind 3, iliad, ho mobile, ho_mobile, kena, kena mobile, fastweb, postemobile, poste mobile, coopvoce, coop voce, very mobile, very_mobile, spusu, tiscali, lycamobile, eolo, linkem, sky wifi, sunrise, swisscom, 1mobile, digi, rabona mobile\npower housing =70: enel, enel energia, servizio elettrico nazionale, eni luce, eni gas e luce, plenitude, eni plenitude, a2a, a2a energia, hera, iren, edison, acea, sorgenia, illumia, octopus energy, octopus, italgas, nen, e.on, eon, engie, wekiwi, pulsee, dolomiti energia, estra, alperia, argos energia, agsm, edison energia, axpo\nhousing =45: acquedotto, smat, abbanoa, acquedotto pugliese, publiacqua, gruppo cap, verisure, sector alarm, immobiliare.it, idealista, amsa, multiutility\ninsurance car housing =60: unipolsai, unipol, generali, allianz, axa, zurich, genertel, linear assicurazioni, conte assicurazioni, prima assicurazioni, prima.it, verti, reale mutua, cattolica assicurazioni, cattolica, sara assicurazioni, quixa, direct line, genialloyd, zuritel, helvetia, vittoria assicurazioni, groupama, facile.it, facile it, segugio, bene assicurazioni, la mobiliare\ninsurance health =60: unisalute, rbm salute, metlife, fasi, fondo est, metasalute, previmedical\npost office home =8: poste, poste italiane, brt, bartolini, sda, gls, dhl, ups, fedex, inpost, tnt, mail boxes etc, nexive, packlink, la posta\ngifts gov =20: unicef, croce rossa, emergency, airc, telethon, caritas, save the children, greenpeace, wwf, medici senza frontiere, lega del filo d'oro, amnesty, amnesty international, actionaid, ail, banco alimentare, enpa, gofundme, wikipedia, fai_fondo, legambiente\ngifts =25: interflora, etsy, smartbox, wonderbox, faxiflora, boscolo gift\nfun =12: uci cinemas, uci, the space, the space cinema, cinelandia, anteo, notorious cinemas, gardaland, mirabilandia, leolandia, zoomarine, cinecitt\xe0 world, italia in miniatura, aquafan, caneva, movieland, etnaland, acquario di genova, uffizi, colosseo, musei vaticani, pinacoteca di brera, ticketone, ticketmaster, vivaticket, snai, sisal, lottomatica, eurobet, goldbet, bet365, planetwin, tiqets, getyourguide, san siro, la scala\nsavings =100: moneyfarm, trade republic, degiro, etoro, coinbase, binance, scalable, scalable capital, directa, gimme5, young platform, trading_212, euclidea, tinaba\n? =30: amazon, ebay, subito, subito.it, wallapop, aliexpress, ali express, temu, wish, groupon, klarna, scalapay, mercatino, mercatino dell'usato, centro commerciale, outlet, acquisto online, acquisti, acquisto, compere, shopping, cose, cosette, cosa, varie, vari, cavolate, sciocchezze, sfizio, sfizi, roba\n"),t=B.b("(?<![a-z])(?:l|d|dell|all|nell|un)'",!0,!1),s=E.dK("di del dello della dei degli delle il lo la i gli le un uno una a al allo alla ai agli alle da dal dallo dalla dai dagli dalle per mio mia miei mie\n"),r=E.dK("ristorante trattoria osteria pizzeria bar pub birreria bistrot mensa giapponese cinese messicano indiano tailandese greco agriturismo braceria chiosco tavola\n"),q=E.dK("abbonamento biglietto biglietti ingresso app bolletta fattura gioco giochi lezione corso pacco ordine quota tariffa rata spesa pranzo cena colazione vestiti cose pagamento ricarica\n"),p=E.dK("viaggio vacanza vacanze ferie macchina auto bar mercato ingresso biglietto biglietti bambini bimbo bimba neonato cane gatto casa gioco giochi telefono cellulare tavolo giardino scala copie cavallo corso lezione cose cosa acquisti pranzo cena cene mangiare mangiato serata festa pacco pacchi piatto piatti taglio bolletta fattura crema scuola universit\xe0 matrimonio compleanno guida disco play basso assicurazione apple carta pulizia pulizie acqua posta verde box prima mare spiaggia ospedale comune chiesa offerta stadio dolce computer scatole scatola visita visto passaggio colori verdure ricarica centro mercatino pensione gara luce subito\n"),o=B.b("^(?:i miei )?(?:acquisti|compere|shopping)(?: online)?$|^einkaufen$",!0,!1),n=B.a4("F<nc>"),m=y.N
n=B.bq(["pets",B.c([E.dz("Cane","cane|cani|hund|dog","guinzagl|cucciol|cuccia|collar"),E.dz("Gatto","gatt[oai]|katze|cat","lettier|sabbi|tiragraffi"),E.dz("Cavallo","cavall[oi]|pferd|horse","maniscalc|fieno|equit|sella"),E.dz("Acquario","pesci|acquari[oi]?","boccia|pesc[ei](?![a-z])"),E.dz("Uccelli","uccell[oi]|uccellini","gabbia|uccell")],n),"car",B.c([E.dz("Auto","auto|macchina","gomm|pneumat|ruot|meccanic|carrozz|olio|fren|revision|taglian|bollo|parabrez|pedagg|casello|telepass|parchegg|multa|patente|lavagg|batteria|autostrad"),E.dz("Moto","moto|motorino|scooter","moto|scooter|vespa"),E.dz("Bici","bici|bicicletta","bici"),E.dz("Parcheggio","parcheggio","parchegg|strisce blu|parchim|sosta")],n),"transit",B.c([E.dz("Autobus e treno","metro|bus|autobus|treno|treni|mezzi","metro|bus|tren|tram|bigliett|abbonament|regional|italo|freccia"),E.dz("Taxi","taxi|uber","taxi|uber|bolt")],n),"health",B.c([E.dz("Dentista","dentista","dent|otturaz|devital|ortodon|impiant|apparecch"),E.dz("Medico","medic[oi]|dottore","medic[oi]|dottor|visit|fisio|clinic|ospedal|psico|gineco|pediat|dermat|analis|ecogr|radiogr"),E.dz("Farmacia","farmac(?:ia|a)|medicin[ea]","farmac|medicin|pastigl|pillol|sciropp|ricett|ibuprof|parac|tachip|aspirin|vitamin|antibio")],n)],m,B.a4("A<nc>"))
m=B.bx($.dQ2(),m)
m.C(0,$.d7J())
return E.aQW(w,r,t,n,m,s,q,o,u,A.elR(),v,p)})
x($,"f_q","dQ2",()=>E.dK("io tu lui lei noi voi loro mi ti ci vi si se me te ne lo la li le gli il i un uno una uni une l d c m s t v n mio mia miei mie tuo tua suo sua suoi sue nostro nostra nostri nostre loro\nquesto questa questi queste quello quella quelli quelle quel quei quegli stesso stessa stessi stesse altro altra altri altre qualche alcuni alcune qualcosa\ndi del dello della dei degli delle da dal dallo dalla dai dagli dalle a al allo alla ai agli alle ad in nel nello nella nei negli nelle su sul sullo sulla sui sugli sulle con col coi per tra fra senza verso contro durante circa presso come secondo\ne ed o od ma pero anche pure neanche non che perche se poi dopo dunque quindi allora inoltre oppure mentre piu meno molto molta molti molte poco poca pochi tanto tanta tanti tante troppo tutto tutta tutti tutte ogni solo soltanto solamente appena quasi circa praticamente intorno niente nulla gia ancora sempre mai cosi\nho hai ha abbiamo avete hanno avevo aveva avevamo avuto avere avro ee sono sei siamo siete era erano ero eravamo fu furono stato stata stati state essere sara saranno sarebbe\nspeso spesa_v spendo spendere spende spesi pagato pagata pagati pagate pago paghiamo pagare paga_v pagai comprato comprata comprati comprate compro comprare comprai preso presa presi prese prendo prendere prendi costa costano costato costata costati costate costava costavano costare viene vengono venuto venuta venuti venute venivano fatto fatta fatti fatte faccio fare fai facciamo andato andata andati andate andare vado va vanno andavo tornato tornata tornando uscito uscita_v usciti uscire\nmesso messa messi messe metti mettere mettimi mettilo mettila mettici metto segna segnami segnalo segnala segnare registra registrare aggiungi aggiungere aggiungimi inserisci inserire scrivi annota annotare salva voglio vorrei volevo devo dovevo dovrei ho_bisogno serve servono puoi potresti posso dammi lasciato lasciata lascio ordinato ordinata ordinati ordino portato portata porto bevuto bevuti bevute bevuta mangiato_v passato passata passati preso_v trovato_v scelto acquistato acquistata acquistati acquistate usato\noggi ieri altroieri avantieri domani dopodomani mattina mattino mattinata stamattina stamane pomeriggio sera stasera stanotte notte mezzogiorno giorno giorni settimana settimane mese mesi anno anni adesso ora prima dopo presto tardi momento attimo volta volte scorso scorsa scorsi scorse prossimo prossima ultimo ultima ultimi ultime primo prima primi prime secondo seconda terzo terza fa\nlunedi martedi mercoledi giovedi venerdi sabato domenica weekend finesettimana\ngennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre\neuro eur centesimo centesimi cent dollaro dollari franco franchi sterlina sterline totale prezzo importo somma costo conto_t cifra\neh ehm em mh mhm mmm hmm ah oh beh be boh mah uh uffa ok okay va_bene bene male ciao grazie prego favore senti guarda vedi ecco dai_i vediamo diciamo dico aspetta scusa scusami esatto esattamente credo penso suppongo immagino forse magari tipo sai vero certo mannaggia cavolo accidenti oddio madonna insomma comunque cioe praticamente\nnuovo nuova nuovi nuove vecchio vecchia vecchi vecchie buono buona buoni buone bello bella belli belle grande grandi piccolo piccola piccoli piccole caro cara cari care economico economica veloce veloci paio bel buon gran nostro mezzo mezza mezzi_v invece anziche\ndove quando chi quale quali quanto quanta quanti quante qui qua li_ la_ si_ vicino dentro fuori sotto sopra giu su\nnegozio posto negozi centro zona citta paese fondo_v\nmarito moglie fidanzato fidanzata compagno compagna ragazzo ragazza\npersona persone gente testa\nbancomat credito debito visa\ncosa ritorno andata pezzo pezzi unita confezione confezioni sacchetto chilo chili etto etti litro litri\nsoldi quota_v pari ciascuno ciascuna cadauno cadauna cento_v\n"))
x($,"fbG","d7J",()=>E.dK("dato data dati date do dare diamo danno dava inviato inviata mandato mandata mandati mandare mando trasferito trasferisci trasferire trasferisco trasferimento bonifico bonificato prestato prestata prestati presto_v prestare restituito restituita restituiti restituire reso resa resi ridato ridati ridata devo_v doveva deve devono regalato regalata regalati incassato incassati incassare guadagnato guadagnati guadagno vinto vinti vincita venduto venduta venduti vendute vendere trovato trovati ricevuto ricevuta_v ricevuti ricevere arrivato arrivata arrivati arrivate accreditato accreditati accredito donato donati perso persi affittato noleggiato riparato riparata aggiustato aggiustata sistemato prenotato prenotata offerto invitato visitato visto_v rinnovato rinnovata cambiato cambiata festeggiato tagliato\nprelevato prelevati prelevare preleva prelievo prelevo ritirato ritirati ritirare ritiro versato versati versare versa verso_v versamento depositato depositati depositare deposito_v deposita ricaricato ricaricata ricaricare ricarico sposta spostato spostati spostare spostamento passa passo passare risparmiato risparmiati risparmiare risparmia accantonato accantonati accantona parte metto investito investiti investire tolto tolti togliere diviso divisa rimborsato rimborsati rimborso rimborsata riavuto recuperato pagamento sconto mancia ribasso offerta_v riempito ripreso\n"))
x($,"fbz","e_i",()=>B.b("(?<![a-z])(?:stipendio|salario|busta paga|tredicesima|quattordicesima|incassat[oi]|incasso|(?:mi|ci) (?:ha|hanno|avevano|aveva) (?:gia )?(?:dat[oi]|ridat[oi]|pagat[oi]|res[oi]|restituit[oi]|rimborsat[oi]|regalat[oi]|mandat[oi]|inviat[oi]|versat[oi]|accreditat[oi]|prestat[oi]|trasferit[oi]|bonificat[oi]|fatto un (?:bonifico|satispay|regalo))(?! (?:uno )?sconto)|(?:mi|ci) (?:da|danno|ridanno|restituisce|restituiscono|rimborsa|rimborsano|paga|pagano|manda|mandano|deve|devono|doveva)|(?:mi |ci )?(?:ee|sono) (?:arrivat[oaie]|stat[oi] (?:accreditat[oi]|rimborsat[oi])|entrat[oi])|rimbors[oi]|rimborsat[oi]|cashback|(?:ho |abbiamo )?(?:restituito|reso|riportato|riportata)(?! \\$?\\d+ (?:a|ad|al|alla|ai) )|vendut[oaie]|vendita|(?:ho |abbiamo )?guadagnat[oi]|guadagno|vint[oi]|vincita|trovat[oi] \\$?\\d+|entrata|entrate|ereditat[oi]|eredita|borsa di studio|sussidio|disoccupazione|(?:ho |abbiamo )?ricevut[oi]|dividend[oi]|accredito|accreditat[oi]|assegno unico|ho preso di stipendio)(?![a-z])",!0,!1))
x($,"fbE","e_m",()=>B.b("(?<![a-z])(?:gli|le|loro) (?:ho |abbiamo )?(?:dat[oi]|pagat[oi]|prestat[oi]|restituit[oi]|res[oi]|ridat[oi]|mandat[oi]|inviat[oi]|regalat[oi]|fatto|do|devo|dovevo)|(?:ho |abbiamo )?(?:prestato|prestati|dato|dati|regalato|mandato|inviato|ridato|restituito|restituiti)(?: \\$?\\d+)? (?:a|ad|al|alla|ai|alle) |(?:mi|ci) (?:ee|sono) (?:costat|venut)|ho (?:prestato|speso|pagato)|speso|spesi(?![a-z])",!0,!1))})()};
(a=>{a["10XKm1RCMSPvI4mmQUQWr7Muji4="]=a.current})($__dart_deferred_initializers__);