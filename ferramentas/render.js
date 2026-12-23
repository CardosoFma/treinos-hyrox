// Boneco de ação em 3D: modelo por funções de distância, renderizado na placa de vídeo.
// Unidades: as mesmas das poses (200 x 200). x = frente, y = cima, z = lado da câmera.
const FRAG = eq => `#version 300 es
precision highp float; precision highp int;
#define EQ ${eq}
out vec4 cor;
uniform vec2 res, jit; uniform float semente;
uniform vec3 H; uniform float T, TP, TH; uniform vec3 NB, HC;
uniform vec3 S[2], E[2], W[2], EF[2], HA[2], HN[2], HK[2]; uniform float TS[2], aberta;
uniform vec3 J[2], K[2], A[2]; uniform float FA[2];
uniform vec3 Q[6];

float rc(vec3 p, vec3 a, vec3 b, float r1, float r2){
  vec3 ba=b-a; float l2=dot(ba,ba), rr=r1-r2, a2=l2-rr*rr, il2=1./l2; vec3 pa=p-a; float y=dot(pa,ba), z=y-l2; vec3 q=pa*l2-ba*y;
  float x2=dot(q,q), y2=y*y*l2, z2=z*z*l2, k=sign(rr)*rr*rr*x2;
  if(sign(z)*a2*z2>k) return sqrt(x2+z2)*il2-r2;
  if(sign(y)*a2*y2<k) return sqrt(x2+y2)*il2-r1;
  return (sqrt(x2*a2*il2)+y*rr)*il2-r1;
}
float cap(vec3 p, vec3 a, vec3 b, float r){ vec3 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r; }
float el(vec3 p, vec3 r){ float k0=length(p/r), k1=length(p/(r*r)); return k0*(k0-1.)/max(k1,1e-4); }
float bx(vec3 p, vec3 b, float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
float cz(vec3 p, float h, float r, float k){ vec2 d=abs(vec2(length(p.xy),p.z))-vec2(r,h)+k; return min(max(d.x,d.y),0.)+length(max(d,0.))-k; } // cilindro no eixo z
float un(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float cut(float a, float b, float k){ return -un(-a,b,k); } // a menos b
float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ruido(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec3 loc(vec3 p, vec3 o, float t){ p-=o; float s=sin(t), c=cos(t); return vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); } // x frente, y ao longo do tronco
void m(inout vec2 r, float d, float id){ if(d<r.x) r=vec2(d,id); }
// materiais: 1 pele 2 camiseta 3 short 4 cabelo 5 tenis 6 sola 7 articulacao 8 olho 9 borracha 10 aço 11 destaque 12 lona 13 corda 14 pintura preta 15 detalhe tenis 16 meia 17 labio

vec2 corpo(vec3 p){
  vec2 r=vec2(1e3,0.);
  vec3 q=loc(p,H,T), g=loc(p,H,TP); vec3 s=vec3(q.xy,abs(q.z)), gs=vec3(g.xy,abs(g.z));
  // tronco
  float tr=el(s-vec3(-.3,29.5,0),vec3(9.2,14.5,13.4));
  tr=un(tr,el(s-vec3(.2,14.5,0),vec3(7.7,14.,10.9)),5.);
  tr=un(tr,el(s-vec3(4.5,35.4,6.4),vec3(3.7,5.2,7.6)),2.8);          // peitoral
  tr=un(tr,el(s-vec3(-3.8,28.,9.2),vec3(4.8,12.,5.2)),3.);           // dorsal
  tr=un(tr,rc(s,vec3(-2.,48.,0.),vec3(-1.5,42.8,12.5),4.4,3.8),4.);  // trapézio
  for(int i=0;i<3;i++) tr=un(tr,el(s-vec3(6.1,24.4-float(i)*5.4,2.9),vec3(1.9,2.7,2.9)),1.);  // abdômen
  tr+= .32*smoothstep(1.4,.0,s.z)*smoothstep(4.,9.,abs(q.x));       // linha central
  float pv=el(gs-vec3(-.3,2.,0),vec3(7.8,8.6,10.3));
  pv=un(pv,el(gs-vec3(-3.6,-1.8,5.),vec3(5.7,7.,5.6)),2.);          // glúteos
  float pele=1e3, junt=1e3, camis=tr, shorts=pv-.9, meia=1e3;
  // pernas
  for(int i=0;i<2;i++){
    float sd=i==0?1.:-1.;
    vec3 a=normalize(K[i]-J[i]), f=normalize(vec3(-a.y,a.x,0)), o=(J[i]+K[i])*.5; vec3 l=vec3(dot(p-o,f),dot(p-o,a),(p.z-o.z)*sd);
    float cx=rc(p,J[i],K[i],8.4,5.);
    cx=un(cx,el(l-vec3(2.3,-1.5,.6),vec3(6.3,15.5,6.4)),2.);
    cx=un(cx,el(l-vec3(2.2,10.5,-3.3),vec3(3.3,6.2,3.)),1.6);
    cx=un(cx,el(l-vec3(2.,8.6,3.6),vec3(3.2,7.6,2.8)),1.6);
    cx=un(cx,el(l-vec3(-3.4,1.,.3),vec3(4.8,14.,5.3)),2.);
    vec3 b=normalize(A[i]-K[i]), f2=normalize(vec3(-b.y,b.x,0)); vec3 k=vec3(dot(p-K[i],f2),dot(p-K[i],b),(p.z-K[i].z)*sd);
    float cn=rc(p,K[i],A[i],4.5,2.9);
    cn=un(cn,el(k-vec3(-2.9,10.5,2.),vec3(3.9,9.6,3.3)),1.4);
    cn=un(cn,el(k-vec3(-2.7,11.8,-2.2),vec3(3.9,9.8,3.2)),1.4);
    cn=un(cn,el(k-vec3(1.7,12.,.9),vec3(2.5,11.,2.7)),1.6);
    float jo=length(p-K[i])-4.9; vec3 fk=normalize(f+f2); vec3 pk=p-K[i]-fk*3.6; jo=un(jo,length(pk)-2.7,1.5);
    pele=min(pele,un(un(cx,jo,1.1),cn,1.1));
    junt=min(junt,max(cz(p-K[i]+vec3(0,0,0),5.75,2.5,.35),-cz(p-K[i],7.,.9,.1)));   // pino do joelho
    float ba=dot(p-J[i],a);
    float pr=rc(p,J[i],J[i]+a*21.,9.7,9.5)+.22*sin(ba*.8+l.z*.5+l.x*.4)*smoothstep(3.,18.,ba);
    shorts=un(shorts,max(pr,ba-19.),3.5);
    // tênis
    float t=FA[i]; vec3 z=p-A[i]; vec3 u=vec3(z.x*cos(t)-z.y*sin(t), z.x*sin(t)+z.y*cos(t), z.z*sd);
    float larg=mix(3.5,4.5,smoothstep(-4.,9.,u.x))-.9*smoothstep(10.,16.,u.x);
    float tn=el(u-vec3(5.6,-1.7,.2),vec3(10.4,3.9,4.5)); tn=un(tn,rc(u,vec3(-2.,-1.2,0),vec3(-1.,3.6,0),4.1,3.7),3.2); tn=max(tn,-(u.y+3.4));
    tn=cut(tn,rc(u,vec3(-.6,4.4,0),vec3(0,12.,0),3.2,3.4),.6);
    float so=bx(u-vec3(4.7,-3.6+.012*max(u.x-8.,0.)*max(u.x-8.,0.),.1),vec3(11.2,1.35,larg),1.2);
    m(r,tn,5.); m(r,so,6.);
    float cad=1e3; for(int j=0;j<4;j++){ float x=2.6+float(j)*1.75; cad=min(cad,cap(u,vec3(x,2.9-float(j)*.62,-1.9),vec3(x+.35,2.9-float(j)*.62,1.9),.36)); } m(r,cad,6.);
    meia=min(meia,max(rc(p,K[i],A[i],4.75,3.35),dot(A[i]-p,b)-9.5));
  }
  // braços
  for(int i=0;i<2;i++){
    float sd=i==0?1.:-1.;
    vec3 a=normalize(E[i]-S[i]), f=normalize(EF[i]-a*dot(EF[i],a)), w=cross(a,f), o=(S[i]+E[i])*.5; vec3 l=vec3(dot(p-o,f),dot(p-o,a),dot(p-o,w));
    float br=rc(p,S[i],E[i],4.9,3.6);
    br=un(br,el(l-vec3(1.9,1.4,0),vec3(3.5,8.2,3.7)),1.);
    br=un(br,el(l-vec3(-1.9,-.6,0),vec3(3.5,9.2,4.1)),1.2);
    float dl=el(l-vec3(.2,-9.,0),vec3(5.7,8.,5.7));
    vec3 b=normalize(W[i]-E[i]), f2=normalize(f-b*dot(f,b)+b*1e-3), w2=cross(b,f2); vec3 k=vec3(dot(p-E[i],f2),dot(p-E[i],b),dot(p-E[i],w2));
    float an=rc(p,E[i],W[i],3.6,2.35);
    an=un(an,el(k-vec3(.9,7.6,1.3),vec3(3.2,8.6,3.4)),1.); an=un(an,el(k-vec3(-.6,7.,-1.5),vec3(3.1,8.4,3.1)),1.);
    float ct=length(p-E[i])-3.75;
    float bra=un(un(un(br,dl,1.),ct,.8),an,.8);
    // mão
    vec3 h=p-W[i]; vec3 c=vec3(dot(h,HA[i]),dot(h,HN[i]),dot(h,HK[i])); c.z*=TS[i];
    float mao=bx(c-vec3(3.6,.1,0),vec3(3.6,1.5,3.2),1.3); mao=un(mao,rc(c,vec3(-.5,0,0),vec3(2.,0,0),2.3,2.1),1.5);
    for(int j=0;j<4;j++){ float z=(float(j)-1.5)*1.68, e=1.-.12*abs(float(j)-1.2); vec3 b0=vec3(6.5,.1,z), b1, b2, b3;
      if(aberta>.5){ b1=b0+vec3(2.9*e,.25,0.); b2=b1+vec3(2.1*e,.5,0.); b3=b2+vec3(1.4*e,.6,0.); } else { b1=b0+vec3(1.1,2.9,0.); b2=b1+vec3(-2.2,1.7,0.); b3=b2+vec3(-1.9,-.9,0.); }
      mao=un(mao,min(cap(c,b0,b1,.93),min(cap(c,b1,b2,.87),cap(c,b2,b3,.8))),.45); }
    vec3 d1=aberta>.5?vec3(4.4,1.2,5.):vec3(4.6,2.8,3.6), d2=aberta>.5?vec3(6.9,1.7,5.7):vec3(6.6,4.5,1.6);
    mao=un(mao,min(cap(c,vec3(1.6,.3,2.4),d1,1.12),cap(c,d1,d2,.95)),.7);
    pele=min(pele,min(bra,mao));
    float eixo=dot(p-E[i],w2); vec3 pe=p-E[i]-w2*eixo; vec2 dc=abs(vec2(length(pe),eixo))-vec2(1.9,4.3);
    junt=min(junt,max(min(max(dc.x,dc.y),0.)+length(max(dc,0.))-.2,.0+.75-length(pe)));  // pino do cotovelo
    vec3 pw=p-mix(W[i],E[i],.02); float aw=dot(pw,b); junt=min(junt,max(length(pw-b*aw)-2.62,abs(aw)-.55));
  }
  // cabeça
  vec3 c=loc(p,HC,TH)*1.05; vec3 cs=vec3(c.xy,abs(c.z));
  float pesc=un(rc(p,NB-vec3(0,2.,0),HC-vec3(0,3.,0),5.2,4.7),el(s-vec3(-1.,46.,2.6),vec3(3.4,6.,3.)),2.);
  float cran=el(c-vec3(-1.2,3.,0),vec3(9.3,8.6,7.5));
  float fc=un(cran,el(c-vec3(2.4,-2.6,0),vec3(6.1,8.6,5.8)),2.4);
  fc=un(fc,rc(cs,vec3(5.6,-8.8,0.),vec3(-1.6,-5.4,5.),2.3,1.7),2.2);             // mandíbula
  fc=un(fc,rc(cs,vec3(7.1,2.5,0.),vec3(6.,2.9,4.4),1.25,1.),1.4);                // sobrancelha
  fc=un(fc,el(cs-vec3(5.6,-1.8,4.),vec3(2.4,1.7,1.9)),1.6);                      // maçã do rosto
  fc=cut(fc,el(cs-vec3(8.6,.7,2.9),vec3(1.9,1.25,1.75)),.9);
  fc=un(fc,rc(c,vec3(7.6,1.6,0),vec3(9.9,-2.2,0),.75,1.15),.9); fc=un(fc,length(cs-vec3(8.9,-2.5,1.05))-.85,.6);
  float ore=el(cs-vec3(-.9,-.4,7.),vec3(1.9,2.9,.95)); ore=cut(ore,el(cs-vec3(-.6,-.2,8.),vec3(1.1,1.9,.7)),.4); fc=un(fc,ore,.5);
  fc=cut(fc,el(c-vec3(9.,-5.35,0),vec3(1.8,.22,2.3)),.35);
  pele=min(pele,un(pesc,fc,.7));
  float lab=min(el(c-vec3(7.95,-4.85,0),vec3(1.05,.6,2.05)),el(c-vec3(7.75,-5.95,0),vec3(1.1,.7,1.8)));
  float olho=length(cs-vec3(6.35,.65,2.85))-1.5;
  float cab=cran-.75-.22*ruido(c*vec3(2.2,2.2,2.2)); 
  cab=cut(cab,length(c-vec3(11.2,-3.6,0))-12.6,.35); cab=max(cab,-(c.y+4.2+.25*c.x)); cab=cut(cab,el(cs-vec3(-.7,-.9,7.4),vec3(2.7,3.5,2.6)),.3);
  // roupa
  float ca=camis-.6-.14*ruido(q*.42)-.10*sin(q.y*.9+q.x*.6)*smoothstep(20.,8.,q.y);
  ca=cut(ca,el(s-vec3(0,42.5,18.4),vec3(9.5,11.5,7.2)),.5); ca=cut(ca,el(q-vec3(2.,50.5,0),vec3(13.,9.,7.6)),.5); ca=max(ca,q.y-52.); ca=max(ca,5.-q.y);
  pele=min(pele,tr);
  shorts=max(shorts,g.y-9.4);
  m(r,pele,1.); m(r,junt,7.); m(r,ca,2.); m(r,shorts,3.); m(r,cab,4.); m(r,olho,8.); m(r,lab,17.); m(r,meia,16.);
  return r;
}
float eixoCil(vec3 p, vec3 o, vec3 a, float h, float r, float k){ p-=o; float t=dot(p,a); vec2 d=abs(vec2(length(p-a*t),t))-vec2(r,h)+k; return min(max(d.x,d.y),0.)+length(max(d,0.))-k; }
void halter(inout vec2 r, vec3 p, vec3 o, vec3 a){
  p-=o; float t=dot(p,a); vec3 b=normalize(cross(a,vec3(.13,.2,.97))), c=cross(a,b); vec2 h=abs(vec2(dot(p,b),dot(p,c)));
  m(r,max(length(h)-1.25,abs(t)-7.),10.);
  float hx=max(h.x*.866+h.y*.5,h.y)-6.3, ta=abs(t)-9.6; vec2 d=vec2(hx,abs(ta)-3.6)+.9; m(r,min(max(d.x,d.y),0.)+length(max(d,0.))-.9,9.);
  d=vec2(length(h)-3.6,abs(abs(t)-13.2)-.25); m(r,min(max(d.x,d.y),0.)+length(max(d,0.)),11.);
}
vec2 equip(vec3 p){
  vec2 r=vec2(1e3,0.);
#if EQ==1
  vec3 q=p-Q[0]; float z=abs(q.z), R=length(q.xy);
  m(r,cz(q,53.,1.05,.2),10.); m(r,cz(vec3(q.xy,z-44.),9.,1.9,.3),10.);
  float pl=cz(vec3(q.xy,z-39.),2.4,18.5,.8); pl=max(pl,-(cz(vec3(q.xy,z-41.6),1.1,14.5,.5))); pl=min(pl,cz(vec3(q.xy,z-39.),1.6,15.,.3)); m(r,pl,9.);
  m(r,cz(vec3(q.xy,z-39.6),2.2,5.6,.4),10.); m(r,max(abs(R-10.4)-1.,abs(z-40.3)-.75),11.); m(r,cz(vec3(q.xy,z-44.2),1.6,3.2,.4),14.);
#elif EQ==2
  halter(r,p,Q[0],Q[2]); halter(r,p,Q[1],Q[3]);
#elif EQ==3
  halter(r,p,Q[0],Q[2]);
#elif EQ==4 || EQ==11
  for(int i=0;i<(EQ==4?2:1);i++){ vec3 q=p-Q[i]; if(EQ==11){ vec3 c=-Q[2]; q=vec3(q.z,dot(q,c),dot(q.xy,vec2(c.y,-c.x))); } vec3 b=q+vec3(0,15.,0); float d=el(b,vec3(8.9,8.7,8.9)); d=max(d,-(b.y+7.6)); 
    vec3 h=q+vec3(0,5.2,0); vec2 t=vec2(length(vec2(h.x*.92,h.y))-5.2,h.z); d=un(d,length(t)-1.35,1.2); m(r,d,14.); m(r,max(abs(length(b.xy)-4.6)-.5,abs(abs(b.z)-7.55)-.35),11.); m(r,eixoCil(b,vec3(0),vec3(0,0,1),8.95,3.,.2),11.); }
#elif EQ==5
  vec3 q=p-Q[0]; float z=abs(q.z); float d=rc(vec3(q.xy,z),vec3(0),vec3(-.4,-2.2,20.),8.3,7.2)-.35*ruido(q*.45)-.12*sin(q.z*1.1+q.x*.4); m(r,d,12.);
  m(r,max(d-.35,abs(z-13.)-1.3),11.); m(r,max(d-.45,abs(z-25.2)-.8),9.); vec3 h=vec3(q.x+4.,q.y-7.2,z-6.); m(r,max(length(vec2(length(h.yz)-3.4,h.x))-.7,-h.y-1.),9.);
#elif EQ==6
  vec3 q=p-Q[0]; float d=length(q)-13.; vec3 a=abs(q); d+=.28*smoothstep(.55,.0,abs(a.x-a.y*.7))+.28*smoothstep(.55,.0,abs(q.z)); m(r,d,9.); m(r,max(length(q)-13.12,abs(q.y+1.)-1.7),11.);
  vec3 w=p-vec3(196.,0,-8.); m(r,bx(w-vec3(0,96.,0),vec3(2.4,97.,2.4),.5),14.); m(r,bx(w-vec3(0,1.,0),vec3(9.,1.,9.),.5),14.);
  vec3 g=w-vec3(-3.6,166.,0); vec2 e=abs(vec2(length(g.yz),g.x))-vec2(15.,1.)+.4; m(r,min(max(e.x,e.y),0.)+length(max(e,0.))-.4,6.); e=abs(vec2(length(g.yz)-9.,g.x+.6))-vec2(2.,.7); m(r,min(max(e.x,e.y),0.)+length(max(e,0.)),11.);
#elif EQ==7
  vec3 w=p-vec3(172.,0,0); m(r,bx(w-vec3(0,1.6,0),vec3(23.,1.6,15.),.8),14.); m(r,bx(w-vec3(1.,80.,0),vec3(3.6,79.,4.6),1.),14.);
  vec3 f=w-vec3(1.,140.,0); m(r,cz(f,5.6,20.,1.6),14.); m(r,max(abs(length(f.xy)-15.5)-.6,abs(abs(f.z)-5.6)-.5),10.); m(r,max(abs(length(f.xy)-11.)-.6,abs(abs(f.z)-5.6)-.5),10.); m(r,cz(f,6.6,4.2,.5),11.);
  m(r,bx(w-vec3(-5.,170.,0),vec3(13.,2.6,12.),1.2),14.); m(r,bx(w-vec3(-9.,118.,0),vec3(1.4,7.,8.),.8),9.); m(r,bx(w-vec3(-10.1,118.,0),vec3(.6,5.4,6.4),.3),10.);
  for(int i=0;i<2;i++){ vec3 o=vec3(157.,168.,i==0?9.:-9.); m(r,cap(p,o,Q[i],.42),13.); m(r,cap(p,Q[i]-Q[i+2]*5.6,Q[i]+Q[i+2]*5.6,1.35),11.); }
#elif EQ==8
  m(r,bx(p-vec3(84.,26.,0),vec3(74.,2.2,2.6),.7),10.); m(r,bx(p-vec3(84.,28.6,0),vec3(74.,.7,1.4),.2),14.);
  m(r,cap(vec3(p.xy,abs(p.z)),vec3(16.,25.,0),vec3(12.,1.6,13.),1.7),14.); m(r,cap(vec3(p.xy,abs(p.z)),vec3(160.,25.,0),vec3(166.,1.6,15.),1.9),14.);
  vec3 f=p-vec3(174.,46.,0); m(r,cz(f,7.,22.,2.),14.); m(r,max(abs(length(f.xy)-17.)-.6,abs(abs(f.z)-7.)-.5),10.); m(r,max(abs(length(f.xy)-12.)-.6,abs(abs(f.z)-7.)-.5),10.); m(r,cz(f,8.,4.6,.5),11.);
  m(r,cap(p,vec3(160.,52.,0),vec3(150.,84.,0),1.2),14.); m(r,bx(loc(p,vec3(149.,86.,0),-.35),vec3(1.2,5.,6.6),.7),14.); m(r,bx(loc(p,vec3(147.7,86.,0),-.35),vec3(.4,3.8,5.2),.2),10.);
  vec3 s=p-vec3(Q[1].x,31.4,0); m(r,bx(s,vec3(7.5,1.8,10.),1.6),9.); m(r,bx(s+vec3(0,3.,0),vec3(6.,1.4,4.),.4),10.);
  m(r,bx(loc(vec3(p.xy,abs(p.z)),vec3(137.,31.,9.),.75),vec3(9.5,1.,4.6),.6),14.);
  m(r,cap(p,vec3(158.,58.,0),Q[0],.42),13.); m(r,cap(p,Q[0]-vec3(0,0,17.),Q[0]+vec3(0,0,17.),1.3),11.);
#elif EQ==9 || EQ==10
  #if EQ==9
  float X=160.;
  #else
  float X=178.;
  #endif
  vec3 q=p-vec3(X,0,0); float z=abs(q.z), xx=abs(q.x);
  float alt= EQ==9 ? 47. : 30.;
  m(r,un(bx(vec3(q.x,q.y-2.2,z-16.),vec3(30.,2.2,2.6),1.),1e3,1.),10.); m(r,cap(vec3(q.x,q.y,z),vec3(-29.,3.,16.),vec3(-35.,8.,16.),2.3),10.);
  m(r,bx(q-vec3(0,6.,0),vec3(22.,1.6,17.),.5),14.); m(r,cap(vec3(xx,q.y,z),vec3(20.,5.,14.),vec3(20.,alt*2.,14.),1.9),10.); m(r,cap(vec3(xx,q.y,z),vec3(20.,alt*2.-15.,14.),vec3(20.,alt*2.+.5,14.),2.25),11.);
  m(r,bx(vec3(xx-20.,q.y-22.,q.z),vec3(1.4,1.6,14.),.4),10.);
  float R=length(q.xz); for(int i=0;i<3;i++){ vec3 e=q-vec3(0,10.6+float(i)*5.4,0); vec2 d=abs(vec2(length(e.xz),e.y))-vec2(15.5,2.3)+.8; float dd=min(max(d.x,d.y),0.)+length(max(d,0.))-.8; m(r,dd,i==1?11.:9.); }
  m(r,max(R-2.2,abs(q.y-18.)-14.),10.);
  #if EQ==10
  vec3 g0=vec3(X-24.,12.,0); m(r,cap(p,g0,Q[0],1.05)+.12*sin(dot(p,normalize(Q[0]-g0))*2.2+p.z*2.),13.); m(r,cap(p,Q[0],Q[1],1.05),13.); m(r,cap(p,Q[1],Q[2],1.05),13.); m(r,cap(p,Q[2],Q[3],1.05),13.);
  #endif
#endif
  return r;
}
vec2 mapa(vec3 p){ vec2 a=corpo(p), b=equip(p); return a.x<b.x?a:b; }
float dist(vec3 p){ return mapa(p).x; }
vec3 normal(vec3 p){ vec3 n=vec3(0); for(int i=0;i<4;i++){ vec3 e=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.); n+=e*dist(p+e*.09); } return normalize(n); }
float rnd; float ale(){ rnd=fract(sin(rnd*91.3458+gl_FragCoord.x*.37+gl_FragCoord.y*.71+semente*3.17)*47453.5453); return rnd; }
float sombra(vec3 o, vec3 d){ float t=1.2; for(int i=0;i<46;i++){ float h=dist(o+d*t); if(h<.06) return 0.; t+=clamp(h*.95,.35,14.); if(t>230.||o.y+d.y*t>215.) break; } return 1.; }
float ocl(vec3 p, vec3 n){ float o=0., s=1.; for(int i=0;i<5;i++){ float h=.6+float(i)*2.7; o+=(h-dist(p+n*h))*s; s*=.66; } return clamp(1.-.085*o,0.,1.); }
// estúdio: caixas de luz
vec3 estudio(vec3 d){
  vec3 c=mix(vec3(.10,.11,.12),vec3(.42,.45,.48),smoothstep(-.3,1.,d.y));
  vec3 a=normalize(vec3(-.55,.72,.55)); float k=smoothstep(.80,.9,dot(d,a)); c+=vec3(3.4,3.2,3.)*k;
  c+=vec3(1.5,1.65,1.8)*smoothstep(.12,.0,abs(d.x-.78))*smoothstep(-.25,.0,d.y)*smoothstep(.95,.7,d.y)*step(-.2,d.z);
  c+=vec3(2.2)*smoothstep(.16,.02,abs(d.x+.72))*smoothstep(-.35,-.1,d.y)*step(d.z,.35);
  return c;
}
void main(){
  rnd=fract(semente*.61803); 
  vec2 uv=((gl_FragCoord.xy+jit)/res*2.-1.);
  vec3 alvo=vec3(103.,86.,0), dir=normalize(vec3(.60,.20,.80)); vec3 olho=alvo+dir*620.;
  vec3 ff=-dir, dd=normalize(cross(ff,vec3(0,1,0))), cc=cross(dd,ff);
  vec3 rd=normalize(ff*620.+dd*uv.x*112.+cc*uv.y*112.);
  float t=430.; vec2 h; bool ok=false;
  for(int i=0;i<170;i++){ vec3 p=olho+rd*t; h=mapa(p); if(h.x<.035){ ok=true; break; } t+=h.x*.86; if(t>860.||p.y<-1.) break; }
  vec3 luz=normalize(vec3(-.34,.90,.50)+(vec3(ale(),ale(),ale())-.5)*.34);
  if(!ok){
    float tp=-olho.y/rd.y; vec3 p=olho+rd*tp; 
    float s=1.-sombra(p+vec3(0,.05,0),luz), o=1.-ocl(p,vec3(0,1,0));
    float a=clamp(s*.42+o*.75,0.,.82); a*=smoothstep(112.,34.,length((p.xz-vec2(100.,0))*vec2(.95,1.)));
    cor=vec4(0,0,0,a); return;
  }
  vec3 p=olho+rd*t, n=normal(p), v=-rd; float id=h.y;
  vec3 b=vec3(.5); float rug=.5, f0=.04, met=0., sss=0.;
  if(id==1.||id==7.||id==17.){ b=vec3(.55,.295,.18); b*=.93+.12*ruido(p*.35); rug=.42; sss=1.; if(id==7.){ b*=.72; rug=.35; } if(id==17.) b=vec3(.50,.22,.17);
    // unhas e barba discreta
    vec3 c=loc(p,HC,TH)*1.05; if(id==1.&&length(c)<16.){ float br=smoothstep(-3.6,-5.6,c.y+.25*c.x-1.2)*smoothstep(-2.5,1.,c.x)*smoothstep(-11.6,-9.5,c.y); b=mix(b,vec3(.20,.13,.10),br*.55); 
      vec3 cs=vec3(c.xy,abs(c.z)); float so=smoothstep(.75,.25,abs(cs.y-3.35+.10*abs(cs.z-2.6)))*smoothstep(4.9,4.3,cs.z)*smoothstep(.9,1.5,cs.z)*step(4.,c.x); b=mix(b,vec3(.06,.04,.035),so*.9);} }
  else if(id==2.){ vec3 q=loc(p,H,T); b=vec3(.83,.835,.80); rug=.85; f0=.03; float tr=.5+.5*sin(q.y*9.)*sin((q.z+q.x)*9.); b*=.95+.05*tr; b=mix(b,vec3(.86,.13,.045),smoothstep(.3,.0,abs(q.y-24.6)-2.1)); }
  else if(id==3.){ b=vec3(.030,.036,.038); rug=.72; vec3 g=loc(p,H,TP); b=mix(b,vec3(.62,.62,.59),smoothstep(.25,.0,abs(g.y-8.2)-.9)); b=mix(b,vec3(.86,.13,.045),smoothstep(.2,.0,abs(g.x+.6)-.65)*step(8.6,abs(g.z))*step(g.y,7.)); }
  else if(id==4.){ b=vec3(.022,.017,.015); rug=.55; }
  else if(id==5.){ b=vec3(.045,.05,.055); rug=.5; for(int i=0;i<2;i++){ vec3 z=p-A[i]; float t2=FA[i]; vec2 u=vec2(z.x*cos(t2)-z.y*sin(t2),z.x*sin(t2)+z.y*cos(t2)); if(length(z)<18.){ float f=smoothstep(.2,.0,abs(u.x-3.-u.y*.9)-.75)+smoothstep(.2,.0,abs(u.x-6.2-u.y*.9)-.75); b=mix(b,vec3(.86,.13,.045),clamp(f,0.,1.)*step(2.2,abs(z.z))); } } }
  else if(id==6.){ b=vec3(.80,.80,.77); rug=.6; }
  else if(id==8.){ vec3 c=loc(p,HC,TH)*1.05; vec2 k=vec2(c.y-.62,abs(c.z)-2.95); b=length(k)<.72?vec3(.05,.03,.02):vec3(.75,.73,.70); if(c.y>1.12) b=vec3(.33,.18,.12); rug=.12; }
  else if(id==9.){ b=vec3(.036,.038,.040); rug=.48; b*=.85+.3*ruido(p*2.6); }
  else if(id==10.){ b=vec3(.56,.57,.58); rug=.26; met=1.; }
  else if(id==11.){ b=vec3(.86,.13,.045); rug=.4; }
  else if(id==12.){ b=vec3(.075,.085,.078); rug=.85; b*=.8+.4*ruido(p*3.); }
  else if(id==13.){ b=vec3(.55,.52,.45); rug=.8; }
  else if(id==14.){ b=vec3(.040,.044,.048); rug=.33; }
  else if(id==16.){ b=vec3(.78,.78,.75); rug=.9; b*=.94+.06*sin(p.y*7.); }
  float ao=ocl(p,n), sh=sombra(p+n*.35,luz), nl=dot(n,luz), nv=max(dot(n,v),0.);
  vec3 dif=vec3(1.,.96,.90)*2.55*max(nl,0.)*sh;
  if(sss>0.) dif+=vec3(.55,.16,.08)*smoothstep(-.35,.25,nl)*(1.-smoothstep(.25,.6,nl))*.55*mix(.4,1.,sh);
  dif+=mix(vec3(.30,.29,.29),vec3(.62,.67,.74),.5+.5*n.y)*ao*.95;
  dif+=vec3(.62,.70,.80)*max(dot(n,normalize(vec3(.85,.15,.35))),0.)*ao*.55;
  dif+=vec3(1.,.95,.9)*max(dot(n,normalize(vec3(-.6,.35,-.75))),0.)*ao*1.1;
  vec3 hv=normalize(luz+v); float a2=rug*rug; a2*=a2; float nh=max(dot(n,hv),0.), dn=nh*nh*(a2-1.)+1.; float D=a2/(3.1416*dn*dn), F=f0+(1.-f0)*pow(1.-max(dot(hv,v),0.),5.);
  vec3 rl=reflect(rd,n); rl=normalize(rl+(vec3(ale(),ale(),ale())-.5)*rug*1.5); float fr=f0+(max(1.-rug,f0)-f0)*pow(1.-nv,5.);
  vec3 amb=estudio(rl)*ao;
  vec3 c=b*dif*(1.-met)*.62; c+=mix(vec3(1),b,met)*(min(D*.25,6.)*mix(F,1.,met)*max(nl,0.)*sh*1.6+amb*mix(fr*1.15,.85,met));
  c+=vec3(.9,.95,1.)*pow(1.-nv,3.5)*smoothstep(-.2,.7,n.y*.4-n.x*.5-n.z*.3+.25)*ao*.30;
  c=c*1.02; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); cor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);
}`;

