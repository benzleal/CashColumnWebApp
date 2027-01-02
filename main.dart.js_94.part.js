((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,E,L,H,M,G,F,A={
Mv(d){var x
A:{if("primero"===d||"uno"===d){x=1
break A}if("ultimo"===d){x=31
break A}x=B.b2(B.E(d,"_",""),null)
break A}return x!=null&&x>=1&&x<=31?x:null},
pY(d,e,f){var x=B.a9(B.ak(d,e+1,0,0,0,0,0))
return B.ak(d,e,f>x?x:f,0,0,0,0)},
dmW(d,e){var x=A.pY(B.C(d),B.H(d),e)
return x.dA(d)?A.pY(B.C(d),B.H(d)+1,e):x},
doo(d,e){var x,w,v,u=B.c("(?<![^ ])(?:"+("(?:hasta|termina en|acaba en|se acaba en) (?:el )?(?:final(?:es)? de |fin de )?(?:"+$.d0B()+"(?: (?:de |del )?(20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).p(d)
if(u==null)return null
x=u.b
w=x[3]
if(w!=null){x=w
x.toString
return B.ak(B.ar(x,null),12,31,0,0,0,0)}w=C.kT.h(0,x[1])
w.toString
x=x[2]
v=B.b2(x==null?"":x,null)
if(v==null)v=w<B.H(e)?B.C(e)+1:B.C(e)
return B.ak(v,w+1,0,0,0,0,0)},
eq_(d,e){var x,w,v,u,t=B.ak(B.C(e),B.H(e),B.a9(e),0,0,0,0)
A.emD(d,t)
x=new A.cI3(t)
w=new A.cIq()
v=new A.cIp(d)
v.$2("hasta (?:manana|luego|ahora)",new A.cI4())
v.$2("(?:de |desde )?(?:antes de ayer|antier|anteayer|antes_de_ayer)(?: (?:por|a|en) (?:la )?(?:manana|tarde|noche|mediodia|madrugada)| (?:noche|tarde))?",new A.cI5(w))
v.$2("(?:de |del |desde )?ayer(?: (?:por|a|en) (?:la )?(?:manana|tarde|noche|mediodia|madrugada)| (?:noche|tarde))?|(?:de )?anoche",new A.cI6(w))
v.$2("pasado manana(?: (?:por|a|en) (?:la )?(?:manana|tarde|noche|mediodia|madrugada)| (?:noche|tarde))?",new A.cIh(w))
v.$2("(?:de |desde )?hoy(?: mismo)?(?: (?:por|a|en) (?:la )?(?:manana|tarde|noche|mediodia|madrugada)| (?:noche|tarde))?|(?:de )?esta (?:misma )?(?:manana|tarde|noche|madrugada)|ahora mismo|hace (?:un )?(?:poco|rato|momento)",new A.cIi(w))
v.$2("(?:por|de|en|a) la (?:manana|tarde|noche|madrugada)|a mediodia|al mediodia",new A.cIj())
v.$2("(?:para )?manana(?: (?:por|a|en) (?:la )?(?:manana|tarde|noche|mediodia|madrugada)| (?:noche|tarde))?",new A.cIk(w))
v.$2("hace (?:como |unos |unas )?(un|una|\\d{1,3}) (dias?|semanas?|mes|meses)",new A.cIl(w,x,t))
v.$2("hace (?:unos|varios|algunos) dias",new A.cIm(w))
v.$2("(?:el )?(lunes|martes|miercoles|jueves|viernes|sabado|domingo) de la semana pasada|(?:la )?semana pasada (?:el )?(lunes|martes|miercoles|jueves|viernes|sabado|domingo)",new A.cIn(w,t))
v.$2("(?:de |en )?la semana pasada",new A.cIo(w))
v.$2("(?:el )?(lunes|martes|miercoles|jueves|viernes|sabado|domingo) (?:que viene|de la semana que viene|proximo)|(?:el )?proximo (lunes|martes|miercoles|jueves|viernes|sabado|domingo)",new A.cI7(t,w))
v.$2("(?:para )?la (?:semana que viene|proxima semana)",new A.cI8(w))
v.$2("(?:para )?(?:el (?:mes que viene|proximo mes))",new A.cI9(w))
u=$.d0B()
v.$2("(?:el |del |de el )?(?:(lunes|martes|miercoles|jueves|viernes|sabado|domingo) )?(?:dia )?(\\d{1,2}_?|primero|uno|ultimo) de "+u+"(?: (?:de |del )?(20\\d\\d))?",new A.cIa(t,w,x))
if(!E.a.u(d.a,new A.cIb())){v.$2("(?:en |de )?el mes pasado|del mes pasado",new A.cIc(w,x,t))
v.$2("(?<!desde |hasta )(?:a |en )?(?:(principios?|mediados|finales|final|fin) de |(?<=en )|en |de )"+u+"(?! de)",new A.cId(t,x,w))}v.$2("(?:dentro de|en) (un|una|\\d{1,2}) (dias?|semanas?)",new A.cIe(w))
v.$2("(?:(?:el|del|este|desde el) )?(?:pasado )?(lunes|martes|miercoles|jueves|viernes|sabado|domingo)(?: pasado| este)?(?: (?:por|a|en) (?:la )?(?:manana|tarde|noche|mediodia|madrugada)| (?:noche|tarde))?",new A.cIf(t,w))
v.$2("(?<!(?:menu|plato) (?:del )?)(?:(?:el|del|de el) (?:dia )?|dia )(\\d{1,2}_?|(?<=dia )primero|uno)(?! (?:de (?!mercadona)|percent|por ciento|que|es|fue|era|no|mas|menos|esta|x)|$ )",new A.cIg(d,t,w,x))},
emD(d,e){var x,w=new A.cBO(e),v=new A.cBJ(d),u=new A.cBF(w,e)
v.$2("no (?:es|era|son|sea) (?:un |una )?(?:(?:gasto|pago) )?(?:fijo|recurrente|mensual|suscripcion|periodico)|(?:solo|solamente) (?:por )?(?:una vez|esta vez|este mes|hoy)|(?:una sola|por una|una unica) vez|(?:no )?(?:es |fue )?algo puntual|(?:un )?(?:gasto|pago) (?:puntual|unico)|no (?:se repite|cada mes|todos los meses)",new A.cAh())
v.$2("(?:(?:de |en )?cada mes|(?:de )?todos los meses|mensual(?:mente|es)?|(?:al|del|por) mes|de mes)(?: ,)?(?: (?:siempre|a partir del?|desde))? (?:el |los |a |al |en el )(?:dia |dias )?(\\d{1,2}_?|primero|uno|ultimo)(?! (?:euros|de(?! cada)))",new A.cAi(u))
v.$2("(?:cobran |pagan |siempre )?(?:(?:el |los |siempre el |a dia |al |en el )?(?:dia |dias )?(\\d{1,2}_?|primero|uno|ultimo) (?:de cada mes|del mes|de mes)|(?:el |los |a dia |al |en el )(?:dia |dias )?(\\d{1,2}_?|primero|uno|ultimo) (?:todos los meses|cada mes|mensualmente|al mes))",new A.cAj(u))
v.$2("(?:cada|todos los) (?:dia )?(\\d{1,2}_?) (?:de|del) (?:cada )?mes",new A.cAk(u))
v.$2("(?:a |al )?(?:final|finales|fin|ultimo dia) de(?:l)? (?:cada )?mes(?: cada mes)?",new A.cAm(u))
v.$2("(?:a |al )?(?:principio|principios|inicio) de (?:cada )?mes",new A.cAn(u))
v.$2("cada (\\d{1,2}) meses (?:el )(?:dia )?(\\d{1,2}_?|primero|uno|ultimo)",new A.cAo(u))
u=new A.cC3(e,w)
x=$.d0B()
v.$2("(?:cada ano|todos los anos|anual(?:mente|es)?|(?:al|por) ano)(?: ,)? (?:el |en )?(?:dia )?(?:(\\d{1,2}_?|primero|uno|ultimo) de )?"+x,new A.cAp(u))
v.$2("(?:el |en )?(?:dia )?(?:(\\d{1,2}_?|primero|uno|ultimo) de )?"+x+"(?: ,)? (?:cada ano|todos los anos|anual(?:mente|es)?|(?:al|por) ano)",new A.cAq(u))
v.$2("(?:cada|todos los) (\\d{1,2}_?|primero|uno|ultimo) de "+x,new A.cAr(u))
v.$2("(?:cada (\\d{1,2}) semanas (?:el |los )|(?:cada|todas las) semanas? (?:el |los )|semanal(?:mente)? (?:el |los )|(?:todos )?los |cada )(lunes|martes|miercoles|jueves|viernes|sabados?|domingos?)",new A.cAs(w,new A.cBY(e)))
v.$2("cada (\\d{1,2}) (dias|semanas|meses|anos)",new A.cAt(w))
C.dRQ.aQ(0,new A.cAu(v,w))
v.$2("% (?:, )?(?:(?:siempre|desde|a partir) )*(?:el |del |los )(?:dia |dias )?(\\d{1,2}_?|primero|uno|ultimo)(?! de)",new A.cAv(w,e))
v.$2("%(?: (?:, |y |es )*%)+",new A.cAx())
v.$2("%(?: [^ %]+){0,4}? ((?:a partir|desde)(?: del?)?(?: el)? (?:(manana)|(?:(?:dia )?(\\d{1,2}_?|primero|uno|ultimo) de |(?:proximo|principios de|inicios de) )?"+x+"(?: del? (20\\d\\d))?|(?:el )?(proximo mes|mes que viene)))",new A.cAy(e,w))
w=new A.cBA()
v.$2("% (?:, )?hasta (?:el )?(?:final(?:es)? de |fin de )?(?:"+E.c.F(x,"(","(?:")+"(?: (?:de |del )?20\\d\\d)?|20\\d\\d)",new A.cAz(w,e))
v.$2("% (?:, )?(?:durante|por) (?:los proximos )?(\\d{1,2}) (meses|anos|semanas)",new A.cAA(e,w))},
cI3:function cI3(d){this.a=d},
cIq:function cIq(){},
cIp:function cIp(d){this.a=d},
cI4:function cI4(){},
cI5:function cI5(d){this.a=d},
cI6:function cI6(d){this.a=d},
cIh:function cIh(d){this.a=d},
cIi:function cIi(d){this.a=d},
cIj:function cIj(){},
cIk:function cIk(d){this.a=d},
cIl:function cIl(d,e,f){this.a=d
this.b=e
this.c=f},
cIm:function cIm(d){this.a=d},
cIn:function cIn(d,e){this.a=d
this.b=e},
cIo:function cIo(d){this.a=d},
cI7:function cI7(d,e){this.a=d
this.b=e},
cI8:function cI8(d){this.a=d},
cI9:function cI9(d){this.a=d},
cIa:function cIa(d,e,f){this.a=d
this.b=e
this.c=f},
cIb:function cIb(){},
cIc:function cIc(d,e,f){this.a=d
this.b=e
this.c=f},
cId:function cId(d,e,f){this.a=d
this.b=e
this.c=f},
cIe:function cIe(d){this.a=d},
cIf:function cIf(d,e){this.a=d
this.b=e},
cIg:function cIg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cBO:function cBO(d){this.a=d},
cBJ:function cBJ(d){this.a=d},
cBF:function cBF(d,e){this.a=d
this.b=e},
cAh:function cAh(){},
cAi:function cAi(d){this.a=d},
cAj:function cAj(d){this.a=d},
cAk:function cAk(d){this.a=d},
cAm:function cAm(d){this.a=d},
cAn:function cAn(d){this.a=d},
cAo:function cAo(d){this.a=d},
cC3:function cC3(d,e){this.a=d
this.b=e},
cAp:function cAp(d){this.a=d},
cAq:function cAq(d){this.a=d},
cAr:function cAr(d){this.a=d},
cBY:function cBY(d){this.a=d},
cAs:function cAs(d,e){this.a=d
this.b=e},
cAt:function cAt(d){this.a=d},
cAu:function cAu(d,e){this.a=d
this.b=e},
cA2:function cA2(d,e){this.a=d
this.b=e},
cAv:function cAv(d,e){this.a=d
this.b=e},
cAx:function cAx(){},
cA0:function cA0(){},
cA1:function cA1(){},
cAy:function cAy(d,e){this.a=d
this.b=e},
cBA:function cBA(){},
cAz:function cAz(d,e){this.a=d
this.b=e},
cAA:function cAA(d,e){this.a=d
this.b=e},
e8m(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0=D.dK("y e luego despues ademas tambien pero"),c1=D.dK("en de para por con a del al desde sin"),c2=D.dK("por a son era eran fue fueron costo costado cuesta cuestan costaron costaba de han ha total salio vale valen total: unos unas casi solo sobre pagado pague gastado gaste"),c3=D.dK("el la los las un una unos unas mi mis lo"),c4=D.dK("he hemos pague gaste compre me fui luego otro otra"),c5=B.c("(?:hasta|termina|acaba|se acaba)(?: .*)?$",!0,!1,!1),c6=$.e44(),c7=B.y($.e42(),y.a)
E.a.A(c7,$.e49())
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])a\\s+partir\\s+de(l)?(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])",!1,!1,!1),new A.aLd()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])((?:borra|quita|elimina)\\s+(?:eso|esto|lo\\s+\xfaltimo))\\s+(?!(?:y|de|del|por|en|que)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?=[a-z\xe1\xe9\xed\xf3\xfa\xf1].*\\d)",!1,!1,!1),new A.aLe()))
c7.push(new B.b(B.c("^\\W*o\\s+sea,?\\s+(?=\\d)",!1,!1,!1),new A.aLf()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:un\\s+)?(?:m\xf3vil|celular|tel\xe9fono)(?=\\s+(?:nuevo\\s+)?(?:por\\s+|de\\s+)?(?:[1-9]\\d{2,3}(?!\\d)))",!1,!1,!1),new A.aLo()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(desde\\s+(?:el\\s+)?(?:\\d{1,2}\\s+de\\s+)?(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|pr\xf3ximo mes|mes que viene)(?:\\s+del?\\s+20\\d\\d)?)[\\s,]+((?:cada|todos\\s+los|todas\\s+las)\\s+(?:mes|meses|a\xf1o|a\xf1os|semana|semanas)|al\\s+mes|al\\s+a\xf1o|mensual(?:es|mente)?|anual(?:es|mente)?)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])",!1,!1,!1),new A.aLp()))
c7.push(new B.b(B.c("(?:(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:y\\s+)?(?:mi\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1]+\\s+)?(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])me\\s+(?:devuelven?|pagan?|dan?|deben?|devolver[\xe1a]n?)\\s+(?:luego\\s+)?la\\s+mitad(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?!.*\\d)",!1,!1,!1),new A.aLq()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:cambia|cambie|corrige)\\s+(?:el\\s+|la\\s+)?([a-z\xe1\xe9\xed\xf3\xfa\xf1&]+)\\s+por\\s+(?:el\\s+|la\\s+)?([a-z\xe1\xe9\xed\xf3\xfa\xf1&_]+)\\W*$",!1,!1,!1),new A.aLr()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])mi\\s+parte[\\s,:]+(?=\\d)",!1,!1,!1),new A.aLs()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])de\\s+(?:esos|los)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?=\\d)",!1,!1,!1),new A.aLt()))
c7.push(new B.b(B.c("^(?:no\\s+)?([a-z\xe1\xe9\xed\xf3\xfa\xf1&]+)[\\s,]+no[\\s,]+(?:eso\\s+|esa\\s+)?(?:lo|la)\\s+(?:pag\xf3|ha\\s+pagado|paga)\\s+(?!yo)[^\\d]+$",!1,!1,!1),new A.aLu()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:\xe9ramos|eramos|somos)\\s+[a-z\\d]+[\\s,]+as\xed\\s+que\\s+(?=\\d)",!1,!1,!1),new A.aLv()))
c7.push(new B.b(B.c("^\\W*(?:eso\\s+|ponlo\\s+)?en\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1]+[\\s,]+no[\\s,]+(?:sino\\s+)?(?=en\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1]+\\W*$)",!1,!1,!1),new A.aLg()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:borra|quita|elimina)\\s+(?:el|la|los|las|lo\\s+del?)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1&]+(?=\\s+(?!(?:y|de|del|en|por|que|con|al|m\xe1s|menos|fue)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))[a-z\xe1\xe9\xed\xf3\xfa\xf1]{3,}\\s+\\d)",!1,!1,!1),new A.aLh()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:ponlo|ponla|ap\xfantalo|ap\xfantala|pon)\\s+(?:eso\\s+)?(?:2|dos)\\s+veces(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])",!1,!1,!1),new A.aLi()))
c7.push(new B.b(B.c("[a-z\xe1\xe9\xed\xf3\xfa\xf1]+\\s+me\\s+(?:debe|devuelve|paga|da)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+de\\s+(?:eso|ah\xed|esos)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])",!1,!1,!1),new A.aLj()))
c7.push(new B.b(B.c("([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+o\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:pon|digamos|mejor|pongamos|vamos a poner)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?",!1,!1,!1),new A.aLk()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])entre\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+y\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:pon|digamos|pongamos)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?",!1,!1,!1),new A.aLl()))
c7.push(new B.b(B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:antes|(?:que\\s+)?costaban?|(?:que\\s+)?val\xedan?)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?[\\s,]+(?:y\\s+)?(?:ahora|por|me\\s+(?:cost\xf3|costaron|sali\xf3|salieron|ha\\s+costado|han\\s+costado|ha\\s+salido|han\\s+salido)(?:\\s+por)?)\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?",!1,!1,!1),new A.aLm()))
c7.push(new B.b(B.c("^((?:.*?\\s)?(?:en|al?)\\s+(?:el\\s+)?|\\W*)([a-z\xe0-\xff&]+)\\s+y\\s+(?:en\\s+|al?\\s+)?(?:el\\s+)?([a-z\xe0-\xff&]+)[\\s,]+(?:y\\s+)?(?:fueron\\s+|por\\s+|he\\s+gastado\\s+|gast\xe9\\s+)?([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\s+y\\s+([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?\\W*$",!1,!1,!1),new A.aLn()))
x=B.c("[\\s,.]*(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:(?:y\\s+)?(?:con|a\xf1ade|pon|ponle|agrega)\\s+(?:una\\s+|la\\s+|como\\s+)?)?(?:nota|anotaci\xf3n|comentario)(?:\\s*:|\\s+(?:que\\s+(?:diga|ponga)|de|con))?\\s+(.+)$",!1,!1,!1)
w=B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])notas?(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])",!1,!1,!1)
v=B.c("(?<=\\d(?:\\s*\u20ac|\\s+euros?)?)[\\s,.]+(?:(?:y|pero|ah|ay|uy)\\s+)*(?=(?:me\\s+he\\s+equivocado|me\\s+equivoqu\xe9|corrijo|correcci\xf3n)[\\s,]+(?:eran?|son|fueron)?\\s*\\d)",!1,!1,!1)
u=B.c("(?:^|[\\s,.]+)(?:y\\s+|o\\s+sea\\s+)?(?:(?:en\\s+)?total|(?:eso\\s+)?(?:suma|hace|hacen|son)|todo\\s+junto)(?:\\s+(?:en\\s+total|son|hace|es|de|un\\s+total\\s+de))*[\\s,:]+([\u20ac$]?\\d[\\d.,]*)(?:\\s*\u20ac|\\s+euros?)?(?:\\s+(?:en\\s+total|todo|en\\s+todo))?\\W*$",!1,!1,!1)
t=B.c("(?<![^ ])(?:(?:a |en |por )?\\$?\\d+ (?:cosas|cosillas|minutos?|horas?|kilometros?|km|kilos?|kg|gramos?|g|litros?|l|ml|noches?|grados|centimetros?|cm|metros|gb|gigas|calorias|pasos|puntos|paradas|plantas?)(?: de(?: la| el)?)?|\\$?\\d+ (?:percent|por ciento)(?: (?:de )?(?:descuento|propina))?|(?<!entre )(?:somos |eramos |con |para )?\\d{1,2} (?:personas|amigos|amigas|adultos|companeros|colegas|invitados|ninos(?= .*\\d)))(?![^ ])",!0,!1,!1)
s=y.X
r=B.d([B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:a|por|de|,) )?(\\$?\\d+) (?:cada uno|cada una|la unidad|por unidad|por persona|por cabeza|por barba|c/u))(?![^ ])",!0,!1,!1),B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,3}?)a (\\$?\\d+))(?![^ ])",!0,!1,!1),B.c("(?<![^ ])(?:(\\d{1,2}) (?:x|por|veces) (\\$\\d+)(?! (?:en|de|por)))(?![^ ])",!0,!1,!1)],s)
q=B.c("(?<![^ ])(?:(?:linea|numero|puerta|anden|iphone|ipad|ps|playstation|play|galaxy|pixel|habitacion|sala|ruta|autobus|bus|terminal|vuelo|episodio|temporada|parte|volumen|capitulo|version|windows|mesa|carretera|salida|pasillo|surtidor|talla|nivel|curso|formula|piso|planta|caja) (\\d{1,4}))(?![^ ])",!0,!1,!1)
p=B.c("^(?:para)$",!0,!1,!1)
o=B.d([B.c("(?<![^ ])(?:(?:(?:y )?(?:(?:(?:(?:me )?(?:puedes|podrias)|quiero|quisiera|necesito|por favor|y|tambien|luego|ahora) )*(?:crea(?:r|me)?|creas|haz(?:me)?|hacer|haces|anade|anadir|agrega|agregar|abre|abrir|pon(?:me)?|nueva|quiero|necesito)|en|a|con|como|dentro de|(?:pon|mete|apunta)(?:lo|la)? en) )*(?:(?:una|la|otra|mi) )?(?:nueva categoria|categoria (?:nueva|propia|aparte|distinta))(?: (?:para (?:ello|eso|esto))(?= |$))?(?: (?:llamada|que se llame|que se llama|de nombre|con el nombre|con nombre|para|de|:|,|y llamala|y ponle|se llama|que sea))*(?: ((?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@)$)[a-z][^ ]*(?: (?:(?:y|de|del|&) (?:la |el )?)?(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.c("(?<![^ ])(?:(?:y )?(?:(?:(?:me )?(?:puedes|podrias)|quiero|quisiera|necesito|por favor|y|tambien|luego|ahora) )*(?:crea(?:r|me)?|creas|haz(?:me)?|hacer|haces|anade|anadir|agrega|agregar|abre|abrir|pon(?:me)?|nueva|quiero|necesito) (?:(?:una|la|otra|mi) )?categoria(?: (?:llamada|que se llame|que se llama|de nombre|con el nombre|con nombre|para|de|:|,|y llamala|y ponle|se llama|que sea))*(?: ((?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@)$)[a-z][^ ]*(?: (?:(?:y|de|del|&) (?:la |el )?)?(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )){0,2}))?)(?![^ ])",!0,!1,!1),B.c("(?<![^ ])(?:(?:en |a |con |como )?una categoria (?:llamada|que se llame) ((?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@)$)[a-z][^ ]*(?: (?:(?:y|de|del|&) (?:la |el )?)?(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],s)
s=B.d([B.c("(?<![^ ])(?:(?:(?:pon|mete|apunta|cambia|pasa|anota)(?:lo|la|los|las|me)? )?(?:(?:en|a|como|para|de) )?(?:la )?categoria (?:es |seria |deberia ser |a |de |, )?((?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@)$)[a-z][^ ]*(?: (?:(?:y|de|del|&) (?:la |el )?)?(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )(?!(?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@)$)[a-z][^ ]*(?= [,.]| $|$| (?:para|y|con|luego|a|en|pon|ponlo|ponla|mete|eso|esto|ello|por|favor|tambien|o|eh|porque|si|que|puedes|puedo|yo|es|fue|era|de|otra|vez|mal|bien|correcta|incorrecta|gracias|mejor|no|ya|ahi|ahora|he|ayer|hoy|nueva|la|una|todo|todos|las|los|dos|\\^|@) )){0,2}))(?![^ ])",!0,!1,!1)],s)
n=B.c("(?:para (?:ello|eso|esto|esa|ese)|y pon(?:lo|la) ahi|por favor)(?= |$)",!0,!1,!1)
m=B.c("(?: |^)(?:y|tambien|ademas|luego|[.,]) ?>|>(?:y |tambien |quiero |puedes |crea|haz|por favor |nueva |una )",!0,!1,!1)
l=B.c("(?<![^ ])(?:(?:(?:, |\\. |ay |uy |ah |eh |pero |espera |bueno |huy )*)(?:no(?! (?:se|lo se|me acuerdo|estoy|tengo|recuerdo|hay|he|es (?:fijo|recurrente)|fue (?:mucho|nada|caro|barato)|esta mal|pasa|importa|cuenta|quiero|la|lo|le))|nop|perdon|perdona|digo|quiero decir|quise decir|queria decir|mejor dicho|o sea no|me (?:he )?(?:equivocado|equivoque|confundido|confundi|corrijo)|corrijo|correccion|rectifico|que digo|error|esta mal|estaba mal|es incorrecto|no es correcto|mentira|miento|que va)(?: (?:no|perdon|perdona|digo|quiero decir|espera|, |que(?= (?:eran?|fueron|son|fue))|eso no|es mentira))*)(?![^ ])",!0,!1,!1)
k=B.c("(?<![^ ])(?:(?:espera|esperate|un momento|un segundo|momento|a ver|bueno|dejame (?:ver|pensar)|en realidad|realmente)(?: (?:,|espera|eh|a ver|bueno))*)(?![^ ])",!0,!1,!1)
j=B.c("(?<![^ ])(?:(?:, )?(?:que )?no (?:(?:era|fue|es|estuve|en|de|el|la|del|al) )*([a-z][^ ]*)(?: (?:,|sino|fue|era|es|en|el|la))*)(?![^ ])",!0,!1,!1)
i=B.aM(["efectivo","metalico","paypal","pay pal","cuenta corriente","cuenta de ahorro","cuenta de ahorros","tarjeta de credito","dinero en efectivo"],y.N)
h=B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:de|del|desde|con|por|v\xeda|en)\\s+(?:el\\s+|la\\s+|mi\\s+)?(paypal|revolut|n26|bbva|santander|caixabank|sabadell|openbank|bankinter|imagin|wise|vivid|bunq|klarna|apple pay|google pay|nequi|daviplata|mercado pago|yape|hucha|cartera|monedero|(?:cuenta|tarjeta)\\s+(?!de|del|y|a|en|con|por|corriente)[a-z\xe1\xe9\xed\xf3\xfa\xf1]{3,})(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])",!1,!1,!1)
g=$.e43()
f=$.e48()
e=B.c("(?<![a-z])(?:\\$?\\d+ (?:de(?: parte de)? |del )(?:mi |la |el |mis |los |un |una )*(?:madre|padre|mama|papa_|abuela|abuelo|abuelos|padres|tia|tio|tios|hermana|hermano|mujer|marido|novio|novia|pareja|suegra|suegro|suegros|hijo|hija|prima|primo|jefe|jefa|amigo|amiga|vecino|vecina|companero|companera|cliente|inquilino|hacienda|empresa|trabajo)|(?:de(?: parte de)? |del )(?:mi |la |el |mis |los )*(?:madre|padre|mama|papa_|abuela|abuelo|abuelos|padres|tia|tio|tios|hermana|hermano|mujer|marido|novio|novia|pareja|suegra|suegro|suegros|hijo|hija|prima|primo|jefe|jefa|amigo|amiga|vecino|vecina|companero|companera|cliente|inquilino|hacienda|empresa|trabajo) \\$?\\d+)(?![a-z])",!0,!1,!1)
d=B.c("(?<![a-z])(?:cobrado|cobre|cobramos|me (?:ha |han )?(?:pagado|pago|pagaron|pagan)|me ha entrado|me han ingresado|me ingresaron)(?![a-z])",!0,!1,!1)
a0=B.c("(?<![a-z])(?:casi (?:compro|compre|me compro|gasto)|iba a (?:comprar|gastar|pagar)|no (?:he |hemos )?(?:compre|comprado|gaste|gastado|pague|pagado)|en vez de pagar|en lugar de pagar|(?:antes|normalmente|originalmente) (?:costaba|vale|valia|cuesta|eran)|rebajad[oa]s? de|costaban?|habria (?:costado|pagado))(?![a-z])",!0,!1,!1)
a1=B.c("(?<![a-z])propinas?(?![a-z])",!0,!1,!1)
a2=$.dcy()
a3=B.c("(?<![a-z])(?:saque|sacado|sacar|saca|saco|sacamos|retire|retirado|retirar|retirada|retiro|cajero|reintegro|extraje|extraido)(?![a-z])",!0,!1,!1)
a4=B.c("(?<![a-z])(?:ingrese|ingresado|ingresar|ingresa|ingreso|deposite|depositado|depositar|deposito|deposita)(?![a-z])",!0,!1,!1)
a5=B.c("(?<![a-z])(?:recargue|recargado|recargar|recarga|recargo|cargue|cargado|rellenado|rellene)(?![a-z])",!0,!1,!1)
a6=B.c("(?<![a-z])(?:pasa|pase|pasado|pasar|paso|mueve|movi|movido|mover|muevo|transfiere|transfiero|transferi|transferido|transferir|transferencia|traspasa|traspase|traspasado|traspasar|traspaso|envia|envie|enviado|enviar|mete|meti|metido|meter|manda|mande|mandado|mandar|pon|puse|puesto|poner|echa|eche|echado|cambia|cambie|cambiado|guarda|guarde|guardado|guardo|aparta|aparte|apartado|ahorra|ahorre|ahorrado|invertido|inverti|saque|sacado|saca|sacar|retire|retirado|ido|van|fueron|anade|anadido)(?![a-z])",!0,!1,!1)
a7=B.c("(?<![a-z])(?:ahorrado|ahorre|ahorrar|ahorra|apartado|aparte|aparta|apartar|guardado|guarde|guarda|guardar)(?![a-z])",!0,!1,!1)
a8=B.c("(?:^| )(?:otr[oa]s(?= \\$?\\d)|otra vez|de nuevo|lo mismo|otro igual|otra igual|igual (?:el|ayer|\\^))(?= |$)",!0,!1,!1)
a9=B.c("(?:^| )(?:(?:las|los) (?:dos|tres|cuatro|2|3|4)|amb[oa]s|tod[oa]s?(?: ellos| ellas)?|todo eso)(?: (?:fueron|fue|era|eran|son|lo|he|pagado|pague|cosas|cosa|en|con|por|de|del))* [\\^@%](?= |$)",!0,!1,!1)
b0=B.c("^(?:(?:y|pero|que|ah|oye|entonces|eh) )*(?:(?:eso|esto|esa|ese|esta|este|aquello|esos|esas) (?:lo |la |se )?(?:fue|era|eran|es|son|fueron|ha sido|han sido|pague|he pagado|va|pon|en) |(?:fue|fueron|era|es|son) (?:\\^|@|%|en @|con @|un regalo|un ingreso|un gasto)|(?:eran|fueron|son) \\$?\\d+ $|(?:las|los) (?:dos|tres|cuatro|2|3|4) (?:\\^|@|fue|fueron|eran|son|en|con|de|del|mal|estan|a medias)|amb[oa]s |tod[oa]s? (?:\\^|@|fue|fueron|eso|en @|con @|lo )|(?:borra|borrar|borralo|borrala|quita|quitar|quitalo|quitala|elimina|eliminar|eliminalo|elim\xednala|cancela|cancelar|cancelalo|anula|anular|olvida|olvidalo|olvidate|deshaz|suprime|tacha|descarta|deja solo|deja solamente|quedate solo) |(?:cambia|cambialo|cambiala|corrige|corrigelo|ponlo|ponla|ponlos|ponlas|metelo|metela|apuntalo en|pasalo a|pon que|haz que|dejalo en|dejala en|dejemoslo en) |(?:pagado |pagamos |lo pagamos |lo dividimos |dividido |divide |dividelo |a repartir |repartido )?(?:a medias|a pachas|a escote)|(?:pagado |pagamos |lo pagamos |lo dividimos |dividido |dividelo |divide |a repartir |repartido |compartido )(?:entre|con|por)|entre \\d+ (?:[,.]|$|personas)|(?:solo )?(?:la )?mitad |\\d+ (?:mas|menos) $|(?:mas|menos) \\d+ $|(?:de |en )(?:eso|esos|esto|los cuales|las cuales|ahi|ellos|lo cual) |\\$?\\d+ (?:de (?:eso|esos|ellos|los cuales)|eran (?:de|para)|fueron (?:de|para)|son (?:de|para))|(?:el|la|lo) (?:primer[oa]?|segund[oa]|tercer[oa]?|ultim[oa]|otr[oa]) (?:fue|era|es|son|fueron|eran|en|con|\\^|@))",!0,!1,!1)
b1=D.dK("de borra quita elimina cancela anula cambia corrige pon en por con para deja solo a el la lo los las que no olvida menos y tambien excepto salvo todo todos todas ambos ambas dos dividimos dividido divide dividelo repartido repartimos compartido pagado pagamos")
b2=B.c("^(?:(?:y|pero|bueno|entonces|tambien|eh|ah|vale|ok|oye|si|por favor|puedes|podrias|que|me|perdon) )+(?=.)",!0,!1,!1)
b3=B.c("(?:^| )(?:(?:las|los) (?:dos|tres|cuatro|2|3|4)(?: cosas| compras| gastos)?(?! (?:primer|ultim))|amb[oa]s(?: cosas)?|tod[oa](?:s)?(?: (?:los|las) (?:gastos|compras|movimientos|anteriores)| ellos| ellas| eso)?)(?= |$)",!0,!1,!1)
b4=B.c("(?:^| )(?:borra(?:r|lo|la|los|las|me)?|borras|fuera|quita(?:r|lo|la|los|las|me)?|quitas|elimina(?:r|lo|la|los|las)?|cancela(?:r|lo|la|los|las)?|anula(?:r|lo|la)?|olvida(?:lo|la|te)?(?: de)?|suprime|tacha|descarta(?:lo|la)?|no (?:lo |la |los |las )?(?:apuntes|cuentes|anadas|metas|pongas|registres|guardes)|no cuenta|no lo quiero|(?:fue|fueron|era|eran|es|son|estaba) gratis|(?:me|nos) (?:lo |la |los |las )?(?:regalaron|han regalado|ha regalado)|(?:me|nos) (?:lo|la|los|las) regalo|saca(?:lo|la) de la lista|ya (?:lo |la )?(?:tengo|tenia|estaba|esta) (?:apuntad[oa]|puest[oa]|metid[oa]|registrad[oa]))(?= |$)",!0,!1,!1)
b5=B.c("^(?:no )?(?:desha(?:z|zlo|cer|cerlo)|vuelve atras|atras|recuperal[oa]s?|recupera(?: eso)?|como (?:estaba|antes)|dejal[oa]s? como estaba(?: antes)?|dejal[oa]s? asi|no l[oa]s? (?:borres|quites|cambies|elimines)|vuelve a poner(?:l[oa]s?)?)$",!0,!1,!1)
b6=B.c("^(?:empieza de nuevo|empezamos de nuevo|empezar de nuevo|desde cero|empieza desde cero|borra(?:lo)? todo|borra la lista|quita(?:lo)? todo|elimina(?:lo)? todo|olvida(?:lo)? todo)$",!0,!1,!1)
b7=B.D(y.g,y.i)
for(b8=C.dQI.gds(),b8=b8.ga1(b8);b8.q();){b9=b8.gE()
b7.l(0,B.c("(?:^| )(?:el|la|lo|al|del)(?: de)?(?: (?:gasto|compra|movimiento|apunte|entrada))? (?:"+b9.a+")(?: (?:gasto|compra|movimiento|apunte|cosa|que (?:he dicho|dije)))?(?= |$)",!0,!1,!1),b9.b)}return new A.a90(new D.HJ(c0,c1,c2,c3,c4),c5,c6,c7,x,w,v,u,t,r,q,p,o,s,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,B.c("(?:^| )(?:el|la|lo|los|las) de (?:los |las )?(\\$?\\d+)(?= |$)",!0,!1,!1),B.c("(?:^| )ref (?:(?:en realidad|realmente|tambien|solo|lo|la|los|las|me|no|!) )*(?:fue|fueron|era|eran|es|son|ha sido|han sido|costo|costaron|salio|pague|he pagado|pagado|va|van|cuesta|a \\d|a \\$|por \\d|deberia)(?= |$)|^(?:cambia|corrige|pon|mueve|mete|ponle|pasa|haz|marca|modifica) ",!0,!1,!1),B.c("(?: |^)(?:menos|excepto|salvo|a excepcion de|quitando)(?: el| la| lo| los| las| de)* ([a-z].+)$",!0,!1,!1),B.c("^(?:deja|dejame|quedate|guarda|apunta) (?:solo|solamente|unicamente|con)|^(?:solo|solamente) ",!0,!1,!1),B.c("^(?:y )?(?:ref ?)+(?:fue |fueron |va |es )?(?:tambien|igual|lo mismo|tampoco)$|^(?:tambien|igual) (?:ref ?)+$",!0,!1,!1),B.c("^(?:(?:eso|esto|esa|ese|esta|este|aquello|esos|esas) |(?:fue|fueron|era|eran|es|son|ha sido|han sido|costo|salio|seria)(?= )|(?:ponl[oa]s?|cambial[oa]s?|cambia|corrige(?:lo)?|metel[oa]s?|dejal[oa]|subel[oa]|bajal[oa]|pasal[oa]|apuntal[oa]|muevel[oa]|marcal[oa]|pon que|haz que sea|hazl[oa]|que sean?|que fueron|que eran|(?:pague |pagado |he pagado )?(?:solo )?mi parte|lo pague|la pague|los pague|lo he pagado|la he pagado|lo compre|lo he comprado)(?= )|(?:pagado|pague|he pagado|pagamos) (?:(?:en|con|por) @|\\^))",!0,!1,!1),B.c("(?<![^ ])(?:eso|esto|esa|ese|esos|esas|ponl[oa]s?|cambial[oa]s?|metel[oa]s?|dejal[oa]s?|subel[oa]s?|bajal[oa]s?|pasal[oa]s?|apuntal[oa]s?|muevel[oa]s?|marcal[oa]s?|hazl[oa]|corrigel[oa]s?|cambia|corrige)(?![^ ])",!0,!1,!1),B.c("^(?:(?:es|era|fue|eso|esta) )*(?:al reves|al contrario|en la otra direccion|viceversa)$",!0,!1,!1),B.c("(?:^| )(?:(?:divid\\w+|repart\\w+|pagad[oa]|pagamos|compartid[oa]|a repartir|a dividir|somos|eramos)(?: \\S+){0,3}? (?:entre|en|por)(?: l[oa]s)? (\\d+)|entre(?: l[oa]s)? (\\d+)|a medias|a pachas|a escote|(?:solo )?(?:la )?mitad|(?:divid\\w+|repart\\w+|compartid[oa]))(?= |$)",!0,!1,!1),B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:(?:seg\xfan|en|a\\s+ver|mirando|miro|veo|mirado|visto|he|dice|pone)\\s+)*(?:la|el|mi)\\s+(?:total\\s+(?:del|de\\s+la)\\s+)?(?:app|surtidor|aplicaci\xf3n|web|p\xe1gina|extracto|cuenta|banco|ticket|tique|recibo|papelito|papel|m\xf3vil|factura|cajera|dat\xe1fono|m\xe1quina|tarjeta)(?!\\s+de\\s+[a-z])(?:\\s+(?:me\\s+dijo|me\\s+ha\\s+dicho|dice|pone|marca|dec\xeda|pon\xeda|marcaba|es\\s+de|era\\s+de|me\\s+(?:cobr\xf3|sale)))?(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:me\\s+)?(?:(?:se\\s+)?(?:me\\s+)?(?:sale|salen|sali\xf3|salieron|qued\xf3|quedaron|cobraron|cobr\xf3|clavaron|han?\\s+(?:cobrado|salido|quedado|clavado)))(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:me\\s+)?(?:equivoqu\xe9|he\\s+equivocado|confund\xed|he\\s+confundido)(?:\\s+(?:de|con|en)\\s+(?:el\\s+)?(?:n\xfamero|importe|precio|cantidad))?(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:lo\\s+)?(?:ten\xeda|recordaba|dije|he\\s+dicho|he\\s+puesto)\\s+mal(?:\\s+(?:en\\s+la\\s+cabeza|apuntado))?(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:no\\s+)?(?:me\\s+|lo\\s+)?(?:acordaba|recordaba|sab\xeda)\\s+bien(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:cre\xeda|pensaba)\\s+que\\s+(?:eran|era)(?:\\s+(?:([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?))?))?(?:\\s+pero)?(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:acabo\\s+de\\s+(?:mirarlo|verlo)|(?:ahora\\s+)?que\\s+lo\\s+(?:miro|veo|pienso)(?:\\s+bien)?|en\\s+realidad|resulta\\s+que|(?:han\\s+subido|ha\\s+subido|subieron|han\\s+bajado)\\s+el\\s+precio|pone|pon\xeda|exactamente|con\\s+la\\s+tasa|(?:fallo|error|culpa)\\s+m\xed[oa]|ups|uy|uf|al\\s+final|m\xe1s\\s+bien|casi|^\\W*(?:y\\s+)?ahora(?:\\s+(?:son|es|cuesta|vale|pago|pagamos))?(?=\\s+\\d)|ahora\\s+cobran|(?:el\\s+)?precio(?:\\s+final)?\\s+(?:era|es|fue|son)|me\\s+he\\s+liado|me\\s+li\xe9|[a-z\xe1\xe9\xed\xf3\xfa\xf1]+\\s+dice\\s+que|(?:la\\s+)?etiqueta\\s+(?:dec\xeda|pon\xeda|dice|pone)|redond[oa]s|exact[oa]s)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])",!1,!1,!1),B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:pagu?\xe9|pag\xf3|paga|pagaron|nada|invit[a-z\xf3]+|pagado|di|billete|saqu\xe9|sacado|cajero\\s+\\d|en\\s+vez|antes|cambio|vuelta|devol[a-z\xed\xf3]+|devuel[a-z]+|propina|menos|m\xe1s|descuento|cada|las|personas?|minutos?|horas?|ingres[a-z\xe9\xf3]+|cobrado\\s+(?:la|el)|n\xf3mina|sueldo)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|%",!1,!1,!1),B.c("^\\W*(?:(?:no|ah|pero|espera|eso|esa|la\\s+propina)[\\s,]+)*(?:ya\\s+)?(?:estaban?|est\xe1|est\xe1n|iban?|va|ven\xeda)\\s+(?:ya\\s+)?(?:incluid[oa]s?|dentro|metid[oa]s?)\\W*$",!1,!1,!1),$.e46(),$.e45(),B.c("(?:^| )(?:cambia|intercambia|invierte) (?:los (?:dos )?)?(?:importes|precios|cantidades)(?= |$)|^(?:estan? |los importes estan? )al reves$",!0,!1,!1),B.c("^(?:y )?otra vez por \\$?\\d+$",!0,!1,!1),B.c("^(?:(?:y|lo|pon|apunta|anade) )*(?:otra vez|lo mismo(?: otra vez)?|de nuevo|2 veces|dos veces|otro mas|otra mas|otro igual|otra igual|repite(?:lo)?|duplical[oa])(?: \\^)?$",!0,!1,!1),B.c("\\d (?:mas|extra|de propina|adicionales)(?= |$)|(?:^| )(?:mas|anade(?:le)?|suma(?:le)?|agrega(?:le)?|ponle) (?:otros |unos )?\\$?\\d+|propina (?:de )?\\$?\\d+",!0,!1,!1),B.c("\\d (?:menos|de descuento|de rebaja)(?= |$)|(?:^| )(?:menos|resta(?:le)?|quita(?:le)?|descuenta(?:le)?) (?:otros |unos )?\\$?\\d+|(?:descuento|vale|cupon|rebaja) (?:de )?\\$?\\d+",!0,!1,!1),B.c("^[^\\d$]*\\$?\\d+ (?:y |, )?(?:no|en vez de|en lugar de) ",!0,!1,!1),B.c("(?:^| )(?:no|en vez de|en lugar de|de) (?:son |eran |fueron |es |era )?\\$?\\d+(?: sino)?|\\d (?:a|sino) \\$?\\d+",!0,!1,!1),B.c("(?:^| )(?:exactos|justos|exactamente|en total|mejor|pon|deberian? ser|tenian? que ser)(?= |$)",!0,!1,!1),B.c("^(?:de|en) (?:eso|esos|esto|los cuales|las cuales|ahi|ellos|lo cual|esa cantidad)(?: |$)|^(?:incluid[oa]s?|incluye|incluyendo) |^\\$?\\d+ (?:de (?:eso|esos|ellos|los cuales)|(?:eran|fueron|son) (?:de|para|por|del))(?= )",!0,!1,!1),B.c("(?:^| )(?:un ingreso|ingreso|ingresos|una devolucion|un reembolso|me lo (?:dieron|pagaron|han dado))(?= |$)",!0,!1,!1),B.c("(?:^| )(?:un gasto|gasto)(?= |$)",!0,!1,!1),B.c("(?:^| )(?:redondea(?:lo|la)?|redondeado)(?= |$)",!0,!1,!1),B.c("^(?:(?:ponl[oa]s?|metel[oa]s?|pon|mete|apuntal[oa]s?|cambial[oa]s?|cambia|pasal[oa]s?|muevel[oa]s?|va|van|es|son|eso|esto|era|deberia|ser|ir|cuenta|mejor|lo|la) )*(?:en|a|como|bajo|dentro de|para)(?= )",!0,!1,!1),B.c("^(?:(?:llamal[oa]|se llama|que se llame|ponle|llamada|que sea|es|seria|mejor|con el nombre|de nombre|para|pon) )*((?:[a-z][^ ]+)(?: (?:y |de |del )?[a-z][^ ]+)?)$",!0,!1,!1),D.dK("mal incorrecto incorrecta equivocado error correcto correcta cambia cambialo cambiala corrige corrigelo ponlo ponla ponlos ponlas metelo metela apuntalo apuntala pasalo pasala dejalo dejala deja pon pasa mueve muevelo hazlo marca marcalo categoria gasto compra apunte movimiento entrada entradas_ lista debe deberia ser vez veces medias pachas escote mitad entre dividido divide dividimos dividelo repartido repartir compartido comparte pagamos descuento rebaja vale cupon propina incluido incluida incluye incluyendo iva exactos justos redondea redondealo ingreso anade anadele suma sumale resta restale quita quitale agrega agregale perfecto genial estupendo listo guay fenomenal divertido hambre calor frio lluvia hermoso cuidado problema momento seguro duda culpa broma verdad bastante lleno llena equivoque confundido confundi carisimo tarjeta tuvimos\nacuerdo recuerdo sabia parece ticket_ importe mejor llamala llamalo llama llame repite duplica duplicalo parte\n"),B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc'])(?:y|e|o|de|del|en|el|la|los|las|lo|un|una|unos|unas|mi|mis|con|por|para|a|al|desde|hasta|sobre|entre|que|cada|todos|todas|m\xe1s|menos|eh|em|mmm|no|perd\xf3n|digo|espera|pero|luego|despu\xe9s|tambi\xe9n|adem\xe1s|he|hemos|me|fue|fueron|era|eran|son|es|gast\xe9|pagu\xe9|compr\xe9|borra|quita|elimina|cambia|corrige|pon|ponlo|crea|crear|a\xf1ade|agrega|nueva|nuevo|categor\xeda|llamada|casi|unos|gastado|pagado|comprado|devuelto|nota|esta|este|han|ha|nos|le|les|de eso|de esos|de los cuales)[\\s.,!?\u2026]*$",!1,!1,!1),B.c("(?:^| )(?:junta(?:lo|la|los|las|r)?|une(?:lo|los|las)?|en una sola|en un solo|agrupa(?:lo|los|las)?)(?= |$)",!0,!1,!1),B.c("^(?:no )?(?:dejal[oa]s?(?: ahi)?|mejor no|no l[oa]s? borres)$",!0,!1,!1),B.c("^\\W*(?:y|de|del|a|al|en|con|por|para|pasado|pasada|desde|hasta|que)\\s",!1,!1,!1),B.c("^\\W*(?:(?:eh|em|pues|y|eso|fueron|fue|eran|era|son|es|por|unos|creo|que|cost\xf3|ha costado|han sido|como)\\W+)*(?:\u20ac\\s*)?\\d+(?:[.,\\s]\\d{1,2})?\\s*(?:\u20ac|euros?)?(?:\\s*(?:con\\s+)?\\d{1,2}(?:\\s*c\xe9ntimos)?)?(?:\\W+(?:creo|por favor|m\xe1s o menos))*\\W*$",!1,!1,!1),B.c("^\\W*(?:a|sobre|hasta|desde|hacia)\\s+(?:las?)\\s+(?:\\d{1,2}(?:[:.]\\d\\d)?|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)(?:\\s+(?:y|menos)\\s+(?:media|cuarto))?(?:\\s+(?:de\\s+la\\s+(?:ma\xf1ana|tarde|noche)|con\\s+\\S+|en\\s+\\S+(?:\\s+\\S+)?))?\\W*$",!1,!1,!1),B.c("^\\W*(?:(?:y|pero)\\s+)?(?:para\\s+)?la\\s+pr\xf3xima(?:\\s+vez)?(?![a-z\xe0-\xff])(?!\\s+(?:semana|settimana|mes)).*$|^\\W*(?:(?:espera|esp\xe9rate|un|momento|segundo|a ver|eh+|em+|mm+|hm+|ah|pues|bueno|d\xe9jame|ver|pensar|mirar|lo miro|cu\xe1nto (?:era|fue|cost\xf3)|qu\xe9 m\xe1s|c\xf3mo era|vale|ok|gracias|ya est\xe1|eso es todo|nada m\xe1s)\\W*)+$|^\\W*(?:(?:s\xed|no|ay|oye|vale|cari\xf1o|mi amor|mam\xe1|pap\xe1|hijo|hija)\\W+)*(?:(?:ya|ahora) voy|voy ya|ahora te llamo|te llamo(?: (?:luego|despu\xe9s|m\xe1s tarde))?|cari\xf1o|mi amor|qu\xe9 dices|no te oigo|me oyes)\\W*$|^\\W*(?:(?:en|a|al)\\s+)?(?:el\\s+|la\\s+)?(?:and\xe9n|surtidor|puerta|v\xeda|fila|asiento|habitaci\xf3n|planta|pasillo|caja|salida)\\s+(?:n\xfamero\\s+)?\\d{1,3}(?:\\W+por favor)?\\W*$|^\\W*(?:(?:en|a)\\s+)?(?:(?:el\\s+|la\\s+)(?:mesa|piso)\\s+\\d{1,2}(?:\\W+por favor)?|(?:mesa|piso)\\s+\\d{1,2}\\W+por favor)\\W*$|^[^\\d]*\\b(?:tiene|tienen|tengo|cumple|cumplen|cumplo)\\s+\\d{1,2}(?:\\s+a\xf1os)?\\W*$|^[^\\d]*\\b(?:sale|salen|llega|llegan|empieza|abre|abren|cierra|cierran|quedamos)\\s+(?:a\\s+las?|en)\\s+\\d{1,2}(?:[:.]\\d\\d)?(?:\\s+(?:minutos|horas|y media|y cuarto))?\\W*$",!1,!1,!1),B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:devuelto|devolvieron|devolvi\xf3|dieron|dio|pagaron|cobrado|gastado|gast\xe9|pagado|pagu\xe9|prestado|prest\xe9|donado|ganado|gan\xe9|perdido)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]).*\\d|[\u20ac$]\\s*\\d|\\d\\s*\u20ac|(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:euros?|pavos|c\xe9ntimos)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|^\\W*(?:y|tambi\xe9n|adem\xe1s)\\s+(?:(?:por|para|de|en|el|la|un|una|los|las)\\s+)*[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]{4,}\\s+\\d[\\d.,]*\\W*$",!1,!1,!1),B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:el\\s+)?(?:d\xeda|el)\\s+\\d{1,2}\\W*$",!1,!1,!1))},
a90:function a90(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9){var _=this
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
_.aH=b6
_.bg=b7
_.L=b8
_.ag=b9
_.a9=c0
_.an=c1
_.am=c2
_.aD=c3
_.aF=c4
_.aq=c5
_.au=c6
_.aS=c7
_.be=c8
_.cH=c9
_.cU=d0
_.cB=d1
_.cF=d2
_.bf=d3
_.b0=d4
_.cL=d5
_.dr=d6
_.cM=d7
_.aY=d8
_.dz=d9
_.eo=e0
_.dU=e1
_.dM=e2
_.P=e3
_.dX=e4
_.O=e5
_.ae=e6
_.a_=e7
_.bx=e8
_.by=e9
_.cE=f0
_.cS=f1
_.ep=f2
_.fJ=f3
_.fR=f4
_.di=f5
_.dd=f6
_.f6=f7
_.hU=f8
_.hh=f9},
aLd:function aLd(){},
aLe:function aLe(){},
aLf:function aLf(){},
aLo:function aLo(){},
aLp:function aLp(){},
aLq:function aLq(){},
aLr:function aLr(){},
aLs:function aLs(){},
aLt:function aLt(){},
aLu:function aLu(){},
aLv:function aLv(){},
aLg:function aLg(){},
aLh:function aLh(){},
aLi:function aLi(){},
aLj:function aLj(){},
aLk:function aLk(){},
aLl:function aLl(){},
aLm:function aLm(){},
aLn:function aLn(){},
dq(d){return B.c(d,!1,!1,!1)},
d5N(d){var x=B.b2(d,null)
return x==null?E.a.bn(C.d3r,d.toLowerCase()):x},
mN(d){var x=B.c("[\u20ac$]",!0,!1,!1),w=B.E(d,x,"")
if(E.c.j(w,",")){x=B.E(w,".","")
x=B.E(x,",",".")}else{x=B.c("\\.(?=\\d{3}(?!\\d))",!0,!1,!1)
x=B.E(w,x,"")}return B.cH(x)},
a3d(d,e,f,g){var x,w=A.mN(e)-A.mN(f)
if(w>0){x=E.h.aw(w,2)
x=B.E(x,".",",")+" euros"+g}else{x=d.h(0,0)
x.toString}return x},
ell(d){var x=$.xs()
return x.z.h(0,x.h5(d))!=null},
cIs:function cIs(){},
cIt:function cIt(){},
cIu:function cIu(){},
cIF:function cIF(){},
cIQ:function cIQ(){},
cJ0:function cJ0(){},
cJb:function cJb(){},
cJg:function cJg(){},
cJh:function cJh(){},
cIr:function cIr(){},
cJi:function cJi(){},
cJj:function cJj(){},
cIv:function cIv(){},
cIw:function cIw(){},
cIx:function cIx(){},
cIy:function cIy(){},
cIz:function cIz(){},
cIA:function cIA(){},
cIB:function cIB(){},
cIC:function cIC(){},
cID:function cID(){},
cIE:function cIE(){},
cIG:function cIG(){},
cIH:function cIH(){},
cII:function cII(){},
cIJ:function cIJ(){},
cIK:function cIK(){},
cIL:function cIL(){},
cIM:function cIM(){},
cIN:function cIN(){},
cIO:function cIO(){},
cIP:function cIP(){},
cIR:function cIR(){},
cIS:function cIS(){},
cIT:function cIT(){},
cIU:function cIU(){},
cIV:function cIV(){},
cIW:function cIW(){},
cIX:function cIX(){},
cIY:function cIY(){},
cIZ:function cIZ(){},
cJ_:function cJ_(){},
cJ1:function cJ1(){},
cJ2:function cJ2(){},
cJ3:function cJ3(){},
cJ4:function cJ4(){},
cJ5:function cJ5(){},
cJ6:function cJ6(){},
cJ7:function cJ7(){},
cJ8:function cJ8(){},
cJ9:function cJ9(){},
cJa:function cJa(){},
cJc:function cJc(){},
cJd:function cJd(){},
cJe:function cJe(){},
cJf:function cJf(){},
d6z(d,e){var x,w,v,u,t,s,r=e<d.length?C.dOr.h(0,d[e]):null,q=r!=null
if(q){x=e+1
w=r}else{x=e
w=0}if(x<d.length){v=C.dQT.h(0,d[x])
u=C.Xy.h(0,d[x])
if(q&&d[x-1]==="cien")return new B.b(x-e,w)
if(v!=null){w+=v;++x
q=x+1
if(q<d.length&&d[x]==="y"){t=C.Xy.h(0,d[q])
if(t!=null&&t>0&&t<10){w+=t
x+=2}}}else{if(u!=null){s=!(q&&u===0)
q=s}else q=!1
if(q){w+=u;++x}}}return x===e?null:new B.b(x-e,w)},
d6E(d,e){var x,w,v
if(e<d.length&&d[e]==="mil"){x=A.d6z(d,e+1)
return x==null?L.a1T:new B.b(1+x.a,1000+x.b)}w=A.d6z(d,e)
if(w==null)return null
v=e+w.a
if(v<d.length&&d[v]==="mil"&&w.b>0){++v
x=A.d6z(d,v)
if(x!=null)return new B.b(v+x.a-e,w.b*1000+x.b)
return new B.b(v-e,w.b*1000)}return new B.b(v-e,w.b)},
eq1(d){var x,w,v,u,t,s,r,q,p={},o=B.c("[\u2018\u2019\xb4`]",!0,!1,!1)
o=B.E(d,o,"'")
x=B.c('[\u201c\u201d"\xab\xbb\u2013\u2014()]',!0,!1,!1)
w=B.E(o,x," ")
p.a=w
o=$.dTD()
o=B.E(w,o," ")
x=$.dWI()
p.a=B.E(o,x," ")
$.dY3().aQ(0,new A.cJk(p))
v=B.d([],y.t)
for(o=$.e_6().ba(0,p.a),o=new B.dB(o.a,o.b,o.c),x=y.F;o.q();){u=o.d
if(u==null)u=x.a(u)
t=u.b
s=t[0]
s.toString
r=E.c.X(s)
if(t[2]!=null)A.elY(v,u,r)
else{t=B.c("^[.,;:!?\xa1\xbf]$",!0,!1,!1)
if(t.b.test(r)){if(r!=="\xa1"&&r!=="\xbf")v.push(new G.az(F.br,r,B.ev(",;:",r,0)?",":".",0,null,!1,!1,!1,0,null,!1,null,!1,!1))}else{q=C.dOG.h(0,r.toLowerCase())
if(q==null)q=G.dr(r)
t=B.c("_(?:Shop|Super)$",!0,!1,!1)
t=B.h7(r,t,"",0)
t=E.c.X(B.E(t,"_"," "))
v.push(G.he(t,q,$.xs().b.j(0,q)||q==="&"))}}}return new G.l4(A.eo5(A.eoa(A.eog(v))))},
eo5(d){var x,w,v,u,t,s,r,q,p,o
for(x=y.t,w=0;v=w+1,v<d.length;w=v){u=d[v]
t=B.c("^l[ao]s$",!0,!1,!1)
s=d[w]
r=!0
if(t.b.test(s.c))if(!u.f){t=u.e
if((t==null?0:t)>=2){t.toString
t=t>5}else t=r}else t=r
else t=r
if(t)continue
q=B.c("^(?:cosas|gastos|compras)$",!0,!1,!1)
t=w+2
if(t<d.length){s=d[t]
s=q.b.test(s.c)}else s=!1
if(s)E.a.e3(d,t)
p=t<d.length?d[t]:null
if(w>0&&d[w-1].c==="entre")continue
s=p!=null
if(s){r=B.c("^(?:primer|ultim)[oa]s",!0,!1,!1)
o=p.c
r=r.b.test(o)}else r=!1
if(r){t=d[w]
s=p.b
r=p.c[0]==="p"?"first":"last"
E.a.dj(d,w,w+3,B.d([G.he(t.b+" "+u.b+" "+s,r+"_"+B.e(u.e),!0)],x))
continue}if(s){s=p.a
r=!0
if(s!==F.U)if(!(s===F.ao&&!p.w)){s=B.c("^(?:primer|ultim|de)",!0,!1,!1)
r=p.c
s=s.b.test(r)}else s=r
else s=r}else s=!1
if(s)continue
E.a.dj(d,w,t,B.d([G.he(d[w].b+" "+u.b,"todos",!0)],x))}return d},
elY(d,e,f){var x,w,v,u,t,s,r,q=null,p=e.b,o=p[2]
o.toString
x=p[4]
w=x==null?q:E.c.X(x).toLowerCase()
if(w==="%"){d.push(K.te)
return}if(w!=null&&E.c.j("\xba\xaa\xb0",w)){d.push(G.he(f,o+"_",!0))
return}v=p[1]!=null||p[3]!=null||w==="e"
u=B.c("[.,:'](\\d{1,2})$",!0,!1,!1).p(o)
p=u==null
if(p)x=o
else x=E.c.R(o,0,u.b.index)
t=B.c("[.,]",!0,!1,!1)
s=B.E(x,t,"")
x=s.length
if(x>7){d.push(G.he(f,"long_number",!0))
return}r=B.ar(s,q)*100
if(!p){t=u.b[1]
t.toString
r+=B.ar(E.c.nP(t,2,"0"),q)}if(w==="k")d.push(G.eR(F.U,f,r*1000,0,!1,"",!0,!1,!1,q,q,q,!0))
else if(!p||x!==o.length)d.push(G.eR(F.U,f,r,0,!1,"",!0,!1,!1,q,q,q,!0))
else d.push(G.eR(F.U,f,r,0,!1,"",v,!1,!1,q,B.ar(s,q),q,!1))},
eog(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.d([],y.t)
for(x=y.s,w=0;w<d.length;++w){v=d[w]
if(v.a!==F.ao){e.push(v)
continue}u=B.aE(e)
t=v.c
s=!1
if(t==="mil")if(u!=null){s=u.e
s=s!=null&&!u.r&&s<1000}if(s){e.pop()
t=u.e
t.toString
r=t*1000
q=w+1
p=q<d.length?d[q].e:f
if(p!=null&&p>=100&&p<1000){r+=p
w=q}e.push(new G.az(F.U,u.b+" mil","",r*100,r,!1,!0,!1,0,f,!1,f,!1,!1))
continue}o=B.d([],x)
n=w
for(;;){if(!(n<d.length&&d[n].a===F.ao))break
o.push(d[n].c);++n}m=A.d6E(o,0)
if(m==null){e.push(v)
continue}l=m.a
r=m.b
s=w+l
k=s<d.length?d[s].c:""
if(r<2&&l===1){j=o.length>2?A.d6E(o,2):f
i=o.length>1?A.d6E(o,1):f
h=$.azB()
g=!0
if(!(h.b.test(k)&&k!=="e"))if(!(t!=="una"&&k==="con"&&j!=null&&j.b>=5&&t!=="un")){if(!(t==="uno"&&i!=null&&i.b>=10)){t=$.dbq()
t=t.b.test(k)}else t=g
g=t}if(!g){e.push(v)
continue}}e.push(new G.az(F.U,G.fX(E.a.b5(d,w,s)),"",r*100,r,!1,r>=100,!1,0,f,!1,f,!1,!1))
w+=l-1}return e},
eoa(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4="^[a-z]",a5=B.d([],y.t),a6=new A.cEV(a9),a7=new A.cF3(a9),a8=new A.cEZ()
for(x=B.r(a9),w=x.c,x=x.i("ci<1>"),v=0;v<a9.length;++v){u=a9[v]
if(u.a!==F.U){a5.push(u)
continue}t=u.e
if(t==null){a5.push(u)
t=$.azB()
s=v+1
r=a6.$1(s)
if(t.b.test(r))v=s
continue}r=$.dbq()
q=v+1
p=a6.$1(q)
r=r.b
if(r.test(p)){a5.push(a8.$2(u.b,t))
v=q
continue}if(!u.f){p=$.azB()
o=a6.$1(q)
n=p.b.test(o)}else n=!0
p=$.azB()
o=a6.$1(q)
p=p.b
if(!p.test(o))o=t===1&&J.q(a6.$1(q),"pavo")
else o=!0
if(o)++q
if(J.q(a6.$1(q),"y")){o=B.c("^medi[oa]$",!0,!1,!1)
m=a6.$1(q+1)
o=o.b.test(m)}else o=!1
if(o){a5.push(a8.$2(u.b,u.d+50))
v=q+1
s=v+1
t=a6.$1(s)
if(p.test(t))v=s
continue}o=B.c("^(?:con|coma|punto|y)$",!0,!1,!1)
m=a6.$1(q)
l=o.b.test(m)?q+1:q
o=a7.$1(l)
k=(o==null?a3:o.e)===0&&a7.$1(l+1)!=null
if(k)++l
j=a7.$1(l)
if(j!=null){o=j.e
o.toString
o=o<100&&t<1e4}else o=!1
if(o){s=l+1
o=a6.$1(s)
i=r.test(o)
r=j.e
r.toString
h=!0
if(r<10)if(!k){o=B.c("^\\d\\d$",!0,!1,!1)
m=j.b
o=o.b.test(m)
h=o}if(!j.f){o=a6.$1(s)
g=p.test(o)}else g=!0
o=B.c("^(?:dia|el|del|al|entre|son)$",!0,!1,!1)
m=v-1
f=a6.$1(m)
e=o.b.test(f)
d=a6.$1(q)
A:{if("coma"===d||"punto"===d){o=!0
break A}if("con"===d){if(h)o=!g||!n
else o=!1
if(!o){o=B.c(a4,!0,!1,!1)
m=G.dr(u.b)
f=!1
if(o.b.test(m)){o=B.c(a4,!0,!1,!1)
m=G.dr(j.b)
if(o.b.test(m)){o=$.xs()
m=new B.ci(a9,s,a3,x)
m.ee(a9,s,a3,w)
m=o.j_(m.hY(0,1).dJ(0)).length===0
o=m}else o=f}else o=f
o=o||i}else o=!0
break A}if("y"===d){o=i
break A}o=!1
if(h)if(!e)if(!J.q(a6.$1(m),"no")){if(g)if(!n){m=B.c(a4,!0,!1,!1)
f=G.dr(u.b)
m=m.b.test(f)
f=B.c(a4,!0,!1,!1)
a0=G.dr(j.b)
m=m===f.b.test(a0)}else m=!1
else m=!0
if(m){m=B.c(a4,!0,!1,!1)
f=u.b
a0=G.dr(f)
m=m.b.test(a0)
a0=B.c(a4,!0,!1,!1)
a1=G.dr(j.b)
if(m===a0.b.test(a1)){m=$.e2F()
a0=a6.$1(s)
if(!m.b.test(a0)){if(!n){o=B.c(a4,!0,!1,!1)
f=G.dr(f)
o=!o.b.test(f)&&A.elM(a9,v)&&A.enj(a9,s)}else o=!1
o=!o}}}}break A}if(o){a2=J.q(a6.$1(q),"coma")||J.q(a6.$1(q),"punto")
t=j.b
if(a2&&!h)r*=10
a5.push(a8.$2(u.b+" "+t,u.d+r))
if(!i){t=a6.$1(s)
t=p.test(t)}else t=!0
v=t?s:l
continue}}a5.push(n?new G.az(F.U,u.b,"",u.d,t,!0,u.r,!1,0,a3,!1,a3,!1,!1):u)
v=q-1}return a5},
elM(d,e){var x,w,v
for(x=e-1;x>=0;--x){w=d[x]
v=w.a
if(v===F.U||v===F.br)return!1
if(v===F.ao&&!w.w)return!0}return!1},
enj(d,e){var x,w,v=d.length
if(e<v){x=d[e]
x=x.a!==F.ao||x.w}else x=!0
if(x)return!1
w=e
for(;;){if(!(w<v&&d[w].a!==F.br))break
if(d[w].a===F.U)return!1;++w}return!0},
cJk:function cJk(d){this.a=d},
cEV:function cEV(d){this.a=d},
cF3:function cF3(d){this.a=d},
cEZ:function cEZ(){},
eiq(d,e,f,g){var x,w,v,u=B.K(y.N)
for(x=g.split(","),w=x.length,v=0;v<w;++v)u.B(0,E.c.X(x[v]))
x=$.AP()
u.A(0,x.h(0,d).b)
return new D.uk(e,u,x.h(0,d).c)},
eq0(d){var x=d.length
if(x>3&&E.c.bJ(d,"s"))d=E.c.R(d,0,x-1)
x=d.length
if(x>4&&E.c.bJ(d,"e"))d=E.c.R(d,0,x-1)
x=d.length
return x>2&&E.c.bJ(d,"z")?E.c.R(d,0,x-1)+"c":d}},C,D,K,I
J=c[1]
B=c[0]
E=c[2]
L=c[43]
H=c[38]
M=c[37]
G=c[25]
F=c[40]
A=a.updateHolder(c[16],A)
C=c[39]
D=c[23]
K=c[42]
I=c[41]
A.a90.prototype={
geE(){return $.xs()},
f3(d){return A.eq1(d)},
wG(d){var x=G.dr(d)
return G.he(d,x,$.xs().b.j(0,x)||x==="&")},
tB(d,e){return A.eq_(d,e)},
Tg(d,e){return A.doo(d,e)},
PI(d){var x,w=B.c("(?<![^ ])(?:(?:el |al )?(?:dia )?(\\d{1,2}_?|primero|uno|ultimo))(?![^ ])",!0,!1,!1).p(d)
if(w==null)x=null
else{x=w.b[1]
x.toString
x=A.Mv(x)}return x},
gJK(){return $.e47()},
gk6(d){return this.a},
gTh(){return this.b},
gRv(){return this.c},
gSV(){return this.d},
gRB(){return this.e},
gJp(){return this.r},
gT5(){return this.w},
gRp(){return this.x},
gQ5(){return this.y},
gRE(){return this.z},
gQv(){return this.Q},
gRe(){return"categoria"},
gRw(){return this.at},
gTo(){return this.ax},
gHU(){return this.ay},
gRd(){return this.ch},
grD(){return this.CW},
gTv(){return this.cx},
gRA(){return this.cy},
gSl(){return C.dnB},
gIC(){return"con|en|de|del|desde|a|al|por|via|hacia|para|entre|y|no|todo|ambos|dos|,|\\.|!!?|@|^"},
gCY(){return"(?:el|la|los|las|mi|mis|una|nuestra)"},
gSm(){return this.fr},
gGE(){return"(?:revolut|bizum|n26|bbva|santander|caixabank|la caixa|caixa|sabadell|ing|openbank|bankinter|unicaja|abanca|kutxabank|ibercaja|imagin|evo|wise|vivid|bunq|klarna|apple pay|google pay|paypal|pay pal|efectivo|ahorros?|cuenta(?: [a-z]+)?|tarjeta(?: [a-z]+)?|hucha|nequi|daviplata|mercado pago|yape|plin)"},
gTd(){return this.fy},
gQZ(){return this.go},
gJP(){return this.id},
gQx(){return this.k1},
gJn(){return this.k2},
gRy(){return this.k3},
gwy(){return this.k4},
gIY(){return"Propina"},
gzB(){return this.p1},
gTx(){return this.p2},
gPP(){return this.p3},
gT4(){return this.p4},
gRs(){return this.R8},
gP_(){return this.RG},
gyS(){return"de|del|desde|desde el"},
gwz(){return"a|al|hacia|hasta|para"},
gz2(){return"en"},
gyh(){return this.x1},
gJJ(){return this.x2},
gS5(){return this.xr},
gIr(){return this.y1},
gRb(){return"(?:lo |la |los |las )?(?:fue|fueron|era|eran|es|son|ha sido|han sido|costo|costaron|salio|pague|he pagado|va|van|tambien|pon|cambia)"},
gz8(){return this.aH},
gjC(){return this.bg},
gp0(){return this.L},
gwD(){return this.ag},
gDO(){return this.a9},
gzD(){return this.an},
gIV(){return this.am},
gIL(){return"(?:(?:lo|la|el|los|las|del|de|en|al|mi|que) )*"},
gSE(){return this.aD},
gHl(){return this.aF},
gS3(){return this.aq},
gOV(){return this.au},
gCJ(){return this.aS},
gIF(){return this.be},
gud(d){return this.cH},
gDF(){return this.cU},
gRx(){return this.cB},
gRz(){return this.cF},
gTu(){return this.bf},
gSe(){return this.b0},
gSd(){return this.cL},
gK1(){return this.dr},
gOX(){return this.cM},
gTc(){return this.aY},
gIi(){return this.dz},
gI0(){return this.eo},
gQr(){return this.dU},
gJu(){return this.dM},
gQd(){return this.P},
gIv(){return this.dX},
gRD(){return this.O},
gRC(){return this.ae},
gSX(){return this.a_},
gD0(){return this.bx},
gSK(){return this.by},
gA_(){return this.cE},
gwc(){return this.cS},
gRq(){return this.ep},
gRc(){return this.fJ},
gDx(){return this.fR},
gCU(){return this.di},
gPl(){return this.dd},
gTt(){return this.f6},
gRo(){return this.hU},
gQa(){return this.hh}}
var z=a.updateTypes(["A<az>(cL,A<az>)","A<az>?(cL,A<az>)","t(az)","~(j,A<az>?(cL,A<az>))","A<az>(m,A<az>)","A<az>(ea,m,A<az>{start:Z?})","A<az>?(j,A<az>[m])","A<az>?(j?,j,A<az>)","A<az>?(az,Z?)","az?(m)","az(j,m)","t(j)","j(j)"])
A.cI3.prototype={
$1(d){var x=this.a
return E.e.a7(B.ek(B.C(x),B.H(x),B.a9(x),0,0,0,0,0).dn(B.ek(B.C(d),B.H(d),B.a9(d),0,0,0,0,0)).a,864e8)},
$S:91}
A.cIq.prototype={
$2(d,e){return B.d([G.eR(F.cj,G.fX(e),0,d,!1,"",!1,!1,!1,null,null,null,!1)],y.t)},
$S:z+4}
A.cIp.prototype={
$2(d,e){return this.a.bX(B.c("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cI4.prototype={
$2(d,e){return B.d([],y.t)},
$S:z+0}
A.cI5.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+0}
A.cI6.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+0}
A.cIh.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+0}
A.cIi.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cIj.prototype={
$2(d,e){return B.d([],y.t)},
$S:z+0}
A.cIk.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+0}
A.cIl.prototype={
$2(d,e){var x,w=this,v=d.b,u=v[1]
u.toString
x=B.b2(u,null)
if(x==null)x=1
v=v[2]
u=v
u.toString
if(E.c.ad(u,"mes")){v=w.c
return w.a.$2(w.b.$1(A.pY(B.C(v),B.H(v)-x,B.a9(v))),e)}v=v
v.toString
v=E.c.ad(v,"s")?x*7:x
return w.a.$2(v,e)},
$S:z+0}
A.cIm.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cIn.prototype={
$2(d,e){var x=d.b,w=x[1]
x=C.qN.h(0,w==null?x[2]:w)
x.toString
return this.a.$2(B.dE(this.b)-x+7,e)},
$S:z+0}
A.cIo.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+0}
A.cI7.prototype={
$2(d,e){var x,w=d.b,v=w[1]
w=C.qN.h(0,v==null?w[2]:v)
w.toString
x=E.e.S(w-B.dE(this.a),7)
w=x===0?-7:-x
return this.b.$2(w,e)},
$S:z+0}
A.cI8.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+0}
A.cI9.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+0}
A.cIa.prototype={
$2(d,e){var x,w,v=this,u=d.b,t=u[2]
t.toString
x=A.Mv(t)
if(x==null)return null
t=C.kT.h(0,u[3])
t.toString
u=u[4]
u=B.b2(u==null?"":u,null)
w=A.pY(u==null?B.C(v.a):u,t,x)
u=v.a
if(w.dN(u))w=A.pY(B.C(u)-1,t,x)
return v.b.$2(v.c.$1(w),e)},
$S:z+1}
A.cIb.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cIc.prototype={
$2(d,e){var x=this.c
return this.a.$2(this.b.$1(A.pY(B.C(x),B.H(x)-1,B.a9(x))),e)},
$S:z+0}
A.cId.prototype={
$2(d,e){var x,w,v,u,t=d.b,s=C.kT.h(0,t[2])
s.toString
x=this.a
w=s>B.H(x)?1:0
v=B.C(x)-w
t=t[1]
switch(t==null?null:t[0]){case"m":t=B.ak(v,s,15,0,0,0,0)
break
case"f":t=B.ak(v,s+1,0,0,0,0,0)
break
default:t=B.ak(v,s,1,0,0,0,0)
break}u=this.b.$1(t)
return u>=0&&u<92?this.c.$2(u,e):null},
$S:z+1}
A.cIe.prototype={
$2(d,e){var x=d.b,w=x[1]
w.toString
w=B.b2(w,null)
if(w==null)w=1
x=x[2]
x.toString
x=E.c.ad(x,"s")?7:1
return this.a.$2(-w*x,e)},
$S:z+0}
A.cIf.prototype={
$2(d,e){var x,w=C.qN.h(0,d.b[1])
w.toString
x=E.e.S(B.dE(this.a)-w,7)
w=x===0?7:x
return this.b.$2(w,e)},
$S:z+0}
A.cIg.prototype={
$2(d,e){var x,w,v,u=this,t=u.a,s=E.a.bn(t.a,E.a.gD(e))
if(s>0){x=B.c("^(?:borra|quita|elimina|cambia|corrige|anula|cancela|deja|son)$",!0,!1,!1)
t=t.a[s-1]
t=x.b.test(t.c)}else t=!1
if(t)return null
t=d.b[1]
t.toString
w=A.Mv(t)
if(w==null)return null
t=u.b
v=A.pY(B.C(t),B.H(t),w)
if(v.dN(t))v=A.pY(B.C(t),B.H(t)-1,w)
return u.c.$2(u.d.$1(v),e)},
$S:z+1}
A.cBO.prototype={
$4$start(d,e,f,g){var x=G.fX(f),w=g==null,v=w?this.a:g
return B.d([G.eR(F.dJ,x,0,0,!1,"",!1,!1,!1,null,null,new B.fd(d,e,v,null,!w),!1)],y.t)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+5}
A.cBJ.prototype={
$2(d,e){return this.a.bX(B.c("(?<![^ ])(?:"+d+")(?![^ ])",!0,!1,!1),e)},
$S:z+3}
A.cBF.prototype={
$3(d,e,f){var x=A.Mv(d)
return x==null?null:this.a.$4$start(E.aA,f,e,A.dmW(this.b,x))},
$2(d,e){return this.$3(d,e,1)},
$S:z+6}
A.cAh.prototype={
$2(d,e){return B.d([G.eR(F.dJ,G.fX(e),0,0,!1,"",!1,!0,!1,null,null,null,!1)],y.t)},
$S:z+0}
A.cAi.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cAj.prototype={
$2(d,e){var x=d.b,w=x[1]
if(w==null){x=x[2]
x.toString}else x=w
return this.a.$2(x,e)},
$S:z+1}
A.cAk.prototype={
$2(d,e){var x=d.b[1]
x.toString
return this.a.$2(x,e)},
$S:z+1}
A.cAm.prototype={
$2(d,e){return E.a.gD(e).c==="final"?null:this.a.$2("31",e)},
$S:z+1}
A.cAn.prototype={
$2(d,e){return this.a.$2("1",e)},
$S:z+1}
A.cAo.prototype={
$2(d,e){var x=d.b,w=x[2]
w.toString
x=x[1]
x.toString
return this.a.$3(w,e,B.ar(x,null))},
$S:z+1}
A.cC3.prototype={
$3(d,e,f){var x,w,v,u=C.kT.h(0,e)
u.toString
x=d==null?1:A.Mv(d)
if(x==null)return null
w=this.a
v=A.pY(B.C(w),u,x)
if(v.dA(w))v=A.pY(B.C(w)+1,u,x)
return this.b.$4$start(E.bu,1,f,v)},
$S:z+7}
A.cAp.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cAq.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cAr.prototype={
$2(d,e){var x=d.b,w=x[1]
x=x[2]
x.toString
return this.a.$3(w,x,e)},
$S:z+1}
A.cBY.prototype={
$1(d){var x=this.a,w=C.qN.h(0,d)
w.toString
return x.fl(B.cn(E.e.S(w-B.dE(x),7),0,0,0,0,0).a)},
$S:169}
A.cAs.prototype={
$2(d,e){var x=d.b,w=x[1]
w=B.b2(w==null?"":w,null)
if(w==null)w=1
x=x[2]
x.toString
return this.a.$4$start(E.aP,w,e,this.b.$1(x))},
$S:z+0}
A.cAt.prototype={
$2(d,e){var x,w,v,u=this,t=d.b,s=t[1]
s.toString
x=B.ar(s,null)
w=t[2]
A:{v="dias"===w
if(v&&x===15){t=u.a.$3(E.aP,2,e)
break A}if(v&&E.e.S(x,7)===0){t=u.a.$3(E.aP,E.e.a7(x,7),e)
break A}if(v){t=u.a.$3(E.ea,x,e)
break A}if("semanas"===w){t=u.a.$3(E.aP,x,e)
break A}if("meses"===w){t=u.a.$3(E.aA,x,e)
break A}t=u.a.$3(E.bu,x,e)
break A}return t},
$S:z+0}
A.cAu.prototype={
$2(d,e){return this.a.$2("(?:"+d+")",new A.cA2(this.b,e))},
$S:162}
A.cA2.prototype={
$2(d,e){var x=this.b
return this.a.$3(x.a,x.b,e)},
$S:z+0}
A.cAv.prototype={
$2(d,e){var x,w,v=d.b[1]
v.toString
x=A.Mv(v)
w=E.a.gD(e).y
if(x==null||w==null||w.e)return null
return this.a.$4$start(w.a,w.b,e,A.dmW(this.b,x))},
$S:z+1}
A.cAx.prototype={
$2(d,e){var x=B.r(e).i("k<1>"),w=B.y(new B.k(e,new A.cA0(),x),x.i("w.E"))
if(w.length===0)return B.d([E.a.gD(e)],y.t)
x=B.a2(new B.k(w,new A.cA1(),B.r(w).i("k<1>")))
return B.d([x==null?E.a.gD(w):x],y.t)},
$S:z+0}
A.cA0.prototype={
$1(d){return d.y!=null},
$S:z+2}
A.cA1.prototype={
$1(d){return d.y.e},
$S:z+2}
A.cAy.prototype={
$2(d,e){var x,w,v,u,t,s,r=this,q=E.a.gD(e).y
if(q==null)return null
x=d.b
w=x[3]
v=A.Mv(w==null?"":w)
if(v==null)v=q.e?B.a9(q.c):1
if(x[2]!=null){w=r.a
u=B.ak(B.C(w),B.H(w),B.a9(w)+1,0,0,0,0)}else if(x[6]!=null){w=r.a
u=A.pY(B.C(w),B.H(w)+1,v)}else{w=C.kT.h(0,x[4])
w.toString
t=x[5]
s=B.b2(t==null?"":t,null)
t=s==null
u=A.pY(t?B.C(r.a):s,w,v)
if(t&&u.dA(r.a))u=A.pY(B.C(r.a)+1,w,v)}w=B.y(r.b.$4$start(q.a,q.b,B.d([E.a.gD(e)],y.t),u),y.D)
E.a.A(w,E.a.b5(e,1,e.length-x[1].split(" ").length))
return w},
$S:z+1}
A.cBA.prototype={
$2(d,e){var x=d.y
if(x==null||e==null)return null
return B.d([G.eR(F.dJ,d.b,0,0,!1,"",!1,!1,!1,null,null,new B.fd(x.a,x.b,x.c,e,x.e),!1)],y.t)},
$S:z+8}
A.cAz.prototype={
$2(d,e){var x=E.a.gD(e),w=d.b[0]
w.toString
return this.a.$2(x,A.doo(E.c.aa(w,2),this.b))},
$S:z+1}
A.cAA.prototype={
$2(d,e){var x,w,v=d.b,u=v[1]
u.toString
x=B.ar(u,null)
u=E.a.gD(e).y
w=u==null?null:u.c
if(w==null)w=this.a
u=E.a.gD(e)
switch(v[2]){case"semanas":v=w.fl(B.cn(7*x-1,0,0,0,0,0).a)
break
case"anos":v=B.ak(B.C(w)+x,B.H(w),B.a9(w)-1,0,0,0,0)
break
default:v=B.ak(B.C(w),B.H(w)+x,B.a9(w)-1,0,0,0,0)
break}return this.b.$2(u,v)},
$S:z+1}
A.aLd.prototype={
$1(d){return d.h(0,1)==null?"desde":"desde el"},
$S:0}
A.aLe.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.aLf.prototype={
$1(d){return"no, "},
$S:0}
A.aLo.prototype={
$1(d){return"m\xf3vil nuevo"},
$S:0}
A.aLp.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aLq.prototype={
$1(d){return"a medias"},
$S:0}
A.aLr.prototype={
$1(d){return"no era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))},
$S:0}
A.aLs.prototype={
$1(d){return"mi parte "},
$S:0}
A.aLt.prototype={
$1(d){return"de eso "},
$S:0}
A.aLu.prototype={
$1(d){return"borra "+B.e(d.h(0,1))},
$S:0}
A.aLv.prototype={
$1(d){return"fueron "},
$S:0}
A.aLg.prototype={
$1(d){return"ponlo "},
$S:0}
A.aLh.prototype={
$1(d){return B.e(d.h(0,0))+","},
$S:0}
A.aLi.prototype={
$1(d){return"otra vez"},
$S:0}
A.aLj.prototype={
$1(d){return"menos "+B.e(d.h(0,1))},
$S:0}
A.aLk.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.aLl.prototype={
$1(d){var x=d.h(0,3)
x.toString
return x},
$S:0}
A.aLm.prototype={
$1(d){var x=d.h(0,2)
x.toString
return x},
$S:0}
A.aLn.prototype={
$1(d){var x,w=$.xs(),v=d.h(0,2)
v.toString
x=w.z
if(x.h(0,w.h5(v))!=null){v=d.h(0,3)
v.toString
v=x.h(0,w.h5(v))==null
w=v}else w=!0
if(w){w=d.h(0,0)
w.toString}else w=B.e(d.h(0,2))+" "+B.e(d.h(0,4))+", "+B.e(d.h(0,3))+" "+B.e(d.h(0,5))
return w},
$S:0}
A.cIs.prototype={
$1(d){return"menos "+B.e(d.h(0,1))},
$S:0}
A.cIt.prototype={
$1(d){var x=d.h(0,1)
return"borra "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.cIu.prototype={
$1(d){return"eran "+B.e(d.h(0,1))},
$S:0}
A.cIF.prototype={
$1(d){return"borra eso"},
$S:0}
A.cIQ.prototype={
$1(d){return""},
$S:0}
A.cJ0.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.mN(w)
x=d.h(0,2)
x.toString
x=E.h.aw(w*(100+B.ar(x,null))/100,2)
return B.E(x,".",",")+" euros"},
$S:0}
A.cJb.prototype={
$1(d){return B.e(d.h(0,2))+" euros"},
$S:0}
A.cJg.prototype={
$1(d){var x,w=d.h(0,3)
w.toString
x=d.h(0,1)
x.toString
return A.a3d(d,w,x," "+B.e(d.h(0,2)))},
$S:0}
A.cJh.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=E.c.bZ(w,B.c("[\\s,]+",!0,!1,!1))
x=new B.k(w,new A.cIr(),B.r(w).i("k<1>")).gC(0)
w=d.h(0,2)
w.toString
if(E.c.j(w,B.c("\\d",!0,!1,!1))){w=d.h(0,0)
w.toString}else{w=d.h(0,1)
w.toString
w=E.h.aw(A.mN(w)/(x+1),2)
w=B.E(w,".",",")+" euros"}return w},
$S:0}
A.cIr.prototype={
$1(d){return d.length>1&&!C.f0R.j(0,d)},
$S:3}
A.cJi.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
x.toString
return A.a3d(d,w,x,"")},
$S:0}
A.cJj.prototype={
$1(d){return"por "+B.e(d.h(0,2))},
$S:0}
A.cIv.prototype={
$1(d){return""},
$S:0}
A.cIw.prototype={
$1(d){return"eran "+B.e(d.h(0,1))},
$S:0}
A.cIx.prototype={
$1(d){return"menos "+B.e(d.h(0,1))},
$S:0}
A.cIy.prototype={
$1(d){var x=d.h(0,1)
return"borra "+(x==null?"el "+B.e(d.h(0,2)):x)},
$S:0}
A.cIz.prototype={
$1(d){var x,w
if(d.h(0,4)==null)x=d.h(0,5)
else{x=d.h(0,5)
x.toString
x=A.mN(x)
w=d.h(0,2)
w.toString
w=E.h.aw(x*A.d5N(w),2)
x=B.E(w,".",",")+" euros"}return"no, "+B.e(x)},
$S:0}
A.cIA.prototype={
$1(d){var x,w,v=d.h(0,1)
v.toString
x=d.h(0,3)
if(x==null)x=d.h(0,4)
x.toString
w=d.h(0,2)
w.toString
return A.a3d(d,v,x,w)},
$S:0}
A.cIB.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.mN(w)
x=d.h(0,2)
x.toString
x=E.h.aw(w*(100-B.ar(x,null))/100,2)
return B.E(x,".",",")+" euros"},
$S:0}
A.cIC.prototype={
$1(d){var x,w=d.h(0,1)
if(w==null)w=d.h(0,3)
w.toString
x=d.h(0,2)
if(x==null)x=d.h(0,4)
x.toString
return A.a3d(d,w,x,"")},
$S:0}
A.cID.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.mN(w)
x=d.h(0,1)
x.toString
if(w>A.mN(x))w=B.e(d.h(0,2))+" euros"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cIE.prototype={
$1(d){return B.e(d.h(0,2))+" euros"},
$S:0}
A.cIG.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
w=A.mN(w)
x=d.h(0,1)
x.toString
if(w<A.mN(x))w=B.e(d.h(0,2))+" euros"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cIH.prototype={
$1(d){var x,w=d.h(0,1),v=d.h(0,3),u=d.h(0,4)
u.toString
u=A.mN(u)
x=d.h(0,2)
x.toString
x=E.h.aw(u/A.d5N(x),2)
return B.e(w)+" "+B.e(v)+" "+(B.E(x,".",",")+" euros")},
$S:0}
A.cII.prototype={
$1(d){return"a medias"},
$S:0}
A.cIJ.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.mN(w)
x=d.h(0,2)
x.toString
if(w<A.mN(x))w=B.e(d.h(0,1))+" euros"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cIK.prototype={
$1(d){var x,w,v=d.h(0,1)
v.toString
v=A.mN(v)
x=d.h(0,3)
x.toString
x=A.mN(x)
w=!1
if(x>=v*0.1)if(x<=v*0.8){v=$.dVO()
x=d.h(0,0)
x.toString
if(!v.b.test(x)){v=$.dVU()
x=E.c.R(d.gR0(),0,d.giQ())
v=!v.b.test(x)}else v=w}else v=w
else v=w
if(v){v=d.h(0,1)
v.toString
x=d.h(0,3)
x.toString
w=d.h(0,2)
w.toString
w=A.a3d(d,v,x,w)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cIL.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
x=d.h(0,2)
x.toString
return A.a3d(d,w,x,"")},
$S:0}
A.cIM.prototype={
$1(d){return" a medias"},
$S:0}
A.cIN.prototype={
$1(d){var x=d.h(0,2)
x.toString
if(E.a.u(E.c.bZ(E.c.X(x),B.c("\\s+",!0,!1,!1)),A.eq2())){x=d.h(0,0)
x.toString}else x=B.e(d.h(0,3))+" euros"+B.e(d.h(0,2))
return x},
$S:0}
A.cIO.prototype={
$1(d){var x,w=d.h(0,1)
w.toString
w=A.mN(w)
x=d.h(0,2)
x.toString
x=E.h.aw(w/A.d5N(x),2)
return B.E(x,".",",")+" euros"},
$S:0}
A.cIP.prototype={
$1(d){var x,w=d.h(0,2)
w.toString
x=$.xs()
if(x.z.h(0,x.h5(w))!=null)w=B.e(d.h(0,1))+" euros de eso eran "+B.e(d.h(0,2))
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cIR.prototype={
$1(d){var x=d.h(0,1)
return"menos "+B.e(x==null?d.h(0,2):x)},
$S:0}
A.cIS.prototype={
$1(d){return"eran "},
$S:0}
A.cIT.prototype={
$1(d){return"borra eso"},
$S:0}
A.cIU.prototype={
$1(d){return"borra "+B.e(d.h(0,1))},
$S:0}
A.cIV.prototype={
$1(d){return"borra "+B.e(d.h(0,1))},
$S:0}
A.cIW.prototype={
$1(d){return"borra eso"},
$S:0}
A.cIX.prototype={
$1(d){return"menos "+B.e(d.h(0,1))},
$S:0}
A.cIY.prototype={
$1(d){var x=d.h(0,1)
return"eran "+B.e(x==null?d.h(0,3):x)},
$S:0}
A.cIZ.prototype={
$1(d){return"eran "+B.e(d.h(0,1))},
$S:0}
A.cJ_.prototype={
$1(d){return"no, "+B.e(d.h(0,1))},
$S:0}
A.cJ1.prototype={
$1(d){var x=d.h(0,2),w=d.h(0,3),v=d.h(0,1).toLowerCase()==="sube"?"m\xe1s":"menos"
return B.e(x)+" "+B.e(w)+" euros "+v},
$S:0}
A.cJ2.prototype={
$1(d){return"borra todo"},
$S:0}
A.cJ3.prototype={
$1(d){var x=d.h(0,1)
if(x==null)x=d.h(0,2)
return"otra vez "+(x==null?"":x)},
$S:0}
A.cJ4.prototype={
$1(d){return"cada mes "},
$S:0}
A.cJ5.prototype={
$1(d){return"borra "+B.e(d.h(0,1))},
$S:0}
A.cJ6.prototype={
$1(d){return"borra eso"},
$S:0}
A.cJ7.prototype={
$1(d){return"otra vez "},
$S:0}
A.cJ8.prototype={
$1(d){return"otra vez por "+B.e(d.h(0,1))},
$S:0}
A.cJ9.prototype={
$1(d){var x,w=d.h(0,3)
w.toString
x=$.xs()
if(x.z.h(0,x.h5(w))!=null)w="lo de "+B.e(d.h(0,3))+" "+B.e(d.h(0,1))+" euros m\xe1s"
else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.cJa.prototype={
$1(d){return"dividido entre "+B.e(d.h(0,1))},
$S:0}
A.cJc.prototype={
$1(d){var x,w,v=d.h(0,1)
v.toString
x=$.xs()
w=x.z
if(w.h(0,x.h5(v))!=null){v=d.h(0,2)
v.toString
v=w.h(0,x.h5(v))!=null}else v=!1
if(v)v="no era "+B.e(d.h(0,1))+", era "+B.e(d.h(0,2))
else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.cJd.prototype={
$1(d){return""},
$S:0}
A.cJe.prototype={
$1(d){return"me ha dado "},
$S:0}
A.cJf.prototype={
$1(d){return" "},
$S:0}
A.cJk.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=B.E(w,d,e)},
$S:191}
A.cEV.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:39}
A.cF3.prototype={
$1(d){var x,w=!1
if(d>=0){x=this.a
if(d<x.length){w=x[d]
w=w.a===F.U&&w.e!=null}}return w?this.a[d]:null},
$S:z+9}
A.cEZ.prototype={
$2(d,e){return G.eR(F.U,d,e,0,!1,"",!0,!1,!1,null,null,null,!0)},
$S:z+10};(function installTearOffs(){var x=a._static_1
x(A,"eq2","ell",11)
x(A,"eq3","eq0",12)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.j3,[A.cI3,A.cIb,A.cBO,A.cBF,A.cC3,A.cBY,A.cA0,A.cA1,A.aLd,A.aLe,A.aLf,A.aLo,A.aLp,A.aLq,A.aLr,A.aLs,A.aLt,A.aLu,A.aLv,A.aLg,A.aLh,A.aLi,A.aLj,A.aLk,A.aLl,A.aLm,A.aLn,A.cIs,A.cIt,A.cIu,A.cIF,A.cIQ,A.cJ0,A.cJb,A.cJg,A.cJh,A.cIr,A.cJi,A.cJj,A.cIv,A.cIw,A.cIx,A.cIy,A.cIz,A.cIA,A.cIB,A.cIC,A.cID,A.cIE,A.cIG,A.cIH,A.cII,A.cIJ,A.cIK,A.cIL,A.cIM,A.cIN,A.cIO,A.cIP,A.cIR,A.cIS,A.cIT,A.cIU,A.cIV,A.cIW,A.cIX,A.cIY,A.cIZ,A.cJ_,A.cJ1,A.cJ2,A.cJ3,A.cJ4,A.cJ5,A.cJ6,A.cJ7,A.cJ8,A.cJ9,A.cJa,A.cJc,A.cJd,A.cJe,A.cJf,A.cEV,A.cF3])
x(B.lu,[A.cIq,A.cIp,A.cI4,A.cI5,A.cI6,A.cIh,A.cIi,A.cIj,A.cIk,A.cIl,A.cIm,A.cIn,A.cIo,A.cI7,A.cI8,A.cI9,A.cIa,A.cIc,A.cId,A.cIe,A.cIf,A.cIg,A.cBJ,A.cAh,A.cAi,A.cAj,A.cAk,A.cAm,A.cAn,A.cAo,A.cAp,A.cAq,A.cAr,A.cAs,A.cAt,A.cAu,A.cA2,A.cAv,A.cAx,A.cAy,A.cBA,A.cAz,A.cAA,A.cJk,A.cEZ])
w(A.a90,D.re)})()
B.uG(b.typeUniverse,JSON.parse('{"a90":{"re":[]}}'))
var y=(function rtii(){var x=B.a3
return{w:x("Y<j,j>"),I:x("Y<j,m>"),X:x("G<d_>"),s:x("G<j>"),t:x("G<az>"),a:x("+(d_,j(e0))"),g:x("d_"),F:x("cL"),N:x("j"),D:x("az"),i:x("kG")}})();(function constants(){var x=a.makeConstList
C.eMu=new B.b(F.cV,"mi parte del?(?= )")
C.eHL=new B.b(F.cV,"la cuenta(?! (?:del agua|de la luz|del gas|del banco|corriente))(?: (?:fue|eran|era|son|de|en)(?= )| del)?")
C.eoV=new B.b(F.cV,"(?:tras|despu\xe9s de) (?:(?:el|un) )?descuento de {s}")
C.eQE=new B.b(F.dF,"(?:(?:y|al final|pero|con|ya|ahora) )*(?:con el descuento|con la rebaja|al final|se qued\xf3 en|se me qued\xf3 en|me lo dejaron en|me los dejaron en)(?: (?:fueron|son|pagu\xe9|por|en))? {s}")
C.eHg=new B.b(F.dF,"(?:y |al final )?(?:pagu\xe9|he pagado|me cost\xf3|se qued\xf3 en) (?:solo )?{s}(?=$)(?<=(?:%|por ciento|descuento|rebaja)[^\\d]*\\d[\\d.,]*(?: ?(?:\u20ac|euros?))?)")
C.eiL=new B.b(F.ew,"(?:(?:y|con|ten\xeda|ten\xedan|hab\xeda|menos|me|hicieron|hizo|han|hecho|daban|dieron|era|estaban?|al|a|rebajad[oa]s?|la tarjeta(?: [a-z\xe0-\xff]+)?|descuento|del|de|un|el) )*{p} ?(?:%|por ciento)(?: (?:de descuento|de rebaja|menos|rebajad[oa]))?(?! de (?:propina|iva|probabilidad|posibilidad|bater\xeda|probabilidades))")
C.eEH=new B.b(F.m8,"(?:(?:y|m\xe1s|con|dej\xe9|dejamos|un|el) )*{p} ?(?:%|por ciento) de propina")
C.e78=new B.b(F.h8,"(?:(?:y|con|us\xe9|usando|ten\xeda|menos|un|el|unos|me|hicieron|hizo|quitaron) )+(?:(?:vale|cup\xf3n|bono|descuento|tarjeta regalo)(?: de)? {s}|{s} (?:de|del|con el|con un) (?:descuento|vale|cup\xf3n|bono|rebaja))")
C.ekb=new B.b(F.kf,"(?:pero |que )?(?:(?:antes|normalmente|originalmente|en vez de|de normal) )+(?:(?:costaban?|val\xedan?|estaban?|eran?|a) )*{s}")
C.e8m=new B.b(F.h9,"(?:y )?(?:la )?propina (?:fue|fueron|eran|era|son)(?: de)? {s}")
C.eD_=new B.b(F.h9,"(?:(?:y|m\xe1s|dej\xe9|dejamos|le|he|hemos|dejado|con|di) )*{s} (?:de|para la|por el) (?:propina|env\xedo|gastos de env\xedo)")
C.eqx=new B.b(F.cU,"(?:(?:y|pero|luego) )*(?<g>(?:mi )?[a-z\xe0-\xff]+ y (?:mi )?(?!yo)[a-z\xe0-\xff]+) (?:me )?(?:dan|dieron|deben|devuelven|devolvieron|pagan|pagaron|pusieron|han dado|han pagado) {s} cada (?:uno|una)")
C.eaa=new B.b(F.cU,"(?:(?:y|pero|luego) )*(?:mis |los |las )?{n} (?:amig[oa]s|colegas|compa\xf1er[oa]s|herman[oa]s|prim[oa]s) (?:me )?(?:dieron|pagaron|pusieron|devolvieron|dan|deben|han dado) {s} cada (?:uno|una)")
C.ezD=new B.b(F.iX,"(?:y )?(?:me (?:dieron|devolvieron|devolvi\xf3|dio|han devuelto|han dado|sobraron) {s}(?: de (?:vuelta|cambio))?(?! (?:por|para) )|{s} de (?:vuelta|cambio))")
C.eG8=new B.b(F.ex,"(?:y )?(?:pagu\xe9|he pagado|pagado|pagando) con (?:(?:un billete|uno) de )?{s}(?= ?$)")
C.eKZ=new B.b(F.ex,"(?:y )?(?:pagu\xe9|di|le di|he pagado|pagado|pagando) (?:con )?(?:(?:un billete|uno) de )?{s}(?= ?,|(?: en (?:el|la) [a-z\xe0-\xff]+)? ?,)")
C.eLR=new B.b(F.cV,"(?:y )?cada (?:uno|cual) (?:pag\xf3|paga|puso) (?:lo suyo|la suya|el suyo|su parte)(?=.*\\d)")
C.eoq=new B.b(F.cF,"(?:(?:y|pero|a m\xed|yo|solo|de (?:eso|esos)|ah\xed) )*(?:pago yo(?: solo)?|pagu\xe9 yo solo|me (?:tocan?|tocaron|toc\xf3)(?: pagar| poner)?|tocamos a|salimos a|mi parte(?: (?:es|era|son|fueron|eran))?|pagu\xe9 solo|solo pagu\xe9|yo pagu\xe9|yo puse|yo pago|yo pongo) {s}(?: (?:cada uno|por cabeza|por persona))?(?: de(?= (?:los|las) ))?")
C.enR=new B.b(F.cF,"(?:y )?cada uno (?:pag\xf3 |paga |puso )?{s}")
C.ezt=new B.b(F.cF,"(?:a )?{s} (?:por cabeza|por persona|cada uno|son m\xedos|es m\xedo)")
C.eKi=new B.b(F.h7,"(?:(?:y|pero|yo|solo|mi parte|es|era|pago|pagu\xe9|invit\xe9|pongo|puse|a) )*{f} (?:es m\xedo|es m\xeda|era m\xedo|me toca)")
C.eHh=new B.b(F.iW,"(?:y |pero )?{who} (?:me )?(?:paga|pagan|pag\xf3|pagaron|pone|ponen|puso|pusieron|cubre|devuelve|debe|deb\xeda|ha pagado|ha puesto) {f}")
C.emA=new B.b(F.h7,"(?:(?:y|pero|yo|solo|mi parte|es|era|pago|pagu\xe9|invit\xe9|pongo|puse|a) )*{f}(?: de(?= (?:una?|el|la|los|las) )| del)?(?! (?:kilo|litro|hora|de hora|precio))")
C.eqp=new B.b(F.cU,"(?:(?:y|pero|luego) )*(?:{who} (?:me )?(?:paga|pagan|pag\xf3|pagaron|pone|ponen|puso|pusieron|cubre|cubri\xf3|devuelven?|devolvi\xf3|deben?|dio|dieron|pas\xf3|ha pagado|ha puesto|ha dado|ha pasado|reembolsa) {s}|{s} (?:me )?l[oa]s (?:paga|pone|devuelve|debe|pag\xf3|puso|cubre) {who}|{s} (?:son|eran|fueron) (?:de|para) (?!m\xed)(?<p>{who})(?= ?,|$)|menos {s} (?:que )?(?:pone|paga|cubre|puso|pag\xf3) {who})(?: (?:de (?:eso|ah\xed)|por (?:la|el|las|los)(?= )))?")
C.eOZ=new B.b(F.ee,"(?:y )?con (?:(?:mis|otros|otras|unos) )?{n} (?:amig[oa]s|colegas|compa\xf1er[oa]s|personas m\xe1s|m\xe1s)")
C.enV=new B.b(F.ha,"(?:(?:y|lo|la|los|las|hay que|a) )*(?:(?:dividi(?:mos|r|d[oa]s?)|reparti(?:mos|r|d[oa]s?)|comparti(?:mos|r|d[oa]s?)|pagamos|pagado|partimos|partid[oa]) )?(?:a (?:medias|partes iguales|pachas) )?entre (?:(?:los|las|nosotros) )?{n}(?: (?:partes|personas|amig[oa]s))?")
C.eko=new B.b(F.ey,"para {n}(?= \\d)")
C.eNJ=new B.b(F.ey,"(?<=(?:comimos|cenamos|cenar|comer|cenado|comido) ){n}(?: personas)?(?= ?,|$| \\d)|(?:y )?(?:\xe9ramos|somos|fuimos|\xedbamos|est\xe1bamos) {n}(?: personas)?|(?<!para ){n} personas")
C.ea3=new B.b(F.ez,"(?:(?:y|lo|la|los|las|pagamos|pagado|va|vamos|fuimos|todo) )*(?:a (?:medias|partes iguales|pachas|escote)|cada (?:uno|cual) lo (?:nuestro|suyo)|{who} (?:me )?(?:pag\xf3|paga|devolvi\xf3|devuelve|puso|ha pagado) su parte|dividimos|repartimos|compartimos|partimos|compartid[oa]s?|dividid[oa]s?|cada (?:un[oa]|cual) su parte)(?: entre todos)?")
C.ec6=new B.b(F.ee,"(?:con|entre) (?!(?:tarjeta|efectivo|el|la|un|una|los|las|bizum|paypal) ?)(?:mi )?[a-z\xe0-\xff]+(?:, ?(?:mi )?[a-z\xe0-\xff]+)*(?: y (?!yo)(?:mi )?[a-z\xe0-\xff]+)?")
C.ebm=new B.b(F.ez,"entre(?= (?:mi )?[a-z\xe0-\xff]+(?:, ?(?:mi )?[a-z\xe0-\xff]+)* y yo)")
C.exX=new B.b(F.ee,"(?:mi )?[a-z\xe0-\xff]+(?:, ?(?:mi )?[a-z\xe0-\xff]+)*(?= y yo)")
C.eDW=new B.b(F.iY,"(?:que )?(?:costaban?|val\xedan?|marcaba)(?: (?:a|en))?(?= {s})")
C.cMi=x([C.eMu,C.eHL,C.eoV,C.eQE,C.eHg,C.eiL,C.eEH,C.e78,C.ekb,C.e8m,C.eD_,C.eqx,C.eaa,C.ezD,C.eG8,C.eKZ,C.eLR,C.eoq,C.enR,C.ezt,C.eKi,C.eHh,C.emA,C.eqp,C.eOZ,C.enV,C.eko,C.eNJ,C.ea3,C.ec6,C.ebm,C.exX,C.eDW],B.a3("G<+(h1,j)>"))
C.d3r=x(["","","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez"],y.s)
C.eXh=new B.al(["food","Supermercado",35,"supermercado, super, alimentaci\xf3n, comida, compra, la compra, mercado, despensa, v\xedveres, mandado, abarrotes"])
C.eUi=new B.al(["eat","Restaurantes",16,"restaurantes, restaurante, comer fuera, bares, bares y restaurantes, cafeter\xedas, salir a comer, comidas, caf\xe9s"])
C.eUw=new B.al(["care","Droguer\xeda",14,"droguer\xeda, higiene, belleza, cosm\xe9tica, cuidado personal, perfumer\xeda, aseo"])
C.eUL=new B.al(["hair","Peluquer\xeda",25,"peluquer\xeda, barber\xeda, pelo"])
C.eW9=new B.al(["clothes","Ropa",45,"ropa, moda, vestimenta, prendas"])
C.eU6=new B.al(["shoes","Zapatos",65,"zapatos, calzado, zapatillas"])
C.eWz=new B.al(["jewelry","Joyer\xeda",60,"joyer\xeda, joyas, accesorios, complementos"])
C.eWx=new B.al(["tech","Tecnolog\xeda",60,"tecnolog\xeda, electr\xf3nica, inform\xe1tica, ordenador, computadora, t\xe9cnica"])
C.eWd=new B.al(["phone","M\xf3vil",20,"m\xf3vil, celular, tel\xe9fono, telefon\xeda"])
C.eTM=new B.al(["photo","Fotograf\xeda",80,"fotograf\xeda, fotos, c\xe1mara"])
C.eUX=new B.al(["gaming","Videojuegos",45,"videojuegos, juegos, gaming"])
C.eVj=new B.al(["office","Oficina",15,"oficina, trabajo, papeler\xeda"])
C.eTQ=new B.al(["school","Estudios",30,"estudios, colegio, cole, escuela, universidad, uni, educaci\xf3n, formaci\xf3n, cursos"])
C.eVX=new B.al(["books","Libros",15,"libros, lectura"])
C.eV1=new B.al(["home","Hogar",18,"hogar, casa, limpieza, menaje"])
C.eWk=new B.al(["kitchen","Cocina",30,"cocina"])
C.eWo=new B.al(["decor","Decoraci\xf3n",35,"decoraci\xf3n, deco"])
C.eU8=new B.al(["furniture","Muebles",70,"muebles, mobiliario, decoraci\xf3n"])
C.eVd=new B.al(["tools","Bricolaje",25,"bricolaje, herramientas, ferreter\xeda, reformas, obras, reparaciones"])
C.eTx=new B.al(["garden","Jard\xedn",25,"jard\xedn, jardiner\xeda, plantas"])
C.eX9=new B.al(["crafts","Manualidades",15,"manualidades, costura"])
C.eWR=new B.al(["hobby","Aficiones",30,"aficiones, afici\xf3n, hobbies"])
C.eU0=new B.al(["fun","Ocio",25,"ocio, diversi\xf3n, entretenimiento, tiempo libre, salir, salidas, planes"])
C.eVL=new B.al(["party","Fiesta",30,"fiesta, fiestas, copas, celebraciones"])
C.eV9=new B.al(["sport","Deporte",35,"deporte, deportes, gimnasio, gym, fitness"])
C.eUj=new B.al(["outdoor","Aire libre",50,"aire libre, camping, monta\xf1a"])
C.eTu=new B.al(["bike","Bici",40,"bici, bicicleta, ciclismo"])
C.eWb=new B.al(["fuel","Gasolina",50,"gasolina, combustible, repostar, nafta"])
C.eUa=new B.al(["parking","Parking",5,"parking, aparcamiento, estacionamiento"])
C.eTB=new B.al(["car","Coche",80,"coche, carro, auto, veh\xedculo, moto"])
C.eUv=new B.al(["transit","Transporte",12,"transporte, transportes, transporte p\xfablico, movilidad, desplazamientos, taxis"])
C.eX_=new B.al(["travel","Viajes",180,"viajes, viaje, vacaciones"])
C.eWZ=new B.al(["kids","Ni\xf1os",25,"ni\xf1os, ni\xf1o, ni\xf1a, hijos, hijo, hija, beb\xe9, peques, familia, cr\xedos"])
C.eWX=new B.al(["toys","Juguetes",20,"juguetes"])
C.eVW=new B.al(["pets","Mascotas",30,"mascotas, mascota, animales"])
C.eUU=new B.al(["health","Salud",22,"salud, farmacia, m\xe9dico, m\xe9dicos, sanidad, medicinas"])
C.eUR=new B.al(["subs","Suscripciones",13,"suscripciones, suscripci\xf3n, abonos"])
C.eWp=new B.al(["gifts","Regalos",30,"regalos, regalo, donaciones, detalles"])
C.eVv=new B.al(["smoke","Tabaco",6,"tabaco, fumar, cigarrillos"])
C.eTw=new B.al(["power","Luz",70,"luz, electricidad, energ\xeda, gas, luz y gas"])
C.eWF=new B.al(["housing","Vivienda",300,"vivienda, alquiler, piso, hipoteca, casa, renta, facturas, recibos, gastos fijos"])
C.eWA=new B.al(["savings","Ahorro",100,"ahorro, ahorros, inversi\xf3n, inversiones"])
C.eV7=new B.al(["income","Sueldo",1800,"sueldo, n\xf3mina, salario, ingresos, paga"])
C.eUb=new B.al(["post","Correos",8,"correos, env\xedos"])
C.eU3=new B.al(["gov","Impuestos",40,"impuestos, tasas, tr\xe1mites, gestiones, multas"])
C.djg=x([C.eXh,C.eUi,C.eUw,C.eUL,C.eW9,C.eU6,C.eWz,C.eWx,C.eWd,C.eTM,I.a2A,C.eUX,C.eVj,C.eTQ,C.eVX,C.eV1,C.eWk,C.eWo,C.eU8,C.eVd,C.eTx,C.eX9,C.eWR,C.eU0,C.eVL,C.eV9,C.eUj,C.eTu,C.eWb,C.eUa,C.eTB,C.eUv,C.eX_,C.eWZ,C.eWX,C.eVW,C.eUU,C.eUR,C.eWp,C.eVv,C.eTw,C.eWF,I.a2z,C.eWA,C.eV7,C.eUb,C.eU3],B.a3("G<+(j,j,u,j)>"))
C.dDk=x(["konto","giro","banco","cuenta","account","bank","checking"],y.s)
C.cNM=x(["cuenta corriente","cuenta del banco","cuenta bancaria","cuenta","banco","cuenta nomina","cuenta principal","tarjeta de debito","tarjeta","cta"],y.s)
C.e2F=new D.h3("main","account_balance_rounded",C.dDk,C.cNM)
C.cJG=x(["bargeld","bar","efectivo","cash","metalico","cartera"],y.s)
C.cTQ=x(["efectivo","metalico","cash","cartera","dinero en efectivo","dinero en mano","monedero"],y.s)
C.e2K=new D.h3("cash","mdi_cash",C.cJG,C.cTQ)
C.cOu=x(["tagesgeld","spar","ahorro","saving","hucha","colchon"],y.s)
C.dLX=x(["cuenta de ahorro","cuenta de ahorros","cuenta ahorro","cuenta remunerada","ahorros","ahorro","hucha"],y.s)
C.e2J=new D.h3("savings","",C.cOu,C.dLX)
C.d4S=x(["paypal","pay pal","cuenta de paypal","cuenta paypal"],y.s)
C.e2V=new D.h3("paypal","",M.mC,C.d4S)
C.cB_=x(["tarjeta de credito","credito","visa","mastercard"],y.s)
C.e2P=new D.h3("credit","",I.O6,C.cB_)
C.dxf=x(["depot","broker","acciones","inversion","bolsa","aktien","etf"],y.s)
C.d4D=x(["broker","cuenta de valores","inversiones","bolsa","depot"],y.s)
C.e2T=new D.h3("stocks","",C.dxf,C.d4D)
C.dnB=x([C.e2F,C.e2K,C.e2J,C.e2V,C.e2P,C.e2T],B.a3("G<h3>"))
C.dTu={"la mitad":0,mitad:1,"un tercio":2,"la tercera parte":3,"la cuarta parte":4,"dos tercios":5,"un cuarto":6}
C.dNU=new B.Y(C.dTu,[2,2,3,3,4,1.5,4],B.a3("Y<j,eu>"))
C.dTm={cero:0,uno:1,un:2,una:3,dos:4,tres:5,cuatro:6,cinco:7,seis:8,siete:9,ocho:10,nueve:11,diez:12,once:13,doce:14,trece:15,catorce:16,quince:17,dieciseis:18,diecisiete:19,dieciocho:20,diecinueve:21,veinte:22,veintiun:23,veintiuno:24,veintiuna:25,veintidos:26,veintitres:27,veinticuatro:28,veinticinco:29,veintiseis:30,veintisiete:31,veintiocho:32,veintinueve:33}
C.Xy=new B.Y(C.dTm,[0,1,1,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,21,21,22,23,24,25,26,27,28,29],y.I)
C.e_4={dos:0,tres:1,cuatro:2,cinco:3,seis:4,siete:5,ocho:6,nueve:7,diez:8}
C.dO3=new B.Y(C.e_4,[2,3,4,5,6,7,8,9,10],y.I)
C.dZY={"(?:five|5)\\s+guys":0,"(?:7|seven|siete)[\\s-]*(?:11|eleven|once)":1,"trading\\s+212":2,"(?:100|cien)\\s+montaditos":3,"(?:office|microsoft)\\s+365":4,"(?:compr\xe9|comprado|en|al)\\s+(?:el\\s+)?d[i\xed]a(?=\\s+(?:\\d+[.,]\\d|por\\s+\\d|y\\s)|\\s*$)":5,"(?:en|al)\\s+(?:el\\s+)?Dia(?=\\W|$)(?!\\s+\\d{1,2}\\s+de)":6,"tarjeta\\s+d1|(?:en|del|al)\\s+(?:el\\s+)?d1":7,"(?:la|una|d\xe9cimos? de(?: la)?)\\s+ONCE":8,"(?:en|de|por|era)\\s+mango(?=\\W|$)(?!\\s+\\d+\\s+kilo)":9,"(?:en|de)\\s+casa(?=\\s+\\d+[.,]\\d)":10,"m\xe1s\\s+o\\s+menos|o\\s+as\xed|y\\s+pico|y\\s+algo":11,"tres?\\s+cuartos\\s+de\\s+kilo|(?:un\\s+)?(?:cuarto|medio)\\s+(?:de\\s+)?kilo\\s+de":12,"(?:un\\s+)?par\\s+de\\s+(?=euros|pavos)":13,"(?:un\\s+)?par\\s+de":14,"medio\\s+euro":15,"pienso\\s+que":16,"al\\s+(?:cincuenta|50)\\s+por\\s+ciento":17,"(?:un|unos|el|al)\\s+\\S+\\s+por\\s+ciento(?:\\s+de\\s+descuento)?":18,"todos\\s+los\\s+santos":19}
C.dOq=new B.Y(C.dZY,["Five_Guys","Seven Eleven","Trading_212","100_Montaditos","suscripci\xf3n","en Dia_Super","en Dia_Super","en D1_Super","Once_loter\xeda","en Mango_Shop","en casa"," "," ","2 ","2","50 c\xe9ntimos"," ","a medias"," ","todos_santos"],y.w)
C.dVs={cien:0,ciento:1,doscientos:2,trescientos:3,cuatrocientos:4,quinientos:5,seiscientos:6,setecientos:7,ochocientos:8,novecientos:9,doscientas:10,trescientas:11,cuatrocientas:12,quinientas:13,seiscientas:14,setecientas:15,ochocientas:16,novecientas:17}
C.dOr=new B.Y(C.dVs,[100,100,200,300,400,500,600,700,800,900,200,300,400,500,600,700,800,900],y.I)
C.e_C={"pap\xe1":0,"pap\xe1s":1,"t\xe9":2,"t\xe9s":3}
C.dOG=new B.Y(C.e_C,["papa_","papas_","teh","tehs"],y.w)
C.dTz={"primer[oa]?":0,"segund[oa]":1,"tercer[oa]?":2,"cuart[oa]":3,"ultim[oa]":4,"anterior|penultim[oa]|otr[oa]|de antes":5,"del medio|de en medio|del centro":6,"mas (?:car[oa]|grande|alt[oa])":7,"mas (?:barat[oa]|pequen[oa]|baj[oa])":8}
C.dQI=new B.Y(C.dTz,[F.tk,F.tl,F.tm,F.tn,F.to,F.lq,F.tp,F.tq,F.tr],B.a3("Y<j,kG>"))
C.dTC={treinta:0,cuarenta:1,cincuenta:2,sesenta:3,setenta:4,ochenta:5,noventa:6}
C.dQT=new B.Y(C.dTC,[30,40,50,60,70,80,90],y.I)
C.dUz={enero:0,febrero:1,marzo:2,abril:3,mayo:4,junio:5,julio:6,agosto:7,septiembre:8,setiembre:9,octubre:10,noviembre:11,diciembre:12}
C.kT=new B.Y(C.dUz,[1,2,3,4,5,6,7,8,9,9,10,11,12],y.I)
C.e_5={lunes:0,martes:1,miercoles:2,jueves:3,viernes:4,sabado:5,domingo:6,sabados:7,domingos:8}
C.qN=new B.Y(C.e_5,[1,2,3,4,5,6,7,6,7],y.I)
C.dVR={"cada trimestre|trimestral(?:mente)?|(?:al|por) trimestre":0,"cada semestre|semestral(?:mente)?|cada medio ano|(?:2|dos) veces al ano":1,"quincenal(?:mente)?|cada quincena":2,"bimestral(?:mente)?":3,"(?:(?:de |en )?cada mes|(?:de )?todos los meses|mensual(?:mente|es)?|(?:al|del|por) mes|de mes)":4,"cada semana|todas las semanas|semanalmente|(?:a la|por) semana":5,"cada dia|todos los dias|diariamente|(?:al|por) dia":6,"(?:cada ano|todos los anos|anual(?:mente|es)?|(?:al|por) ano)":7,"(?:es |como |son )?(?:un |una )?(?:gasto|pago|movimiento|cargo) (?:fijo|recurrente|periodico)|(?:es |como )(?:un )?(?:fijo|recurrente)|recurrente|domiciliad[oa]|(?:ponlo |apuntalo )?como fijo":8}
C.dRQ=new B.Y(C.dVR,[H.lb,H.lc,H.la,K.r8,H.ff,H.l9,H.l8,H.ld,H.ff],B.a3("Y<j,+(ea,m)>"))
C.dXk={el:0,la:1,mi:2}
C.f0R=new B.a0(C.dXk,3,B.a3("a0<j>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fgZ","e42",()=>{var w="he devuelto "
return B.d([D.aV("premios? para","chuches para"),D.aV("premio (?:planeta|nadal|nobel|cervantes)","libro"),D.aV("^\\W*(?:(?:y|tambi\xe9n|luego|ah|adem\xe1s) )*(?:he |hemos )?(?:ganado|gan\xe9|vendido|vend\xed|devuelto|devolv\xed) [^\\d,\u20ac$]*?(?:pero|y) (?:(?:luego|despu\xe9s) )?(?:pagu\xe9|he pagado|compr\xe9|he comprado) (?!{s})",""),D.aV("(?:devoluci\xf3n|pago|cuota) del pr\xe9stamo","pr\xe9stamo"),D.aV("ingreso en (?:el hospital|la cl\xednica|urgencias)","urgencias"),D.aV("(?:para )?(?:celebrar|festejar|celebrando) (?:(?:que )?(?:vend|he vend|cobr|he cobr|gan|he gan)|(?:la|una) venta)[^\\d,\u20ac$]*",""),D.aV("(?:porque|ya que|como|despu\xe9s de que) (?:he )?(?:devolv\xed|devuelto) (?:el|la|los|las) (?:otr[oa]s?|viej[oa]s?|primer[oa]s?|anterior(?:es)?)",""),D.aV("(?:he ganado|gan\xe9) (?:peso|kilos|m\xfasculo|tiempo)(?: (?:as\xed que|y|por eso))?",""),D.aV("(?:para )?(?:celebrar|festejar|celebrando) (?:la|el|mi|un|una) (?:prima|bonus|paga extra|sueldo|n\xf3mina|salario|aguinaldo|finiquito|devoluci\xf3n|reembolso|propinas|premio|ascenso)(?: (?:de(?:l| la)?) (?:trabajo|jefe|empresa|navidad|hacienda|renta))?",""),D.aV("(?:con|de) (?:el |parte del? )?(?:dinero|parte) de (?:la |mi )?(?:prima|bonus|paga extra|sueldo|n\xf3mina|salario|aguinaldo|finiquito|devoluci\xf3n|reembolso|propinas|premio|ascenso)(?: (?:de(?:l| la)?) (?:trabajo|jefe|empresa|navidad|hacienda|renta))?",""),D.aV("con (?:la|el|mi) (?:prima|bonus|paga extra|sueldo|n\xf3mina|salario|aguinaldo|finiquito|devoluci\xf3n|reembolso|propinas|premio|ascenso)(?: (?:de(?:l| la)?) (?:trabajo|jefe|empresa|navidad|hacienda|renta))?(?! de?)",""),D.aV("(?:me )?(?:he gastado|gast\xe9) (?:la|el|mi|parte de la|parte del) (?:prima|bonus|paga extra|sueldo|n\xf3mina|salario|aguinaldo|finiquito|devoluci\xf3n|reembolso|propinas|premio|ascenso)(?: (?:de(?:l| la)?) (?:trabajo|jefe|empresa|navidad|hacienda|renta))? en","gastado"),D.aV("impuesto sobre (?:la|el) (?:renta|patrimonio)","impuestos"),D.aV("(?:sobre )?(?:c\xf3mo |para )(?:negociar|pedir) (?:tu|el|mi|un) (?:sueldo|salario|aumento)",""),D.aV("(?:sobre )?(?:c\xf3mo |para )ganar (?:m\xe1s )?dinero",""),D.aV("prima (?:anual )?del? (?:seguro|coche)","seguro"),D.aV("seguro de (?:devoluci\xf3n|cancelaci\xf3n|reembolso)","seguro"),D.aV("(?:gastos|costes?|portes|env\xedo) (?:de|por) (?:la )?(?:devoluci\xf3n|devolver(?:l[oa]s?)?)","gastos de env\xedo"),D.aV("venta de garaje","mercadillo"),D.aV("(?:he recibido|recib\xed|ha llegado|me ha llegado|lleg\xf3) (?:(?:el|un|mi) (?:pedido|paquete|recibo)|la factura)(?: del?)?",""),D.aV("(?:he devuelto|devolv\xed|devolvimos|hemos devuelto) (?:el|la|los|las) ((?:(?:coche|furgoneta|moto|bici|patinete) (?:de alquiler|alquilad[oa])|libros? (?:a|de) la biblioteca)),?(?: y)? (?:he pagado|pagu\xe9|pagamos|me cobraron|me han cobrado)","$1"),D.aV("(?:(?:pero|que) )?(?:{w} )?me (?:l[oa]s? )?(?:devolver\xe1n?|pagar\xe1n?|dar\xe1n?|va a (?:devolver|pagar|dar)|reembolsar\xe1n?|tiene que (?:devolver|pagar))(?: (?:luego|ma\xf1ana|despu\xe9s|pronto))?(?![\\s,]*(?:unos )?(?:{s}|(?:la|su|una) (?:mitad|parte|tercera)|un tercio|algo))",""),D.aV("(?:(?:pero|que) )?(?:todav\xeda|a\xfan) no (?:me )?(?:l[oa]s? )?(?:han?|he) (?:devuelto|reembolsado|recibido|pagado|vendido|cobrado)",""),D.aV("(?:pero |que )?no (?:me l[oa]s?|me) (?:han?|quieren?|quisieron) (?:devuelto|reembolsado|devolver|reembolsar)",""),D.aV("(?:porque|ya que) (?:me )?(?:lo |la )?(?:cobraron|hab\xedan cobrado|han cobrado|pagu\xe9|cobr\xf3) (?:dos veces|de m\xe1s|doble|el doble)",""),D.aV("para ganar (?=(?:un|una|el|la|m\xfasculo|peso|tiempo))","para "),D.aV("(?:subvenci\xf3n|ayuda|apoyo) del (?:ayuntamiento|gobierno|estado)","ayuda del estado"),D.aV("(fianza|se\xf1al|dep\xf3sito) devuelt[oa]","me han devuelto la $1"),D.aV("me (?:ha |han )?(?:indemnizado|indemniz\xf3|indemnizaron|compensado|compens\xf3)(?: con)?","me han devuelto"),D.aV("me (?:he sacado|saqu\xe9) ({s}) (?:de |con )?","he ganado $1 "),D.aV("me (?:tocaron|han tocado) (?={s})","gan\xe9 "),D.aV("(?:he ingresado|ingres\xe9) ({s}) (?:por|de) (?=(?:clases|trabajo|horas|canguro))","he ganado $1 por "),D.aV("me (?:ha |han )?(?:devuelto|devolvi\xf3|devolvieron|dado|dio|pagado|pag\xf3) l[oa]s ({s}) que (?:le|les|yo le) (?:prest\xe9|hab\xeda prestado|dej\xe9|he prestado|deb\xeda)","me devolvi\xf3 $1"),D.aV("({t}) me (?:ha |han )?(?:prestado|prest\xf3|prestaron|dejado) ({s})","$1 me dio $2"),D.aV("(?:le )?(?:ped\xed|he pedido|cog\xed|tom\xe9) prestad[oa]s? ({s}) (?:a|de) ((?:mi |mis )?{w})","$2 me dio $1"),D.aV("(?:he |hemos )?(?:mandado|mand\xe9|enviado|envi\xe9|llevado|llev\xe9) de vuelta (?=(?:el|la|los|las|un|una|unos|unas|mi|mis) )",w),D.aV("(?:he |hemos )?(?:retornado|retorn\xe9|devuelvo) (?=(?:el|la|los|las|un|una|unos|unas|mi|mis) )",w),D.aV("(?:he |hemos )?(?:subarrendado|subarrend\xe9|realquilado|realquil\xe9|subalquilado|subalquil\xe9)","he cobrado"),D.aV("{w} me (?:ha )?(?:comprado|compr\xf3) (?:el|la|los|las|mi|mis) ({t}) por (?={s})","vend\xed $1 por "),D.aV("abono de (?:la )?(?=(?:luz|iberdrola|endesa|naturgy|factura|compa\xf1\xeda|telef\xf3nica|movistar|vodafone))","devoluci\xf3n de "),D.aV("(?:he recuperado|recuper\xe9|recuperamos) (?:la |el )?(?=fianza|dep\xf3sito|se\xf1al|dinero)","me han devuelto la ")],B.a3("G<+(d_,j(e0))>"))})
x($,"fh1","e44",()=>D.cPD("de vuelta|recuperad[oa]|recuper\xe9|devuelto|devolv\xed|devolvieron|devolvi\xf3|devoluci\xf3n|reembols[oa]|reembolsado|reembolsaron|vend[i\xed]|vendido|venta","(?:gastos de )?(?:env\xedo|gesti\xf3n|limpieza|tramitaci\xf3n)|comisi\xf3n|comisiones|portes|tasas?|tarifa|da\xf1os|reparaciones","menos|descontando|se quedaron(?: con)?|me (?:quitaron|cobraron|descontaron)|restando","no|todav\xeda|a\xfan|quiero|voy a","de|del|por|la|el|los|las|en|un|una|con|y|pero|que|de comisi\xf3n|wallapop|vinted|ebay|correos|gastos|pagu\xe9|fueron|cost\xf3|euros"))
x($,"f8D","d0B",()=>{var w=C.kT.gck()
return"("+w.ac(w,"|")+")"})
x($,"exe","drW",()=>A.e8m())
x($,"fh4","e47",()=>D.bmk("vac\xed[oa]s?|llen[oa]s?|borra|quita|elimina|cambia|corrige|digo|perd\xf3n|otr[oa]s?|cada\\s+(?:mes|semana|a\xf1o|d\xeda)|cobr[\xe9oa]|cobrado|n\xf3mina|vend\xed|vendido|devolv\xed|devuelto|ganado|gan\xe9|gratis|cumplea\xf1os|navidad|reyes|(?:madre|padre|padres|mam\xe1|pap\xe1|abuel[oa]s?|jef[ea]|suegr[oa]s?)\\s+me\\s+(?:ha\\s+|han\\s+)?(?:dio|dieron|dado|dan?)","c\xe9ntimos?",C.dO3,C.cMi,"euros?|pavos|pesos",E.c.SN(E.c.SN("(\\d+) con (\\d\\d)(?! ?(?:%|por|de|euros))"," ?","\\s*")," ","\\s+"),"tambi\xe9n|adem\xe1s|luego|despu\xe9s|ah|eh|pues|y|e|pero|o sea|as\xed que|en|con|de|por|a|entre|que|un|una|el|la|lo",C.dNU,"eran?|son|es|fue|fueron|sali\xf3(?: por)?|salieron|costaron|cost\xf3","(?!(?:yo|me|se|lo|la|le|que|y|he|ha|no|solo|nos|os|parte)(?![a-z\xe0-\xff]))(?:(?:mi|mis|el|la|los|las|un|una)\\s+)?[a-z\xe0-\xff]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?"))
x($,"f65","dVO",()=>A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:madre|padre|padres|mam\xe1|pap\xe1|abuel[oa]s?|suegr[oa]s?|hacienda|empresa|jefe|jefa|banco|casero|cliente)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"))
x($,"f6e","dVU",()=>A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:cobrado|cobr\xe9|n\xf3mina|sueldo|ingresado|devuelto|devolvieron|vendido|vend\xed|dado|regalado)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"))
x($,"fh3","e46",()=>A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:(?:con|ten\xeda|tiene|hab\xeda|menos|y|me|hicieron|hizo|han|hecho|daban|dieron|era|estaba|al)\\s+)*(?:(?:un|el)\\s+)?(?:descuento\\s+(?:del?\\s+)?(?:un\\s+)?)?(\\d\\d?)\\s*(?:%|por\\s*ciento)(?:\\s+(?:de\\s+)?(?:descuento|rebaja|dto|menos))?(?!\\s+de\\s+propina)"))
x($,"fh2","e45",()=>A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:(?:y|m\xe1s|con|dej\xe9|dejamos|a\xf1ade|suma|le|he\\s+dejado)\\s+)*(?:(?:un|el)\\s+)?(\\d\\d?)\\s*(?:%|por\\s*ciento)\\s+de\\s+propina(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"))
x($,"fh6","e49",()=>B.d([new B.b(A.dq("^\\W*(?:(?:y|pero|al\\s+final)\\s+)*(?:el|la|los|las)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+(?:l[oa]s?\\s+)(?:devuelvo|devolv\xed|he\\s+devuelto|voy\\s+a\\s+devolver)(?=\\W*$)"),new A.cIs()),new B.b(A.dq("^\\W*(?:(?:al\\s+final|pero|bueno)[\\s,]+)+(?:((?:el|la|los|las)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)\\s+no|no\\s+((?:el|la|los|las)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+))(?=\\W*$)"),new A.cIt()),new B.b(A.dq("^\\W*(?:(?:no|perd\xf3n|espera)[\\s,]+)*(?:fueron|eran|son|cost\xf3|costaron)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:y\\s+)?no\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIu()),new B.b(A.dq("^\\W*(?:(?:al\\s+final|pero)\\s+)*(?:no\\s+(?:compr\xe9|compramos|he\\s+comprado|pagu\xe9|he\\s+pagado|gast\xe9)\\s+nada|la\\s+cuenta\\s+la\\s+(?:pag\xf3|ha\\s+pagado|pagaron)\\s+(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?)(?=\\W*$)"),new A.cIF()),new B.b(A.dq("[\\s,]+la\\s+mitad\\s+(?:del|de\\s+la)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+\\s+(?:est\xe1|estaba|viene|ven\xeda)\\s+\\S+$"),new A.cIQ()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:(?:y|m\xe1s|con)\\s+)*(?:(?:un|el)\\s+)?(\\d\\d?)\\s*(?:%|por\\s*ciento)\\s+de\\s+propina(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"),new A.cJ0()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:cada\\s+uno\\s+(?:pag\xf3|paga|ha\\s+pagado|puso)\\s+(?:lo\\s+suyo|su\\s+parte)[\\s,]+)?(?:(?:y|pero)\\s+)?yo\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJb()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?\\s+me\\s+(?:debe|devuelve|da|ha\\s+dado|paga|pag\xf3)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+(?:de|por)\\s+((?:el|la|los|las)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJg()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+entre\\s+((?:[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+[\\s,]+){1,5}?)y\\s+(?:yo|[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)(?=\\W*$)"),new A.cJh()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:con|menos)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+de\\s+(?:descuento|rebaja|vale)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"),new A.cJi()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:estaban?|costaban?|val\xedan?|marcaba)\\s+(?:a\\s+|en\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:(?:y|pero)\\s+)?(?:me\\s+)?l[oa]s?\\s+(?:llev\xe9|he\\s+llevado|compr\xe9|consegu\xed|saqu\xe9|dejaron)\\s+(?:por|a|en)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJj()),new B.b(A.dq("(?<=\\d(?:\\s+euros?)?)\\s+(?:en|de)\\s+(?:rebajas|oferta)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"),new A.cIv()),new B.b(A.dq("^\\W*(?:(?:ahora|me\\s+lo|lo)\\s+)*(?:ha\\s+(?:subido|bajado)|han\\s+(?:subido|bajado)|subi\xf3|baj\xf3)\\s+a\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIw()),new B.b(A.dq("^\\W*(?:quita|resta|menos)\\s+(?:el|la|los|las)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+[\\s,]+(?:que\\s+(?:son|eran|fueron)\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIx()),new B.b(A.dq("^\\W*(?:me|nos)\\s+(?:invitaron|invit\xf3|han\\s+invitado|ha\\s+invitado(?:\\s+(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?)?)\\s+(?:a\\s+)((?:el|la|los|las)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)(?=\\W*$)|^\\W*(?:me|nos)\\s+(?:invitaron|invit\xf3)\\s+al\\s+([a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)(?=\\W*$)"),new A.cIy()),new B.b(A.dq("^(\\W*(?:(?:no|espera|perd\xf3n)[\\s,]+)*)(?:eran|fueron|son)\\s+(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|[2-9]|1\\d)\\s+(?!euros?|con|y|por|de)([a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)[\\s,]+(a\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIz()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:(?:di|he\\s+dado|le\\s+di|pagu\xe9|he\\s+pagado)\\s+(?:con\\s+)?(?:(?:un\\s+billete\\s+de|uno\\s+de)\\s+)?)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)((?:\\s+(?:en|a|al)\\s+(?:el\\s+|la\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)?)[\\s,]+(?:y\\s+)?(?:me\\s+(?:devolvieron|devolvi\xf3|han\\s+devuelto|dieron|han\\s+dado|sobraron|sobr\xf3)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?:\\s+de\\s+(?:vuelta|cambio))?|(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+de\\s+(?:vuelta|cambio))"),new A.cIA()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:menos\\s+(?:(?:el|un)\\s+)?|con\\s+(?:un\\s+|el\\s+)?(?=\\d\\d?\\s*(?:%|por\\s*ciento)\\s+de\\s+(?:descuento|rebaja))|con\\s+descuento\\s+del?\\s+(?:un\\s+)?|rebajad[oa]s?\\s+(?:un|el|al)\\s+)(\\d\\d?)\\s*(?:%|por\\s*ciento)(?:\\s+de\\s+descuento)?"),new A.cIB()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:(?:pero|y|con|usando|us\xe9|ten\xeda|menos)\\s+)+(?:un\\s+|el\\s+)?(?:vale|cup\xf3n|bono|descuento|tarjeta\\s+regalo)\\s+(?:de\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?!\\s*(?:%|por\\s*ciento))|(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+menos\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+(?:de\\s+|del\\s+)(?:un\\s+)?(?:vale|cup\xf3n|bono|descuento)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"),new A.cIC()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:y\\s+)?con\\s+(?:la\\s+)?propina\\s+(?:son\\s+|fueron\\s+|hacen\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cID()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:(?:pero|y|me|l[oa]s?|estaban?|han|ha)\\s+)*(?:rebajad[oa]s?|dejaron|dej\xf3|dejado|bajaron|baj\xf3)\\s+(?:a|en|por)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIE()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:de|a)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+(?:por|a)\\s+(?:solo\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIG()),new B.b(A.dq("^((?:[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+\\s+){0,5}(?:cenar|comer|cenado|comido|\xe9ramos|somos|fuimos|ido))\\s+(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|[2-9]|1\\d)([^\\d]*?)(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)([^\\d]*)(?:a\\s+)?partes\\s+iguales(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"),new A.cIH()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])a\\s+partes\\s+iguales(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"),new A.cII()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:pero\\s+)?(?:antes|costaban?|val\xedan?|en\\s+vez\\s+de)\\s+(?:costaban?\\s+|val\xedan?\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIJ()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)((?:\\s+(?:de|en)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)?)[\\s,.]+(?:(?:y|pero|luego)\\s+)*(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?\\s+(?:me\\s+(?:l[oa]s?\\s+)?(?:ha\\s+|han\\s+)?(?:dado|devuelto|pagado|dio|dieron|devolvi\xf3|devolvieron|devuelve|debe|deben|da|pag\xf3|pas\xf3|hizo\\s+un\\s+bizum\\s+de|ha\\s+hecho\\s+un\\s+bizum\\s+de)|pone|puso|ha\\s+puesto|paga|pag\xf3|ha\\s+pagado)\\s+(?:ya\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIK()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:(?:pero|y|de\\s+(?:eso|esos|los\\s+cuales))[\\s,]+)*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+(?:(?:son|eran)\\s+de\\s+(?=(?:mi|mis)\\s)(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?|(?:me\\s+)?(?:l[oa]s?)\\s+(?:paga|pag\xf3|pone|puso|debe|devuelve|da|ha\\s+pagado|ha\\s+puesto)\\s+(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?)(?=\\W*$)"),new A.cIL()),new B.b(A.dq("[\\s,]*(?:(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:y|pero)\\s+)?(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?\\s+(?:pone|paga|puso|pag\xf3|ha\\s+pagado|ha\\s+puesto)\\s+la\\s+mitad(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"),new A.cIM()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)((?:\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+){0,3}?)[\\s,]+(?:(?:pero|y)\\s+)?(?:(?:mi\\s+parte|lo\\s+m\xedo)(?:\\s+(?:es|era|son|fueron|eran))?|(?:yo\\s+)?(?:solo\\s+)?(?:pago|pagu\xe9|puse|pongo)(?:\\s+solo)?|a\\s+m\xed\\s+me\\s+(?:toca|tocan|toc\xf3|tocaron))\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIN()),new B.b(A.dq("(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)[\\s,]+(?:y\\s+)?(?:(?:lo|la)\\s+)?(?:dividid[oa]|dividimos|repartid[oa]|repartimos|compartimos|compartid[oa]|pagamos)\\s+(?:entre|en|por)\\s+(?:los\\s+)?(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|[2-9]|1\\d)(?:\\s+(?:partes|personas))?(?=\\W*$)"),new A.cIO()),new B.b(A.dq("^\\W*(?:(?:quita|resta|menos)\\s+)?(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+(?:que\\s+)?(?:eran|fueron|son)\\s+(?:de\\s+|para\\s+|por\\s+)?(?!(?:de|en|con|mi|mis|lo|la|el|los|las|tuy|suy)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))([a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)(?=\\W*$)"),new A.cIP()),new B.b(A.dq("^\\W*(?:y\\s+|pero\\s+)?(?:(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+(?:me\\s+)?l[oa]s\\s+(?:paga|pag\xf3|pone|puso|debe|devuelve|da)\\s+(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?|(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?\\s+(?:pone|puso|ha\\s+puesto)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d))(?=\\W*$)"),new A.cIR()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:en\\s+)?el\\s+(?:ticket|tique|recibo)\\s+(?:dice|pone|marca)(?:\\s+que\\s+(?:son|eran|fueron))?\\s+(?=(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$))"),new A.cIS()),new B.b(A.dq("^\\W*(?:(?:pero|luego|al\\s+final)\\s+)*(?:l[oa]s?\\s+)?(?:he\\s+devuelto|devolv\xed|hemos\\s+devuelto)(?:\\s+(?:todo|toda|eso))?(?=\\W*$)"),new A.cIT()),new B.b(A.dq("^\\W*(?:y\\s+)?((?:el|la|lo\\s+del?|los|las)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)\\s+no\\s+cuentan?(?=\\W*$)"),new A.cIU()),new B.b(A.dq("^\\W*(?:y\\s+|pero\\s+|no\\s+)?((?:el|la|los|las)\\s+(?!mitad|parte|resto|otr)[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)\\s+(?:me\\s+)?l[oa]s?\\s+(?:pag\xf3|ha\\s+pagado|paga|puso|invit\xf3)\\s+(?!yo)\\D+$"),new A.cIV()),new B.b(A.dq("^\\W*(?:(?:pero|al\\s+final|no)\\s+)*(?:(?:me|nos)\\s+)?(?:invita|invit\xf3|ha\\s+invitado|han\\s+invitado|invitaron)(?:\\s+(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?)?(?=\\W*$)"),new A.cIW()),new B.b(A.dq("^\\W*(?:(?:pero|y)\\s+)?(?:us\xe9|he\\s+usado|con|ten\xeda|menos)\\s+(?:un|el)\\s+(?:vale|cup\xf3n|bono)\\s+de\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIX()),new B.b(A.dq("^\\W*(?:(?:y|pero|con|me|hicieron|hizo|han|hecho|un|el)\\s+)+(?:descuento|rebaja)[\\s,]+(?:(?:son|fueron|pagu\xe9|al\\s+final|o\\s+sea|as\xed\\s+que)\\s+)*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)|^\\W*(?:menos\\s+)?(?:un\\s+)?(\\d\\d?)\\s*(?:%|por\\s*ciento)(?:\\s+(?:menos|de\\s+(?:descuento|rebaja)))?[\\s,]+(?:(?:o\\s+sea|as\xed\\s+que|son|al\\s+final)\\s+)+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIY()),new B.b(A.dq("^\\W*(?:y\\s+)?(?:(?:lo\\s+)?redonde(?:\xe9|amos|ado|a|\xf3)|lo\\s+dej\xe9)\\s+(?:a|en)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cIZ()),new B.b(A.dq("^\\W*(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)\\s+(?:en\\s+realidad|mejor|perd\xf3n|quise\\s+decir)(?=\\W*$)"),new A.cJ_()),new B.b(A.dq("^\\W*(sube|baja)(?:le)?\\s+(?:a\\s+)?((?:el|la)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJ1()),new B.b(A.dq("^\\W*(?:(?:pero|al\\s+final)\\s+)*(?:lo\\s+)?(?:pag\xf3|ha\\s+pagado|paga)\\s+todo\\s+(?!yo)(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?(?=\\W*$)|^\\W*(?:(?:pero|al\\s+final)\\s+)*todo\\s+lo\\s+(?:pag\xf3|ha\\s+pagado|paga)\\s+(?!yo)(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?(?=\\W*$)"),new A.cJ2()),new B.b(A.dq("^\\W*(?:y\\s+)?((?:ayer|anteayer|hoy)\\s+)?otr[oa](\\s+(?:ayer|anteayer|hoy))?(?=\\W*$)"),new A.cJ3()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:se\\s+(?:paga|cobra)|me\\s+lo\\s+cobran|se\\s+cobra)\\s+(?=el\\s+(?:d\xeda\\s+)?\\d)"),new A.cJ4()),new B.b(A.dq("^\\W*(?:(?:no|pero)[\\s,]+)*((?:el|la|los|las)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)\\s+(?:estaban?|est\xe1|est\xe1n|ven\xedan?|iban?)\\s+incluid[oa]s?(?=\\W*$)"),new A.cJ5()),new B.b(A.dq("^\\W*(?:(?:pero|al\\s+final|lo)\\s+)*(?:pag\xf3|ha\\s+pagado)\\s+(?!con(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|en(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|todo(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|por(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|el(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|la(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])|un)(?!(?:yo|me|se|lo|la|que|y|he|ha|no|solo|mi\\s+parte)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))(?:(?:mi|mis|el|la|un|una)\\s+)?[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+(?:\\s+de\\s+(?:piso|clase|trabajo|oficina))?(?=\\W*$)"),new A.cJ6()),new B.b(A.dq("^\\W*(?:y\\s+)?igual\\s+(?=(?:ayer|anteayer|hoy|el)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))"),new A.cJ7()),new B.b(A.dq("^\\W*(?:y\\s+)?(?:otr[oa]|un[oa]\\s+m\xe1s)\\s+(?:de|por|a)\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(?=\\W*$)"),new A.cJ8()),new B.b(A.dq("^\\W*(?:a\xf1ade|suma|agrega|pon)(?:le)?\\s+(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d)(\\s+m\xe1s)?\\s+(?:a|al|a\\s+la|a\\s+lo\\s+del?)\\s+([a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)(?=\\W*$)"),new A.cJ9()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:\xe9ramos|fuimos|somos)\\s+(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|[2-9]|1\\d)(?=\\W*$)"),new A.cJa()),new B.b(A.dq("^\\W*(?:no\\s+)?(?:el|la)\\s+([a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)\\s+era\\s+(?:en\\s+realidad\\s+)?(?:un|una)\\s+([a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+)(?=\\W*$)"),new A.cJc()),new B.b(A.dq("^\\W*solo\\s+(?=(?:el|la|lo\\s+del?)\\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc&]+\\s+(?:fue|era|con|en)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc]))"),new A.cJd()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])me\\s+(?:ha|han)\\s+(?:pasado|enviado|mandado|hecho\\s+un\\s+bizum\\s+de)\\s+(?=(?<![\\d.,])([\u20ac$]?\\d[\\d.,]*\\d|\\d)(?:\\s*(?:\u20ac|euros?|pesos))?(?![\\d.,]*\\d))"),new A.cJe()),new B.b(A.dq("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])(?:de\\s+)?ida\\s+y\\s+vuelta(?![a-z\xe1\xe9\xed\xf3\xfa\xf1\xfc])"),new A.cJf())],B.a3("G<+(d_,j(e0))>")))
x($,"f8w","azB",()=>B.c("^(?:euros?|eur|e|pavos|pavetes|napos|pesos?|dolar(?:es)?|usd|libras|soles|bolivares)$",!0,!1,!1))
x($,"f39","dbq",()=>B.c("^(?:centimos?|centavos?|cents?)$",!0,!1,!1))
x($,"fb9","e_6",()=>B.c("([\u20ac$\xa3])?\\s?(\\d{1,3}(?:[.,]\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,:']\\d{1,2}(?!\\d))?)\\s?([\u20ac$\xa3])?(\\s?%|[\xba\xaa\xb0]|k\\b|e\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.com\\b)?|&|[.,;:!?\xa1\xbf]",!1,!1,!1))
x($,"f3w","dTD",()=>B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\\d])(?:(?:a|sobre|hasta|desde|de|para|hacia|antes de|despu\xe9s de|a eso de)\\s+)(?:las?)\\s+(?:\\d{1,2}(?:[:.,]\\d\\d)?|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)(?![\\d.,]*\\d)(?!\\s*(?:\u20ac|euros?))(?:\\s+(?:y|menos)\\s+(?:media|cuarto|pico|diez|veinte|cinco|veinticinco|\\d{1,2}))?(?:\\s+en\\s+punto|\\s*h(?:oras)?\\b)?(?:\\s+de\\s+la\\s+(?:ma\xf1ana|tarde|noche|madrugada)|\\s+del\\s+mediod\xeda)?(?![a-z\xe1\xe9\xed\xf3\xfa\xf1])",!1,!1,!1))
x($,"f79","dWI",()=>B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1])(?:son|es)\\s+las?\\s+[a-z\\d:]+(?:\\s+(?:y|menos)\\s+[a-z\\d]+)?(?:\\s+de\\s+la\\s+(?:ma\xf1ana|tarde|noche|madrugada)|\\s+en\\s+punto)(?![a-z\xe1\xe9\xed\xf3\xfa\xf1])",!1,!1,!1))
x($,"f8X","dY3",()=>{var w,v,u,t,s=B.D(y.g,y.N)
for(w=C.dOq.gds(),w=w.ga1(w);w.q();){v=w.gE()
u=v.a
t=E.c.j(u,"ONCE")||E.c.j(u,"Dia(?=")
s.l(0,B.c("(?<![a-z\xe1\xe9\xed\xf3\xfa\xf1\\d_])(?:"+u+")(?![a-z\xe1\xe9\xed\xf3\xfa\xf1_])",t,!1,!1),v.b)}return s})
x($,"ff4","e2F",()=>B.c("^(?:personas|amigos|minutos|horas|dias|semanas|meses|anos|percent|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|mas|menos)$",!0,!1,!1))
x($,"f29","dSq",()=>{var w,v,u,t=B.D(y.N,B.a3("uk"))
for(w=0;w<47;++w){v=C.djg[w].a
u=v[0]
t.l(0,u,A.eiq(u,v[1],v[2],v[3]))}return t})
x($,"fh0","xs",()=>{var w=$.dSq(),v=D.dK("de del la el los las lo al un una unos unas para mi mis tu"),u=D.dK("restaurante cafeteria bar cantina taberna tasca meson italiano chino indio japones mexicano pizzeria asador buffet chiringuito terraza\n"),t=D.dK("suscripcion membresia billete billetes entrada entradas app factura recibo juego juegos clase clases paquete pedido cuota tarifa comida cena compra ropa mensualidad cosas pago\n"),s=D.dK("viaje vacaciones coche carro bar mercado entrada entradas bebe perro gato piso casa juego movil celular telefono jardin mesa copias caballo curso clase clases cosas cosa compras comida comidas salir fiesta billete paquete cocina corte recibo factura familia crema colegio cole universidad reyes boda cumpleanos terraza once disco play switch bajo cartas seguro varios apple cajetilla barra papel limpieza agua regla metro base\n"),r=B.c("^(?:mis )?compras?(?: online)?$|^shopping$|^einkaufen$",!0,!1,!1),q=B.a3("G<nl>"),p=y.N
q=B.bn(["pets",B.d([D.dy("Perro","perros?|perra|hund|dog","correa|cachorro|canin|pasead"),D.dy("Gato","gatos?|gata|katze|cat","aren|rascador"),D.dy("Caballo","caballos?|hipica|pferd|horse","herra|heno|equit|silla"),D.dy("Acuario","peces|acuarios?","pecera|(?:pez|peces)(?![a-z])"),D.dy("P\xe1jaros","pajaros?|aves","alpiste|jaula")],q),"car",B.d([D.dy("Coche","coche|carro|auto","rueda|neumat|taller|mecan|aceite|freno|itv|parabrisas|peaje|parking|aparca|multa|autoescuela|lavado|bateria"),D.dy("Moto","moto|motocicleta","moto"),D.dy("Bici","bici|bicicleta","bici"),D.dy("Parking","parking|aparcamiento","aparca|zona azul|parquim")],q),"transit",B.d([D.dy("Autob\xfas y tren","metro|bus|autobus|tren|trenes|renfe","metro|bus|tren|tranvia|billete|abono|bono|cercanias|ave"),D.dy("Taxi","taxis?|uber|cabify","taxi|uber|cabify|bolt")],q),"health",B.d([D.dy("Dentista","dentista","dent|empaste|endodon|ortodon|bracket|implante|boca"),D.dy("M\xe9dico","medicos?|doctor","medic[oa]|doctor|consult|fisio|clinic|hospital|psico|gineco|pediat|dermat"),D.dy("Farmacia","farmacia|medicinas","farmac|medicament|medicin|pastill|jarabe|receta|ibuprof|paracet|aspirin|vitamin|antibio")],q)],p,B.a3("A<nl>"))
p=B.bt($.dV7(),p)
p.A(0,$.dcy())
return D.aSl(w,u,null,q,p,v,t,r,"food =38: mercadona, mercadonna, mercadolona, carrefour, carrefour express, carrefour market, lidl, aldi, dia_super, alcampo, eroski, consum, bonpreu, bon preu, esclat, caprabo, condis, hipercor, supercor, ahorram\xe1s, ahorra m\xe1s, ahorramas, gadis, froiz, masymas, m\xe1s y m\xe1s, hiperdino, covir\xe1n, coviran, bm, la plaza de dia, el \xe1rbol, simply, s\xe1nchez romero, costco, makro, spar, sorli, veritas, herbolario navarro, ametller, ametller origen, uvesco, lupa, familia, supersol, charter, plusfresc, valvi, walmart, soriana, chedraui, bodega aurrera, aurrera, la comer, superama, heb, \xe9xito, ara, ol\xedmpica, jumbo, l\xedder, tottus, wong, vea, plaza vea, coto, disco supermercado, tienda inglesa, metro supermercado, d1_super\nfood =9: oxxo, seven eleven, kwik e mart, opencor, tambo, okxxo\nfood eat =8: granier, vivari, santa gloria, la tahona, casa mira\nfood home clothes =70: corte ingl\xe9s, el corte ingl\xe9s, falabella, ripley, liverpool, coppel, target, sears\neat =6: starbucks, costa coffee, dunkin, dunkin donuts, rodilla, faborit, caf\xe9 de indias, llaollao, sm\xf6oy, juan valdez, caf\xe9 y t\xe9, manolo bakes, valor\neat =13: mcdonald's, mcdonalds, mc donalds, mcdonald, mcauto, burger king, burguer king, kfc, telepizza, domino's, dominos, dominos pizza, papa johns, papa john's, pizza hut, five_guys, goiko, goiko grill, tgb, the good burger, taco bell, subway, pans, pans and company, cien montaditos, 100 montaditos, montaditos, vips, foster's hollywood, fosters hollywood, foster hollywood, ginos, la tagliatella, tagliatella, la mafia, wok, udon, muerde la pasta, lizarr\xe1n, el pollo campero, pollo campero, popeyes, carl's junior, carls junior, ribs, honest greens, grosso napoletano, vicio, sibuya, nostrum\neat =22: glovo, just eat, justeat, uber eats, ubereats, deliveroo, rappi, didi food, pedidos ya, pedidosya, too good to go\ncare =18: primor, druni, sephora, douglas, arenal, clarel, bodybell, rituals, kiko, lush, body shop, the body shop, yves rocher, perfumer\xedas if, if perfumer\xedas, marvimundo, dm, rossmann, equivalenza, natura\nclothes =45: zara, mango_shop, primark, h&m, h y m, hm, bershka, pull and bear, pull & bear, pull bear, stradivarius, massimo dutti, uniqlo, lefties, springfield, cortefiel, desigual, oysho, women'secret, womensecret, women secret, tezenis, intimissimi, calzedonia, c&a, c y a, kiabi, levi's, levis, scalpers, shein, asos, zalando, vinted, parfois, bimba y lola, sfera, \xe1lvaro moreno, silbon, punto roma, el ganso, ck, calvin klein, tommy hilfiger, lacoste\nshoes clothes =65: foot locker, footlocker, camper, pikolinos, vans, converse, birkenstock, dr martens, merkal, marypaz, geox, snipes, deichmann, crocs, clarks\nsport clothes fun =50: nike, adidas, puma, decathlon, decatl\xf3n, decatlon, sprinter, intersport, jd sports, jd, forum sport, base deportes, under armour, new balance, asics, innova sport, mart\xed\ntech =90: media markt, mediamarkt, fnac, pccomponentes, pc componentes, apple store, apple, worten, phone house, xiaomi, samsung, coolmod, cex, back market, elektra, best buy, tien21\ngaming fun tech =45: game, game stop, gamestop, playstation store, playstation plus, ps plus, xbox game pass, game pass, nintendo online, nintendo eshop, epic games\nhome furniture =30: zara home, h&m home, maisons du monde, casa_shop, tiger, flying tiger, muy mucho, la tienda home, gato preto, primeriti\nhome food =8: bazar chino, bazar, tienda de chinos, el chino, action, normal, todo a cien, tedi\nfurniture home =80: ikea, conforama, jysk, kave home, sklum, westwing, muebles la f\xe1brica, merkamueble, banak importa, tok y stok\ntools home garden =40: leroy merlin, leroy merl\xedn, leroy, brico depot, bricodepot, bricomart, obramat, bauhaus, bricor, aki, brico, sodimac, easy, home depot, wurth, cadena 88\ngarden home =25: verdecora, jardiland\ncrafts hobby fun =18: manualidades abacus, abacus, tiger manualidades, la mercer\xeda de la abuela\nbooks fun school =18: casa del libro, la casa del libro, gandhi, el ateneo, crisol, carlin, amazon kindle, el s\xf3tano, planeta agostini\nfuel car transit =48: repsol, cepsa, moeve, galp, shell, bp, ballenoil, petroprix, plenoil, petronor, avia, campsa, esso, q8, pemex, ypf, copec, terpel, primax, petroper\xfa, plenergy, tesla supercharger, iberdrola carga, zunder, wenea, ionity\ncar =60: norauto, midas, feu vert, aurgi, euromaster, autodoc, race, oscaro, carglass, confortauto\ntransit =12: uber, cabify, bolt, free now, freenow, didi, indrive, renfe, ouigo, iryo, avlo, alsa, avanza, blablacar, bla bla car, flixbus, emt, tmb, fgc, lime, bird patinete, dott, tier, bicing, sevici, valenbisi, zity, wible, sharenow, free2move, acciona moto, cooltra, transmilenio, metro de madrid, sube, tarjeta sube, monbus, socibus, damas\ntravel transit fun =160: airbnb, booking, booking.com, vueling, iberia, ryanair, easyjet, air europa, volotea, binter, wizz air, lufthansa, latam, avianca, aerom\xe9xico, volaris, viva aerobus, aerol\xedneas argentinas, expedia, trivago, edreams, logitravel, atr\xe1palo, halc\xf3n viajes, viajes el corte ingl\xe9s, nh, meli\xe1, barcel\xf3, ibis, paradores, parador, hertz, europcar, sixt, avis, goldcar, record go, bale\xe0ria, trasmediterr\xe1nea, despegar, hostelworld, skyscanner\nkids clothes =30: pr\xe9natal, prenatal, mayoral, zippy, mothercare, chicco, bebitus\ntoys kids fun gifts =28: toys r us, toysrus, juguettos, imaginarium, toy planet, drim, abacus juguetes, juguetr\xf3nica, eurekakids, lego store, disney store\npets =35: kiwoko, tiendanimal, tienda animal, zooplus, mascoteros, petco, maskota, miscota\nhealth =45: sanitas consulta, vitaldent, general \xf3ptica, alain afflelou, afflelou, multi\xf3pticas, visionlab, \xf3ptica universitaria, specsavers, amplifon, gaes, doctoralia, mifarma, promofarma, farmatodo, farmacias del ahorro, cruz verde, holland & barrett\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hbo, hbo max, max_tv, amazon prime, prime video, prime, movistar plus, movistar+, dazn, filmin, apple music, apple tv, apple one, icloud, google one, google drive, dropbox, youtube premium, youtube music, youtube, crunchyroll, skyshowtime, sky showtime, atresplayer, mitele, rakuten tv, audible, storytel, kindle unlimited, nextory, tidal, deezer, twitch, office 365, microsoft 365, adobe, photoshop, canva, chatgpt, chat gpt, claude, notion, tinder, bumble, duolingo, strava, linkedin, linkedin premium, el pa\xeds, el mundo, la vanguardia, vix, blim, paramount plus, paramount+\nsport fun =32: basic fit, basic-fit, mcfit, mc fit, vivagym, viva gym, altafit, anytime fitness, synergym, go fit, metropolitan, holmes place, dir, fitup, smart fit, smartfit, sportia, brooklyn fitboxing, urban sports, gympass, andjoy, fitness park\nphone subs housing =30: movistar, vodafone, orange, yoigo, masm\xf3vil, m\xe1sm\xf3vil, mas movil, pepephone, lowi, digi, simyo, jazztel, o2, finetwork, lebara, euskaltel, telcel, claro, entel, wom, at&t, telef\xf3nica, rep\xfablica m\xf3vil, amena\npower housing =70: iberdrola, endesa, naturgy, repsol luz, totalenergies, total energies, holaluz, octopus energy, octopus, edp, curenerg\xeda, energ\xeda xxi, cfe, edenor, edesur, enel, nedgia\nhousing =45: canal de isabel ii, canal de isabel segunda, aig\xfces de barcelona, aguas de barcelona, emasa, securitas direct, securitas, prosegur, idealista, bluespace\ninsurance car housing =60: mapfre, mutua madrile\xf1a, l\xednea directa, linea directa, axa, allianz, generali, zurich, verti, qualitas auto, g\xe9nesis, pelayo, direct seguros, santa luc\xeda, santaluc\xeda, ocaso, catalana occidente, reale\ninsurance health =60: sanitas, adeslas, dkv, asisa, segurcaixa\npost office home =8: correos express, seur, mrw, dhl, ups, fedex, gls, nacex, inpost, celeritas, packlink, servientrega, estafeta\ngifts gov =20: unicef, cruz roja, m\xe9dicos sin fronteras, c\xe1ritas, save the children, greenpeace, wwf, aldeas infantiles, interm\xf3n, oxfam, teaming, gofundme, wikipedia\ngifts =25: interflora, etsy, smartbox, wonderbox, la vida es bella, colvin\nfun =12: cinesa, yelmo, yelmo cines, kin\xe9polis, ocine, cin\xe9polis, cinemex, cinemark, parque warner, port aventura, portaventura, isla m\xe1gica, tibidabo, siam park, terra m\xedtica, prado, museo del prado, reina sof\xeda, ticketmaster, entradas.com, fever, taquilla.com, el corte ingl\xe9s entradas, bernab\xe9u, camp nou, codere, bet365, once_loter\xeda, loter\xedas\nsavings =100: myinvestor, indexa, indexa capital, trade republic, degiro, etoro, coinbase, binance, finizens, scalable, trading_212\n? =30: amazon, ebay, wallapop, milanuncios, aliexpress, ali express, temu, mercado libre, mercadolibre, linio, miravia, klarna, el rastro, rastro, mercadillo, centro comercial, internet compra, tienda online, cosas, compras, cosillas, cosa, varios, tonter\xedas, chorradas, caprichos, capricho\n",A.eq3(),"eat =3: caf\xe9, caf\xe9s, cafecito, cafelito, caf\xe9 con leche, caf\xe9 solo, cortado, cortados, cortadito, carajillo, americano, capuchino, cappuccino, latte, descafeinado, caf\xe9 con hielo, manchado, teh, tehs, infusi\xf3n, matcha, chai, chocolate caliente, churros, chocolate con churros, porras, helado, helados, granizado, horchata, batido, smoothie, gofre, crepe, tostada, tostadas, tostada con tomate, pincho de tortilla, pincho, pinchos, pintxo, pintxos, tapa, montadito, montaditos, empanadilla, arepa, arepas, empanada, empanadas, donut, donuts, medialunas, tinto de verano, merienda, almuerzo r\xe1pido, desayuno, desayunos, desayunar, merendar, desayunado, merendado\neat =5: ca\xf1a, ca\xf1as, ca\xf1ita, ca\xf1itas, cerveza, cervezas, cervecita, cervecitas, birra, birras, chela, chelas, tercio, tercios, quinto, clara, vermut, verm\xfa, copa de vino, copas de vino, vinito, refresco, chupito, chupitos, sidra, tubo, jarra de cerveza\nfun eat =12: copa, copas, cubata, cubatas, gintonic, gin tonic, gin t\xf3nic, c\xf3ctel, c\xf3cteles, mojito, mojitos, ronda, ronda de cervezas, botell\xf3n\neat =13: men\xfa, men\xfa del d\xeda, bocadillo, bocadillos, bocata, bocatas, bocadillo de jam\xf3n, s\xe1ndwich, hamburguesa, hamburguesas, pizza, pizzas, kebab, kebabs, durum, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, perrito, perrito caliente, perritos, hot dog, ramen, sushi, poke, noodles, fideos chinos, curry, dumplings, tapas, tapeo, raci\xf3n, raciones, paella, pollo asado, comida r\xe1pida, ensaladilla, patatas bravas, bravas, croquetas, calamares, food truck, completo, chifa, ceviche, pupusas, tamales, chorip\xe1n, plato combinado, plato del d\xeda, brunch, comida del trabajo\neat =25: comida, comidas, almuerzo, almuerzos, almorzar, cena, cenas, cenar, cenita, comer, comido, cenado, comer fuera, comida fuera, cena fuera, cena de empresa, cena de navidad, restaurante, restaurantes, comida a domicilio, comida para llevar, para llevar, domicilio, buffet, buf\xe9, asador, marisquer\xeda, mes\xf3n, pizzer\xeda, hamburgueser\xeda, kebab turco, parrillada, asado, barbacoa, italiano, chino, japon\xe9s, mexicano, indio, tailand\xe9s, argentino, vegetariano, taquer\xeda, comida china, comida japonesa, comida italiana, comida india\neat =7: cafeter\xeda, cafeter\xedas, bar, bares, helader\xeda, churrer\xeda, teter\xeda, cantina, comedor, chiringuito, terraza, taberna, tasca, bodega, cervecer\xeda, bar de tapas, fonda, antro\nfood =35: compra, la compra, compra semanal, compra de la semana, compra del mes, compra grande, supermercado, supermercados, s\xfaper, super, hipermercado, mercado, mercadillo de fruta, alimentaci\xf3n, comida para la semana, comida para casa, ultramarinos, tienda de alimentaci\xf3n, tienda del barrio, tienda de la esquina, chinos, despensa, mandado, v\xedveres, abarrotes, verduler\xeda, fruter\xeda, frutero, herbolario\nfood =4: leche, pan, barra de pan, barra, pan de molde, huevos, huevo, docena de huevos, mantequilla, margarina, queso, queso fresco, queso rallado, yogur, yogures, nata, harina, az\xfacar, sal, pimienta, arroz, pasta, macarrones, espaguetis, cereales, avena, granola, miel, mermelada, crema de cacahuete, nocilla, k\xe9tchup, mayonesa, mostaza, aceite, aceite de oliva, vinagre, especias, tofu, hummus, tortillas, tortilla, alubias, jud\xedas, lentejas, garbanzos, frijoles, tomate, tomates, patatas, papas, papa, cebolla, cebollas, ajo, ajos, zanahorias, pepino, pepinos, lechuga, ensalada, espinacas, br\xf3coli, champi\xf1ones, setas, pimientos, aguacate, aguacates, palta, ma\xedz, calabac\xedn, berenjena, fruta, frutas, verdura, verduras, manzanas, manzana, pl\xe1tanos, pl\xe1tano, bananas, naranjas, limones, limas, fresas, frutillas, ar\xe1ndanos, uvas, mel\xf3n, sand\xeda, pi\xf1a, mango, mangos, peras, melocotones, cerezas, kiwis, mandarinas, nueces, almendras, cacahuetes, pipas, pasas, frutos secos, coca cola, cocacola, pepsi, fanta, limonada, zumo, zumos, zumo de naranja, jugo, jugos, agua, agua con gas, botella de agua, garrafa de agua, bebida energ\xe9tica, monster, red bull, bolsitas de t\xe9, caf\xe9 molido, caf\xe9 en grano, c\xe1psulas de caf\xe9, leche de avena, leche de almendras, leche de soja, chocolate, tableta de chocolate, chuches, chucher\xedas, golosinas, caramelos, chicle, chicles, patatas fritas, palomitas, galletas, aperitivos, snacks, bollos, boller\xeda, magdalenas, palmera, napolitana, croissant, cruas\xe1n, ensaimada, baguette, pizza congelada, congelados, platos preparados, barritas, hielo, hielos, caldo, sopa, gazpacho, aceitunas, at\xfan, pan rallado, levadura, tarta, pastel, pasteles, rosc\xf3n, turr\xf3n, polvorones, mazap\xe1n, uvas de nochevieja\nfood =12: carne, ternera, carne picada, filetes, pollo, pechuga, pechugas, cerdo, lomo, bacon, beicon, jam\xf3n, jam\xf3n serrano, jam\xf3n ib\xe9rico, chorizo, salchich\xf3n, fuet, embutido, embutidos, fiambre, salchichas, pavo, salm\xf3n, merluza, bacalao, pescado, gambas, langostinos, marisco, mejillones, pulpo, vino, vinos, botella de vino, vino tinto, vino blanco, cava, champ\xe1n, vodka, whisky, ginebra, ron, tequila, licor, alcohol, pack de cervezas, caja de cervezas, carnicer\xeda, carnicero, pescader\xeda, pescadero, charcuter\xeda, panader\xeda, panadero, pasteler\xeda, confiter\xeda, tarta de cumplea\xf1os\ncare =8: champ\xfa, acondicionador, mascarilla, gel, gel de ducha, jab\xf3n, jab\xf3n de manos, pasta de dientes, dent\xedfrico, cepillo de dientes, hilo dental, enjuague bucal, colutorio, desodorante, maquinilla, maquinillas, cuchillas, cuchillas de afeitar, espuma de afeitar, aftershave, crema, crema hidratante, crema de manos, crema facial, crema solar, protector solar, b\xe1lsamo labial, cacao labial, algod\xf3n, bastoncillos, discos de algod\xf3n, tampones, compresas, pa\xf1uelos, kleenex, toallitas, gomina, laca, tinte, tinte de pelo, gomas de pelo, cepillo del pelo, peine, pinzas, corta\xfa\xf1as, lima de u\xf1as, condones, preservativos, gel hidroalcoh\xf3lico, desmaquillante, droguer\xeda, productos de higiene\ncare =22: maquillaje, pintalabios, labial, r\xedmel, base de maquillaje, corrector, esmalte, esmalte de u\xf1as, pintau\xf1as, perfume, colonia, cosm\xe9ticos, cosm\xe9tica, s\xe9rum, contorno de ojos, plancha del pelo, secador, secador de pelo, rizador, cepillo el\xe9ctrico, perfumer\xeda\nhair care =22: peluquer\xeda, peluquero, peluquera, corte de pelo, corte de cabello, corte, cortarme el pelo, cortado el pelo, mechas, barbero, barber\xeda, sal\xf3n de belleza, est\xe9tica\ncare =35: manicura, pedicura, u\xf1as, depilaci\xf3n, depilarme, l\xe1ser, limpieza facial, masaje, masajes, spa, balneario, sauna, sol\xe1rium, tatuaje, tattoo, piercing, cejas, pesta\xf1as\nclothes =32: camisa, camisas, camiseta, camisetas, polo, blusa, top, jersey, jers\xe9is, jerseys, su\xe9ter, sudadera, sudaderas, rebeca, chaqueta, chaquetas, vaqueros, tejanos, jeans, pantal\xf3n, pantalones, pantalones cortos, bermudas, leggings, mallas, ch\xe1ndal, falda, vestido, vestidos, traje, americana de vestir, abrigo, chaquet\xf3n, gabardina, chubasquero, anorak, plumas, plum\xedfero, parka, chaleco, corbata, cintur\xf3n, bufanda, guantes, gorro, gorra, sombrero, ba\xf1ador, bikini, pijama, pijamas, bata, uniforme, ropa, ropa de deporte, ropa de invierno, disfraz, esmoquin, remera, playera, campera, chamarra, buzo, conjunto\nkids clothes =25: ropa de beb\xe9, ropa del beb\xe9, ropa para el beb\xe9, ropa de ni\xf1o, ropa de los ni\xf1os, ropa para los ni\xf1os\nclothes =12: calcetines, calcetas, ropa interior, calzoncillos, bragas, sujetador, sost\xe9n, medias, pantis, tintorer\xeda, lavander\xeda, modista, sastre, arreglo de ropa, bajos del pantal\xf3n\nclothes jewelry =40: bolso, bolsos, cartera, monedero, gafas de sol, paraguas, mochila, ri\xf1onera\nshoes clothes =65: zapatos, zapato, zapatillas, zapatillas de deporte, tenis, deportivas, bambas, botas, botines, sandalias, tacones, chanclas, zapatillas de casa, pantuflas, mocasines, zapater\xeda, zapatero, plantillas, cordones, botas de monta\xf1a, botas de f\xfatbol\njewelry clothes gifts =70: reloj, collar, pendientes, aretes, pulsera, anillo, anillo de compromiso, alianzas, joya, joyas, joyer\xeda, relojer\xeda, broche\ntech =22: cargador, cargador del m\xf3vil, cable, cable usb, cable hdmi, adaptador, bater\xeda externa, powerbank, pendrive, memoria usb, usb, tarjeta de memoria, rat\xf3n, alfombrilla, funda, funda del m\xf3vil, protector de pantalla, alargador, alargadera, regleta, ladr\xf3n, pilas, tinta, cartuchos, cartuchos de tinta, t\xf3ner, router, webcam, bater\xedas\ntech =90: auriculares, cascos, airpods, teclado, altavoz, altavoces, altavoz bluetooth, disco duro, ssd, monitor, impresora, esc\xe1ner, smartwatch, reloj inteligente, pulsera de actividad, kindle, alexa, proyector, barra de sonido, mando a distancia, tarjeta gr\xe1fica, dron, cambio de pantalla, pantalla del m\xf3vil, arreglar el m\xf3vil, reparaci\xf3n del m\xf3vil, reparaci\xf3n del ordenador\ntech =650: port\xe1til, ordenador, ordenadores, ordenador port\xe1til, computadora, laptop, pc, macbook, imac, tablet, ipad, iphone, tel\xe9fono nuevo, m\xf3vil nuevo, tel\xe9fono m\xf3vil nuevo, celular nuevo, televisi\xf3n, televisor, tele, smart tv, c\xe1mara, c\xe1mara de fotos\ntech gaming =45: mando, mando de la play, rat\xf3n gaming\ngaming fun tech =350: playstation, play, xbox, nintendo switch, nintendo, switch, consola, videoconsola, steam deck\ngaming fun =35: videojuego, videojuegos, juego de la play, juego del ordenador, juego, juegos, steam, skins, dlc, pavos de fortnite\nmusic fun tech =30: cuerdas de guitarra, vinilo, vinilos, disco, discos, cd, partituras, p\xfaas, baquetas\nmusic fun hobby =250: guitarra, piano, ukelele, viol\xedn, bater\xeda, bajo, micr\xf3fono, amplificador\nmusic kids school fun =40: clase de guitarra, clases de guitarra, clases de piano, clases de m\xfasica, clases de canto\noffice school =8: bol\xedgrafo, bol\xedgrafos, boli, bolis, l\xe1piz, l\xe1pices, cuaderno, cuadernos, libreta, papel, folios, paquete de folios, sobres, grapas, grapadora, carpeta, carpetas, archivador, subrayador, subrayadores, rotulador, rotuladores, goma de borrar, regla, post its, calculadora, agenda, calendario, papeler\xeda, material de oficina, pegamento, celo, fotocopias, copias, impresi\xf3n, copister\xeda, imprimir\nschool office =40: material escolar, libros de texto, libros del cole, academia, clases particulares, clases de ingl\xe9s, clase de ingl\xe9s, curso, curso de ingl\xe9s, curso online, seminario, excursi\xf3n, excursi\xf3n del cole, comedor escolar, comedor del cole, udemy, tasas de examen, examen, oposiciones\nschool =600: matr\xedcula, matr\xedcula de la universidad, m\xe1ster, universidad, colegio, cole, mensualidad del colegio, colegiatura\nbooks fun school =16: libro, libros, novela, c\xf3mic, c\xf3mics, tebeo, manga, ebook, audiolibro, librer\xeda, cuento, cuentos\nbooks fun subs =3: revista, revistas, peri\xf3dico, prensa, quiosco, kiosco, diario\nhome care =6: papel higi\xe9nico, papel de cocina, rollo de cocina, servilletas, lavavajillas, pastillas del lavavajillas, fregasuelos, detergente, suavizante, lej\xeda, amoniaco, productos de limpieza, cosas de limpieza, limpiacristales, estropajos, estropajo, bayetas, bayeta, bolsas de basura, papel de aluminio, papel film, film transparente, papel de horno, bolsas de congelar, escoba, fregona, mocho, cubo, recogedor, guantes de goma, ambientador, insecticida, matamoscas, bombilla, bombillas, cerillas, antical, desatascador, quitamanchas, tendedero, pinzas de la ropa, perchas, tabla de planchar, cubo de basura, cosas de la casa, cosas para casa, limpieza\nhome clothes =8: lavadoras, lavander\xeda autoservicio, colada\nkitchen home furniture =22: sart\xe9n, sartenes, olla, ollas, cazo, cacerola, plato, platos, cuenco, cuencos, bol, taza, tazas, vaso, vasos, copas de cristal, cubiertos, tenedores, cucharas, cuchillo, cuchillos, tabla de cortar, bandeja de horno, sacacorchos, abrelatas, abridor, t\xe1per, t\xe1pers, tupper, tuppers, vajilla, trapos de cocina, manopla, b\xe1scula de cocina, filtro de agua, pelador, rallador, colador, fiambrera, menaje\nkitchen home tech =60: tostadora, hervidor, batidora, licuadora, cafetera, microondas, freidora de aire, airfryer, air fryer, robot de cocina, thermomix, olla expr\xe9s, sandwichera, exprimidor\nhome tech furniture =300: aspiradora, aspirador, roomba, lavadora, secadora, nevera, frigor\xedfico, refrigeradora, heladera, congelador, lavaplatos, horno, vitrocer\xe1mica, cocina, plancha, ventilador, calefactor, estufa, radiador, aire acondicionado, deshumidificador, humidificador, m\xe1quina de coser, electrodom\xe9stico, electrodom\xe9sticos, detector de humo\nhome housing =45: asistenta, limpiadora, se\xf1ora de la limpieza, chica de la limpieza, persona de la limpieza, empleada del hogar, muchacha\ndecor furniture home =30: vela, velas, jarr\xf3n, marco, marcos, p\xf3ster, cuadro, cuadros, espejo, alfombra, cortinas, cortina, persianas, estores, almohada, almohadas, coj\xedn, cojines, manta, mantas, colcha, edred\xf3n, n\xf3rdico, s\xe1banas, funda n\xf3rdica, toalla, toallas, alfombrilla de ba\xf1o, felpudo, cortina de ducha, mantel, l\xe1mpara, l\xe1mparas, flexo, luces de navidad, despertador, caja de almacenaje, cajas de almacenaje, cesta, decoraci\xf3n, adornos, \xe1rbol de navidad, adornos de navidad, bel\xe9n, papel pintado, perchero\nfurniture =230: sof\xe1, sof\xe1s, sill\xf3n, butaca, silla, sillas, mesa, mesita, mesa de centro, mesa del comedor, escritorio, silla de oficina, estanter\xeda, estanter\xedas, estante, balda, baldas, armario, c\xf3moda, vitrina, mesilla, mesita de noche, cama, somier, colch\xf3n, taburete, taburetes, mueble, muebles, mueble de la tele, cuna\ntools home decor =18: destornillador, tornillos, tuercas, clavos, martillo, brocas, llave inglesa, alicates, sierra, metro para medir, escalera, caja de herramientas, lija, pintura, brocha, brochas, rodillo, pintura de pared, barniz, yeso, masilla, silicona, pegamento fuerte, superglue, cinta americana, cinta aislante, madera, tablas, azulejos, grifo, alcachofa de la ducha, bisagras, tacos de pared, candado, cerradura, copia de llaves, copia de la llave, llaves, enchufe, interruptor, ferreter\xeda, bricolaje, herramientas, herramienta, material de obra\ntools home housing =110: taladro, taladradora, manitas, fontanero, plomero, electricista, cerrajero, pintor, carpintero, alba\xf1il, reparaci\xf3n, reparaciones, arreglo, reforma, t\xe9cnico de la caldera, revisi\xf3n de la caldera, caldera\ngarden home decor =16: planta, plantas, semillas, tierra, tierra para macetas, sustrato, abono de plantas, fertilizante, maceta, macetas, manguera, regadera, pala, rastrillo, tijeras de podar, vivero, jardiner\xeda, jard\xedn, carb\xf3n, carb\xf3n para la barbacoa, c\xe9sped\ngarden home furniture =180: cortac\xe9sped, parrilla, muebles de jard\xedn, sombrilla, jardinero, piscina hinchable\ncrafts hobby fun =13: lana, ovillos, tela, telas, hilo, hilos, agujas, abalorios, lienzo, lienzos, acuarelas, acr\xedlicos, pinturas, ceras, l\xe1pices de colores, pinceles, manualidades, material de manualidades, pegatinas, purpurina, plastilina, arcilla, mercer\xeda, costura\nhobby fun =35: maqueta, maquetas, miniaturas, warhammer, cartas pok\xe9mon, sobres de cartas, cromos, coleccionables, telescopio, clase de cer\xe1mica, clases de cer\xe1mica, cer\xe1mica, clases de baile, clase de baile, clases de cocina, clases de pintura\nfun =12: cine, pel\xedcula, pel\xedculas, peli, pelis, entradas de cine, entrada de cine, entradas del cine, teatro, entradas del teatro, museo, museos, exposici\xf3n, galer\xeda, zoo, zool\xf3gico, acuario, parque de atracciones, parque acu\xe1tico, feria, atracciones, circo, bolos, bolera, minigolf, escape room, sala de escape, karaoke, bingo, recreativos, billar, patinaje, pista de hielo, karts, mon\xf3logo, mon\xf3logos, visita guiada, tour, paseo en barco, loter\xeda, d\xe9cimo, d\xe9cimos, d\xe9cimo de loter\xeda, loter\xeda de navidad, quiniela, primitiva, euromillones, bonoloto, rasca, cup\xf3n, casino, apuesta, apuestas, juego de mesa, juegos de mesa, puzle, puzzle, baraja, cartas, ocio\nfun party =45: concierto, conciertos, entradas del concierto, entrada del concierto, festival, espect\xe1culo, \xf3pera, ballet, musical, entradas, entrada, discoteca, disco, entrada de la discoteca, noche de fiesta, salir de fiesta, fiesta, partido, partido de f\xfatbol, entradas del partido, entradas del f\xfatbol, guardarropa, salir\nparty fun home =18: globos, decoraci\xf3n de fiesta, fuegos artificiales, petardos, platos de papel, fiesta de cumplea\xf1os, cotill\xf3n, confeti, pi\xf1ata, bengalas\nsport fun =35: gimnasio, gym, gimnasia, cuota del gimnasio, yoga, clase de yoga, clases de yoga, pilates, clase de pilates, spinning, entrenador personal, entrenador, nataci\xf3n, clases de nataci\xf3n, piscina, escalada, roc\xf3dromo, boulder, tenis de mesa, clases de tenis, pista de tenis, p\xe1del, pista de p\xe1del, clases de p\xe1del, b\xe1dminton, squash, golf, f\xfatbol, f\xfatbol sala, club de f\xfatbol, artes marciales, karate, k\xe1rate, judo, boxeo, equitaci\xf3n, clases de equitaci\xf3n, esqu\xed, forfait, forf\xe1it, snowboard, surf, clase de surf, clases de surf, inscripci\xf3n de la carrera, carrera, dorsal, marat\xf3n, media marat\xf3n, crossfit\nsport fun =28: bal\xf3n, pelota, pelotas, pala de p\xe1del, pelotas de p\xe1del, raqueta, mancuernas, pesas, esterilla, esterilla de yoga, comba, gafas de nataci\xf3n, gafas de nadar, gorro de piscina, prote\xednas, prote\xedna, creatina, botella de deporte, bolsa de deporte, monopat\xedn, patines, esqu\xeds, cinta de correr, bici est\xe1tica, camiseta de f\xfatbol\noutdoor sport travel fun =45: tienda de campa\xf1a, saco de dormir, hornillo, linterna, frontal, nevera port\xe1til, camping, ca\xf1a de pescar, cebo, licencia de pesca, pesca, kayak, bastones\nbike transit sport car =28: bici, bicicleta, bicis, taller de bicis, arreglo de la bici, c\xe1mara de la bici, candado de la bici, casco, casco de la bici, luces de la bici, bomba de la bici, rueda de la bici, cadena de la bici, patinete el\xe9ctrico, patinete\nfuel car transit =50: gasolina, tanque, llenar el tanque, gasoil, gas\xf3leo, di\xe9sel, combustible, gasolinera, estaci\xf3n de servicio, repostar, repostado, echar gasolina, echado gasolina, echar gasoil, dep\xf3sito lleno, llenar el dep\xf3sito, llenado el dep\xf3sito, llen\xe9 el dep\xf3sito, lleno, nafta, bencina, sin plomo, tanquear\nfuel car transit =15: cargar el coche, carga del coche, recarga del coche, punto de carga, electrolinera\nparking car fuel transit =4: parking, p\xe1rking, aparcamiento, aparcar, aparcado, parqu\xedmetro, zona azul, zona verde, ora, estacionamiento, estacionar, ticket del parking, garaje\ncar fuel transit =9: lavado del coche, lavar el coche, lavado de coche, autolavado, t\xfanel de lavado, lavadero, peaje, peajes, autopista, l\xedquido limpiaparabrisas, ambientador del coche, caseta\ncar fuel transit =180: lavado, coche, carro, taller, mec\xe1nico, reparaci\xf3n del coche, revisi\xf3n del coche, arreglo del coche, cambio de aceite, neum\xe1ticos, neum\xe1tico, ruedas, rueda, ruedas del coche, frenos, pastillas de freno, itv, parabrisas, luna del coche, limpiaparabrisas, escobillas, bater\xeda del coche, aceite del motor, recambios, letra del coche, pr\xe9stamo del coche, plazo del coche, impuesto de circulaci\xf3n, autoescuela, clases de conducir, clase de conducir, pr\xe1ctica de coche, carnet de conducir, gr\xfaa, moto, motocicleta, revisi\xf3n de la moto, casco de la moto\ncar fuel transit gov =70: multa, multas, multa de aparcamiento, multa de tr\xe1fico, multa de velocidad\ninsurance car housing =70: seguro del coche, seguro de coche, seguro de la moto, seguro del auto\ntransit =6: autob\xfas, autobuses, bus, buses, billete de autob\xfas, billete de bus, metro, billete de metro, tranv\xeda, metrob\xfas, bonob\xfas, bono metro, bonometro, bono de metro, bono transporte, abono transporte, abono de transporte, abono mensual, tarjeta de transporte, tarjeta metro, billete, billetes, recarga de la tarjeta de transporte, colectivo, micro, pesero, combi, bicimad, patinete compartido, transporte p\xfablico, pasaje\ntransit =30: tren, trenes, billete de tren, billetes de tren, cercan\xedas, ave, billete de ave, renfe cercan\xedas, ferry, vuelta a casa en tren\ntransit =12: taxi, taxis, carrera de taxi, coche compartido, lanzadera\ntravel transit fun =180: vuelo, vuelos, avi\xf3n, billete de avi\xf3n, billetes de avi\xf3n, pasaje de avi\xf3n, pasajes de avi\xf3n, hotel, hoteles, noche de hotel, hostal, albergue, pensi\xf3n de viaje, casa rural, apartamento de vacaciones, viaje, viajes, vacaciones, escapada, crucero, alojamiento, resort, alquiler de coche, coche de alquiler, seguro de viaje, excursi\xf3n de fin de semana\ntravel transit fun =35: maleta, maletas, facturar maleta, facturaci\xf3n de maleta, equipaje, adaptador de viaje, visado, fotos de carnet, tasa tur\xedstica, souvenir, souvenirs, recuerdos, consigna, taquilla\nkids care =18: pa\xf1ales, pa\xf1al, toallitas del beb\xe9, potitos, potito, leche de f\xf3rmula, leche del beb\xe9, chupete, chupetes, biber\xf3n, biberones, cosas del beb\xe9, cosas para el beb\xe9, baberos, babero, beb\xe9, cosas de los ni\xf1os\nkids =150: carrito, carrito del beb\xe9, cochecito, silla del coche, silla de paseo, trona, vigilabeb\xe9s, guarder\xeda, guarde, canguro, ni\xf1era, pensi\xf3n alimenticia, campamento, campamento de verano, extraescolares, extraescolar, ludoteca\nkids fun =9: parque de bolas, tiovivo\nkids gifts =10: paga de los ni\xf1os, paga de la ni\xf1a, paga del ni\xf1o, paga semanal de los ni\xf1os, ratoncito p\xe9rez\ntoys kids fun gifts =22: juguete, juguetes, lego, legos, mu\xf1eca, mu\xf1eco, mu\xf1ecas, barbie, peluche, peluches, playmobil, coche de juguete, cometa, pompas de jab\xf3n, jugueter\xeda\npets =25: comida para el perro, comida del perro, comida de perro, comida para perros, comida para el gato, comida del gato, comida de gato, comida para gatos, comida de las mascotas, pienso, pienso del perro, pienso del gato, pienso para el perro, pienso para el gato, croquetas del perro, croquetas para el perro, alpiste, comida de peces, comida para peces, comida para los peces, pienso para peces, peces, peces de colores, pez dorado, pez de colores, plantas para el acuario, plantas de acuario, filtro del acuario, filtro para el acuario, bomba del acuario, cosas para el acuario, arena del gato, arena para el gato, arena de gato, arenero, chuches del perro, chuches para el perro, premios para el perro, correa, correa del perro, collar del perro, juguete del perro, juguete para el perro, juguete del gato, bolsitas para el perro, cama del perro, cama para el perro, rascador, tienda de mascotas, tienda de animales, heno, antiparasitario, antipulgas, pecera, mascota, mascotas, perro, perra, gato, gata, gatito, cachorro, h\xe1mster, conejo, caballo, pienso del caballo, herrador, herraduras, jaula\npets health =70: veterinario, veterinaria, vete, vacuna del perro, vacunas del perro, vacuna del gato, peluquer\xeda canina, peluquero del perro, paseador de perros, residencia canina, guarder\xeda canina, adiestrador, seguro del perro\nhealth care =12: medicina, medicinas, medicamento, medicamentos, medicaci\xf3n, receta, recetas, analg\xe9sicos, aspirina, aspirinas, ibuprofeno, paracetamol, jarabe, jarabe para la tos, spray nasal, colirio, tiritas, vendas, curitas, vitaminas, vitamina, suplementos, antibi\xf3tico, antibi\xf3ticos, term\xf3metro, antihistam\xednico, pastillas, pastillas para la garganta, p\xedldora, p\xedldoras, farmacia, botica, botiqu\xedn, test de embarazo, test de covid, l\xedquido de lentillas, pomada, tapones para los o\xeddos, inhalador, magnesio, mascarillas\nhealth =65: m\xe9dico, m\xe9dicos, doctor, doctora, consulta, consulta m\xe9dica, consulta del m\xe9dico, hospital, cl\xednica, dentista, dentistas, odont\xf3logo, limpieza dental, limpieza de boca, empaste, endodoncia, corona dental, ortodoncia, ortodoncista, brackets, implante, terapia, terapeuta, psic\xf3logo, psic\xf3loga, psiquiatra, fisio, fisioterapia, fisioterapeuta, quiropr\xe1ctico, dermat\xf3logo, dermat\xf3loga, \xf3ptica, \xf3ptico, oculista, oftalm\xf3logo, revisi\xf3n de la vista, lentillas, lentes de contacto, radiograf\xeda, resonancia, an\xe1lisis de sangre, anal\xedtica, vacuna, vacunas, operaci\xf3n, cirug\xeda, urgencias, ambulancia, ginec\xf3logo, ginec\xf3loga, pediatra, pod\xf3logo, oste\xf3pata, acupuntura, aud\xedfono, muletas, traumat\xf3logo, nutricionista, logopeda\nhealth =160: gafas, gafas nuevas, gafas graduadas, lentes, anteojos\nsubs =12: suscripci\xf3n, suscripciones, suscripci\xf3n mensual, streaming, vpn, almacenamiento en la nube, suscripci\xf3n del peri\xf3dico, membres\xeda, patreon, hosting, dominio, antivirus\nphone subs housing =18: factura del m\xf3vil, factura del tel\xe9fono, factura del celular, recibo del m\xf3vil, tarifa del m\xf3vil, tarifa m\xf3vil, contrato del m\xf3vil, l\xednea del m\xf3vil, sim, tarjeta sim, saldo del m\xf3vil, recarga del m\xf3vil, recarga del celular, recargar el m\xf3vil, datos m\xf3viles, m\xf3vil, celular, tel\xe9fono\nsubs housing tech =40: internet, factura de internet, wifi, fibra, fibra y m\xf3vil, adsl, tel\xe9fono fijo, l\xednea fija\nhousing =800: alquiler, alquiler del piso, renta, renta del piso, hipoteca, cuota de la hipoteca, piso, apartamento, departamento, habitaci\xf3n, alquiler de la habitaci\xf3n, fianza, arriendo, entrada del piso\npower housing =70: luz, factura de la luz, cuenta de la luz, cuenta del gas, recibo de la luz, electricidad, factura de la electricidad, gas, factura del gas, recibo del gas, bombona, bombona de butano, butano, calefacci\xf3n, luz y gas, gas natural\nhousing =45: agua del piso, factura del agua, cuenta del agua, recibo del agua, comunidad, gastos de comunidad, cuota de la comunidad, recibo de la comunidad, comunidad de vecinos, basuras, tasa de basuras, tasa de basura, ibi, contribuci\xf3n, mudanza, cami\xf3n de mudanza, trastero, alarma, recibo, recibos, factura, facturas, expensas, administraci\xf3n\ninsurance housing =60: seguro, seguros, seguro de hogar, seguro del hogar, seguro de la casa, seguro de vida, seguro de responsabilidad civil, seguro del piso\ninsurance health =60: seguro m\xe9dico, seguro de salud, seguro dental, mutua, mutua m\xe9dica\ngifts =30: regalo, regalos, regalito, regalo de cumplea\xf1os, regalo de navidad, regalos de navidad, regalos de reyes, regalo de reyes, reyes, regalo de boda, regalo de bodas, boda, tarjeta regalo, cheque regalo, amigo invisible, detalle, detallito, regalo del d\xeda de la madre, regalo del d\xeda del padre, bautizo, comuni\xf3n\ngifts home =22: flores, ramo, ramo de flores, rosas, tulipanes, florister\xeda, florista\ngifts =4: tarjeta de cumplea\xf1os, tarjeta de felicitaci\xf3n, tarjeta de navidad, postal, postales, papel de regalo, bolsa de regalo\ngifts gov =20: donaci\xf3n, donaciones, donativo, limosna, ong, iglesia, colecta, mendigo, crowdfunding\nsmoke food fun =6: tabaco, cigarrillos, cigarros, cajetilla, cajetilla de tabaco, paquete de tabaco, paquete de cigarrillos, estanco, papel de liar, tabaco de liar, filtros, mechero, encendedor, vaper, vapeador, l\xedquido para vapear, puro, puros, cachimba, shisha, cannabis\npost office home =7: sello, sellos, env\xedo, env\xedos, gastos de env\xedo, paquete, paquetes, mensajero, mensajer\xeda, correos, carta certificada, burofax\ngov housing =50: gestor, gestor\xeda, asesor, asesor\xeda, abogado, abogada, notario, notar\xeda, pasaporte, renovaci\xf3n del pasaporte, dni, renovar el dni, certificado, partida de nacimiento, comisi\xf3n, comisi\xf3n del banco, comisiones, comisiones del banco, intereses, tasa, tasas, tr\xe1mite, cuota de aut\xf3nomos, aut\xf3nomos, seguridad social, sindicato\ngov housing =250: impuestos, impuesto, declaraci\xf3n de la renta, irpf, iva, hacienda\nsavings =100: etf, fondo indexado, fondo de inversi\xf3n, fondos, acciones, cripto, criptomonedas, bitcoin, plan de pensiones, inversi\xf3n\nincome =1800: n\xf3mina, sueldo, salario, paga extra, pensi\xf3n, jubilaci\xf3n, quincena, aguinaldo\nincome =250: bonus, bono del trabajo, prima, trabajo extra, trabajillo, chapuza, comisi\xf3n de ventas, paro, prestaci\xf3n por desempleo, prestaci\xf3n, subsidio, ayuda del estado, beca, dividendo, dividendos, horas extra, derechos de autor, finiquito, ayuda del alquiler\n",s)})
x($,"f5f","dV7",()=>D.dK("vuelta asi yo tu el ella nosotros nosotras ellos ellas usted ustedes me te se nos os le les lo la los las mi mis su sus nuestro nuestra mio mia\nun una unos unas uno este esta esto estos estas ese esa eso esos esas aquel aquella aquello otro otra otros otras algun alguna algo alguno mismo misma mismos mismas\nde del en a al con por para desde hasta sin sobre entre hacia segun como contra tras ante bajo\ny e o u ni pero sino que porque pues si no ya tambien tampoco ademas luego despues entonces mas menos muy tan tanto mucho mucha muchos muchas poco poca todo toda todos todas cada solo solamente nada casi aproximadamente unicamente bastante alrededor mas_o_menos\nhe ha hemos han has habia haber hube hay hubo hacer hecho hago hice hizo hicimos hacemos\nsoy es son era eran fue fueron sido ser sera seria serian esta estan estaba estaban estuve estuvo estuvimos estado estar estoy estamos estando siendo\ngaste gasto gastos gastado gastar gastamos gastando gastaron pague pago pagos pagado pagar pagamos pagando pagaron pag\xf3 compre comprado comprar compramos comprando compraron costo costado costar costaron cuesta cuestan cobraron cobro valio valia vale valen valido dejado deje dejamos dejo\ncogido coger cogi cogimos pillado pille pillar pillamos llevado lleve llevar llevamos tomado tome tomar tomamos tomando ido ir voy vamos iba fui fuimos vuelto venir vine venido traido traje traer\npuesto poner pon pongo ponme ponle ponlo ponla puse apunta apuntar apuntame apuntalo anota anotar anotame anade anadir anademe agrega agregar agregame registra registrar mete meter metido meteme guarda_esto quiero quisiera querria queria necesito necesitaba tengo tenia tenido tener tuve tuvimos tuvo puedes puede podrias podria puedo dame\npedido pedir pedi pedimos encargado encargue salido sali salio salieron salimos sale salen tocado toco toca subio subido\nhoy ayer anteayer antier anoche manana tarde noche mediodia madrugada dia dias semana semanas mes meses ano anos ahora antes pronto temprano momento rato vez veces pasado pasada proximo proxima siguiente ultimo ultima ultimos ultimas primero primera primer segundo segunda tercero tercera\nlunes martes miercoles jueves viernes sabado domingo finde\nenero febrero marzo abril mayo junio julio agosto septiembre setiembre octubre noviembre diciembre\neuro euros eur centimo centimos centavo centavos pavo_moneda pavos pelas dolar dolares peso pesos sol soles total totales importe precio cantidad cuenta_total suma\neh em ehm mmm hmm ah ay oh uy bueno vale ok okay venga hola gracias favor oye mira ver vamos digamos digo perdon espera perdona claro exacto exactamente bien mal creo supongo imagino quizas quiz\xe1 igual seguro_que sabes verdad vaya jo joder hostia ostras uff uf puf\nnuevo nueva nuevos nuevas viejo vieja bueno buena buenos buenas gran grande grandes pequeno pequena caro cara baratos barato barata rico rica rapido rapida bonito bonita par\ndonde cuando quien cual cuanto cuantos cuanta cuantas aqui alli ahi alla cerca dentro fuera\ntienda sitio lugar mi_casa sitios tiendas\nmarido mujer novio novia\npersona personas gente\ntarjeta debito credito visa\nunidad unidades paquete_de bolsa cosa\ndinero gastarme comprarme comprarle\n"))
x($,"fh7","dcy",()=>D.dK("subelo subela bajalo bajala dado dio di doy dimos dar dieron da enviado envie envio enviar mandado mande mandar mando transferido transferi transferir transferencia prestado preste presto prestar devuelto devolvi devolvio devolver devolvieron debo debe debia regalado regale cobrado cobre cobramos cobrar ganado gane ganamos vendido vendi vender encontrado encontre recibido recibi ingresado ingrese ingreso ingresar ingresaron donado done perdido perdi alquilado alquile arreglado arregle reservado reserve invitado invite reparado repare ido visitado visto usado renovado renove contratado\nsaque sacado sacar saca saco retire retirado retirar retirada cajero reintegro extraje deposite depositado depositar deposito recargue recargado recargar recarga recargo cargue cargado mueve movi movido mover muevo transfiere transfiero pasa pase paso pasar pasado_v traspasa traspase traspasado traspasar traspaso ahorre ahorrado ahorrar ahorra aparte apartado apartar aparta guarde guardado guardar guarda guardo echa echado eche envia envio invierto invertido inverti meti mete metido repartido celebrado celebramos tocado llevado llenado llene lleno descuento rebaja oferta propina reserva total pago fijo mensual \n"))
x($,"fh_","e43",()=>B.c("(?<![a-z])(?:nomina|sueldo|salario|paga extra|(?:he |hemos )?cobrado|cobre|cobramos|(?:me|nos) (?:ha |han )?(?:pagado|pagaron|pago|pagan|paga|dieron|dio|dado|da|devuelto|devolvieron|devolvio|devuelve|devuelven|devolvera|devolveran|ingresaron|ingresado|ingreso|transferido|transfirio|transfirieron|abonado|abonaron|enviado|envio|enviaron|mandado|mando|mandaron|presto|prestado|prestaron|regalo|regalado|regalaron|reembolsado|reembolsaron|tocado|toco|hizo|hecho|debia|debian)(?! (?:un |una )?(?:descuento|rebaja))|devolucion|devoluciones|reembolso|reintegro_dinero|cashback|he devuelto|devolvi|vendi|vendido|venta de|he ganado|gane|ganado|ganamos|premio|encontre|encontrado|ingreso de|ingreso|ingresos|herede|herencia|entrada de dinero|propinas del trabajo|beca|subsidio|paro(?! de)|recibi|he recibido|recibido|me entraron|han entrado|dividendos?)(?![a-z])",!0,!1,!1))
x($,"fh5","e48",()=>B.c("(?<![a-z])(?:le|les) (?:he |hemos )?(?:di|dado|doy|dimos|devuelto|devolvi|devolvimos|pague|pagado|preste|prestado|deje|dejado|mande|mandado|envie|enviado|hice|hecho|transferi|transferido|regale|regalado|debia)|(?:he |hemos )?(?:prestado|preste) (?!me)|(?:me|nos) (?:ha |han )?(?:cobrado|cobraron|cobro|cobran|costo|costado)|gastado|gaste|ingreso en el gimnasio(?![a-z])",!0,!1,!1))})()};
(a=>{a["Nwg6d5BY5El0X0Mm6pd0mPvG7DA="]=a.current})($__dart_deferred_initializers__);