// ---------- Esqueleto ----------
const V = { s: (a, b) => a.map((x, i) => x + b[i]), d: (a, b) => a.map((x, i) => x - b[i]), k: (a, k) => a.map(x => x * k), p: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  x: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], n: a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); } };
const RAD = Math.PI / 180, TRONCO = 46;
function ik(a, b, l, polo) {
  let d = V.d(b, a), D = Math.hypot(...d); if (D > 2 * l - .15) { b = V.s(a, V.k(V.n(d), 2 * l - .15)); d = V.d(b, a); D = 2 * l - .15; }
  const e = V.n(d); let q = V.d(polo, V.k(e, V.p(polo, e))); q = V.n(q);
  return { meio: V.s(V.s(a, V.k(d, .5)), V.k(q, Math.sqrt(Math.max(0, l * l - D * D / 4)))), fim: b, q };
}
const EQS = { nada: 0, barra: 1, halteres: 2, halter: 3, kettlebell: 4, saco: 5, bola: 6, ski: 7, remo: 8, treno: 9, trenoCorda: 10, kettlebellUm: 11 };

function montar(p, o) {
  const y = v => 183 - v, t = p.t * RAD, H = [p.q[0], y(p.q[1]), 0], u = [Math.sin(t), Math.cos(t), 0], fr = [Math.cos(t), -Math.sin(t), 0];
  const noTronco = (a, b, z) => [H[0] + fr[0] * a + u[0] * b, H[1] + fr[1] * a + u[1] * b, z];
  const NB = noTronco(-1, 45.5, 0), th = (p.th != null ? p.th : p.t * .5 + (p.cabeca || 0)) * RAD, HC = V.s(NB, V.k([Math.sin(th), Math.cos(th), 0], 16.6));
  const U = { H, T: t, TP: (p.tp != null ? p.tp : p.t * .75) * RAD, TH: th, NB, HC, S: [], E: [], W: [], EF: [], HA: [], HN: [], HK: [], TS: [], J: [], K: [], A: [], FA: [], Q: [] };
  const hz = p.hz != null ? p.hz : (o.hz != null ? o.hz : 19), fz = p.fz != null ? p.fz : (o.fz != null ? o.fz : 9);
  [p.p1, p.p2].forEach((pe, i) => {
    const l = i ? -1 : 1, J = [H[0], H[1], l * 7.6], r = ik(J, [pe[0], y(pe[1]), l * fz], 36, V.s([0, 0, l * (o.abre || .16)], (() => { const d = V.d([pe[0], y(pe[1]), 0], [H[0], H[1], 0]); return V.n([-d[1], d[0], 0]); })()));
    U.J.push(J); U.K.push(r.meio); U.A.push(r.fim); U.FA.push((pe[2] || 0) * RAD);
  });
  const G = [], pega = o.pega || 'neutra';
  [p.m1, p.m2].forEach((mao, i) => {
    const l = i ? -1 : 1, S = noTronco(.1, 41.2, l * 16.2);
    let alvo = [mao[0], y(mao[1]), l * hz], r, a, n, k;
    const barra = o.naCosta ? noTronco(o.naCosta[0], o.naCosta[1], l * hz) : null;
    for (let j = 0; j < 6; j++) {
      const d = V.d(alvo, S), polo = V.n(V.s(o.naCosta ? [-.45, -1, 0] : V.n([d[1], -d[0], 0]), [0, 0, l * (p.cot != null ? p.cot : o.cot != null ? o.cot : .35)]));
      r = ik(S, alvo, 26, polo); a = V.n(V.d(r.fim, r.meio));
      if (pega === 'barra') { n = [a[1], -a[0], 0]; n = V.n(V.d(n, V.k(a, V.p(n, a)))); k = V.x(a, n); }
      else { n = [0, 0, -l]; n = V.n(V.d(n, V.k(a, V.p(n, a)))); k = V.x(n, a); }
      const w = pega === "barra" ? 0 : (p.chao != null ? p.chao : o.chao || 0);
      if (w) { a = V.n(V.s(V.k(a, 1 - w), V.k(V.n([.93, -.30, 0]), w))); n = V.s(V.k(n, 1 - w), V.k(V.n([-.30, -.93, 0]), w)); n = V.n(V.d(n, V.k(a, V.p(n, a)))); k = V.x(n, a); }
      if (!barra) break;
      alvo = V.d(barra, V.s(V.k(a, 5), V.k(n, 2.6)));
    }
    const EF = V.k(r.q, -1);
    U.S.push(S); U.E.push(r.meio); U.W.push(r.fim); U.EF.push(EF); U.HA.push(a); U.HN.push(n); U.HK.push(k);
    U.TS.push(pega === "barra" ? (k[2] > 0 ? -l : l) : -l);
    G.push(V.s(r.fim, V.s(V.k(a, 5), V.k(n, 2.6))));
  });
  const meio = V.k(V.s(G[0], G[1]), .5), eq = o.eq || 'nada', z0 = [0, 0, 0];
  let Q = [z0, z0, z0, z0, z0, z0];
  if (eq === 'barra') Q[0] = [meio[0], meio[1], 0];
  if (eq === 'halteres') Q = [G[0], G[1], U.HK[0], U.HK[1], z0, z0];
  if (eq === 'halter') { const a = V.n(V.s(U.HA[0], U.HA[1])); Q[0] = V.s([meio[0], meio[1], 0], V.k(a, 5)); Q[2] = a; }
  if (eq === 'kettlebellUm') { const a = V.n(V.s(U.HA[0], U.HA[1])); Q[0] = [meio[0], meio[1], 0]; Q[2] = a; }
  if (eq === 'kettlebell') { Q[0] = G[0]; Q[1] = G[1]; }
  if (eq === 'saco') Q[0] = noTronco(-7.5, 49.5, 0);
  if (eq === 'bola') { const a = V.k(V.s(U.HA[0], U.HA[1]), .5), b = V.k(V.s(U.W[0], U.W[1]), .5); const m = [b[0] + a[0] * 6, b[1] + a[1] * 6 + 1, 0], w = p.voo || 0; Q[0] = [m[0] + (180 - m[0]) * w, m[1] + (166 - m[1]) * w + 14 * Math.sin(Math.PI * w), 0]; }
  if (eq === 'ski') Q = [G[0], G[1], U.HK[0], U.HK[1], z0, z0];
  if (eq === 'remo') { Q[0] = [meio[0], meio[1], 0]; Q[1] = H; }
  if (eq === 'trenoCorda') { const w = V.k(V.s(U.W[0], U.W[1]), .5), g = [meio[0], meio[1], 0]; Q = [V.s(g, [4, 0, 0]), V.s(g, [-6, -2, 0]), [g[0] - 8, 14, 7], [g[0] - 30, 1.2, 15], z0, z0]; }
  U.Q = Q; U.aberta = (p.aberta != null ? p.aberta : o.aberta) ? 1 : 0;
  return U;
}

// ---------- Placa de vídeo ----------
class Render {
  constructor(n) {
    this.n = n; this.c = document.createElement('canvas'); this.c.width = this.c.height = n;
    const g = this.g = this.c.getContext('webgl2', { alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true, antialias: false, powerPreference: 'high-performance' });
    if (!g.getExtension('EXT_color_buffer_float')) throw Error('sem buffer float');
    g.bindVertexArray(g.createVertexArray()); this.progs = {};
    this.tex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, this.tex); g.texStorage2D(g.TEXTURE_2D, 1, g.RGBA32F, n, n); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST);
    this.fb = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.tex, 0);
    g.getExtension('EXT_float_blend');
    this.fim = this.prog(`#version 300 es
precision highp float; uniform sampler2D t; uniform float n; out vec4 c; void main(){ vec4 a=texelFetch(t,ivec2(gl_FragCoord.xy),0)/n; c=vec4(a.a>0.?a.rgb/a.a:vec3(0),a.a); }`);
  }
  prog(fs) {
    const g = this.g, p = g.createProgram(), sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); g.attachShader(p, x); };
    sh(g.VERTEX_SHADER, `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }`); sh(g.FRAGMENT_SHADER, fs);
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error('link ' + g.getProgramInfoLog(p)); return p;
  }
  desenhar(pose, o, passes = 12) {
    const g = this.g, e = EQS[o.eq || 'nada'], P = this.progs[e] || (this.progs[e] = this.prog(FRAG(e).replace(/\/\*pre\*\//, ''))), U = montar(pose, o), n = this.n;
    g.useProgram(P); g.viewport(0, 0, n, n);
    const L = k => g.getUniformLocation(P, k), v3 = (k, v) => g.uniform3fv(L(k), v.flat());
    ['H', 'NB', 'HC', 'S', 'E', 'W', 'EF', 'HA', 'HN', 'HK', 'J', 'K', 'A', 'Q'].forEach(k => v3(k, U[k])); ['T', 'TP', 'TH', 'aberta'].forEach(k => g.uniform1f(L(k), U[k])); ['TS', 'FA'].forEach(k => g.uniform1fv(L(k), U[k]));
    g.uniform2f(L('res'), n, n);
    g.bindFramebuffer(g.FRAMEBUFFER, this.fb); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.enable(g.BLEND); g.blendFuncSeparate(g.SRC_ALPHA, g.ONE, g.ONE, g.ONE); g.enable(g.SCISSOR_TEST);
    const ha = (i, b) => { let f = 1, r = 0; while (i) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }, B = Math.ceil(n / 256);
    for (let i = 0; i < passes; i++) { g.uniform2f(L('jit'), ha(i + 1, 2) - .5, ha(i + 1, 3) - .5); g.uniform1f(L('semente'), i + 1);
      for (let x = 0; x < B; x++) for (let y = 0; y < B; y++) { g.scissor(x * 256, y * 256, 256, 256); g.drawArrays(g.TRIANGLES, 0, 3); g.flush(); } }
    g.disable(g.SCISSOR_TEST); g.disable(g.BLEND); g.bindFramebuffer(g.FRAMEBUFFER, null); g.useProgram(this.fim); g.uniform1f(g.getUniformLocation(this.fim, 'n'), passes); g.bindTexture(g.TEXTURE_2D, this.tex); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); g.finish();
    return this.c;
  }
}
