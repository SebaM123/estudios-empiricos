# Figuras ilustrativas del apunte (datos simulados / estilizados, no de un paper)
import os, sys, subprocess
DARK = os.environ.get("FIGDARK")=="1"
SUF = "_dark" if DARK else ""
if not DARK and os.environ.get("FIGDARK") is None:
    # al ejecutar sin variable, genera también la versión oscura
    pass
import numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
if DARK:
    B,O,G,R,K,L="#7aa2ff","#f0a43a","#4ade80","#f87171","#e6e8ee","#6b7385"
    MUTED,CELL,REDBG,GREENBG,EDGE,BOXBG,BG,AX="#9aa3b5","#2a3040","#3a1a1a","#12301f","#1b1f24","#1b1f24","#1b1f24","#9aa3b5"
else:
    B,O,G,R,K,L="#1d4ed8","#d97706","#059669","#dc2626","#1d2330","#98a2b3"
    MUTED,CELL,REDBG,GREENBG,EDGE,BOXBG,BG,AX="#667085","#eef1f6","#fdeceb","#e6f6ee","white","white","white","#667085"
ONB="#12151c" if DARK else "white"
plt.rcParams.update({"font.size":11,"axes.spines.top":False,"axes.spines.right":False,
                     "axes.edgecolor":AX,"axes.labelcolor":K,"xtick.color":K,"ytick.color":K,"text.color":K,
                     "figure.facecolor":BG,"axes.facecolor":BG,"savefig.facecolor":BG,
                     "figure.dpi":150,"savefig.dpi":150,"font.family":"DejaVu Sans"})

# 1. DiD 2x2
fig,ax=plt.subplots(figsize=(6.4,3.8))
t=[0,1]
ax.plot(t,[1,2],color=L,lw=2.5,marker="o",label="Control (observado)")
ax.plot(t,[3,5],color=B,lw=2.5,marker="o",label="Tratado (observado)")
ax.plot(t,[3,4],color=B,lw=2,ls="--",label="Tratado sin tratamiento (contrafactual paralelo)")
ax.annotate("",xy=(1.04,5),xytext=(1.04,4),arrowprops=dict(arrowstyle="<->",color=R,lw=2))
ax.text(1.07,4.5,"Efecto\n(ATT)",color=R,va="center",fontweight="bold")
ax.axvline(0.5,color=L,lw=1,ls=":"); ax.text(0.5,6.25,"inicio del tratamiento",ha="center",color=MUTED,fontsize=9)
ax.set_xticks(t); ax.set_xticklabels(["Antes","Después"]); ax.set_xlim(-0.15,1.35); ax.set_ylim(0.5,6.6)
ax.set_ylabel("Resultado"); ax.legend(frameon=False,loc="upper left",bbox_to_anchor=(0,0.97),fontsize=9)
ax.set_title("DiD 2×2: el efecto es lo que se separa de la tendencia paralela",fontsize=11,loc="left")
fig.tight_layout(); fig.savefig(f"fig_did22{SUF}.png"); plt.close(fig)

# 2. Comparación prohibida (dos pacientes)
fig,ax=plt.subplots(figsize=(6.4,3.9))
t=[1,2,3]
ye=[10,9.5,7]; yl=[10,10,8.5]; y0=[10,10,10]
ax.plot(t,y0,color=L,lw=2,ls="--",label="Sin tratamiento (ambos)")
ax.plot(t,ye,color=B,lw=2.5,marker="o",label="Tratado temprano (desde t=2)")
ax.plot(t,yl,color=O,lw=2.5,marker="o",label="Tratado tarde (desde t=3)")
ax.annotate("",xy=(2.97,7),xytext=(2.97,9.5),arrowprops=dict(arrowstyle="<->",color=B,lw=1.2))
ax.annotate("",xy=(3.1,8.5),xytext=(3.1,10),arrowprops=dict(arrowstyle="<->",color=O,lw=1.2))
ax.text(1.75,6.95,"TWFE compara el cambio 2→3 del tarde (−1,5)\ncon el del temprano (−2,5), que ya estaba tratado:\nresultado +1,0, aunque todos los efectos son negativos",fontsize=8.5,color=R,ha="center",va="center",bbox=dict(facecolor=BOXBG,edgecolor=R,boxstyle="round,pad=0.4"))
ax.set_xticks(t); ax.set_xticklabels(["t=1","t=2","t=3"]); ax.set_ylim(4.7,10.8); ax.set_xlim(0.8,3.35)
ax.set_ylabel("Fiebre (menos es mejor)"); ax.legend(frameon=False,fontsize=8.5,loc="lower left")
ax.set_title("Por qué TWFE puede dar el signo contrario (efectos que crecen con la exposición)",fontsize=10,loc="left")
fig.tight_layout(); fig.savefig(f"fig_forbidden{SUF}.png"); plt.close(fig)

# 3. Rejilla escalonada
fig,ax=plt.subplots(figsize=(7.2,3.6))
groups=["Cohorte A (trata en t=3)","Cohorte B (trata en t=6)","Nunca tratado C"]
F=[3,6,99]; T=8
for gi,g in enumerate(groups):
    for t in range(1,T+1):
        treated=t>=F[gi]
        ax.add_patch(Rectangle((t-1,2-gi),1,1,facecolor=(B if treated else CELL),edgecolor=EDGE,lw=2))
for gi,g in enumerate(groups): ax.text(-0.15,2-gi+0.5,g,ha="right",va="center",fontsize=9)
for t in range(1,T+1): ax.text(t-0.5,3.15,str(t),ha="center",fontsize=9)
ax.text(T/2,3.55,"Tiempo",ha="center",fontsize=9,color=MUTED)
# comparaciones
ax.annotate("",xy=(2.4,0.5),xytext=(2.4,2.5),arrowprops=dict(arrowstyle="<->",color=G,lw=2)); ax.text(2.55,1.5,"limpia:\nA vs C",color=G,fontsize=8.5,va="center",bbox=dict(facecolor=BOXBG,edgecolor="none",pad=1.5))
ax.annotate("",xy=(5.4,1.5),xytext=(5.4,0.5),arrowprops=dict(arrowstyle="<->",color=G,lw=2)); ax.text(5.5,0.95,"limpia:\nB vs C",color=G,fontsize=8.5,va="center",bbox=dict(facecolor=BOXBG,edgecolor="none",pad=1.5))
ax.annotate("",xy=(6.9,2.5),xytext=(6.9,1.5),arrowprops=dict(arrowstyle="<->",color=R,lw=2)); ax.text(7.0,2.0,"prohibida:\nB (entra) vs\nA (ya tratada)",color=R,fontsize=8.5,va="center",bbox=dict(facecolor=BOXBG,edgecolor="none",pad=1.5))
ax.set_xlim(-0.1,T+0.3); ax.set_ylim(-0.1,3.8); ax.axis("off")
ax.add_patch(Rectangle((0,-0.65),0.3,0.3,facecolor=B,clip_on=False)); ax.text(0.4,-0.5,"celda tratada",va="center",fontsize=8.5)
ax.add_patch(Rectangle((2.2,-0.65),0.3,0.3,facecolor=CELL,edgecolor=L,clip_on=False)); ax.text(2.6,-0.5,"celda no tratada",va="center",fontsize=8.5)
ax.set_title("Adopción escalonada: qué comparaciones usa cada estimador",fontsize=11,loc="left")
fig.savefig(f"fig_escalonado{SUF}.png",bbox_inches="tight"); plt.close(fig)

# 4. Event study: PT plausible vs violada
rng=np.random.default_rng(7)
l=np.arange(-5,6)
def es(pre_slope):
    b=np.where(l<0,pre_slope*(l+1),0.0)+np.where(l>=0,0.5+0.35*l+pre_slope*(l+1)*1.0,0.0)
    b=b+rng.normal(0,0.08,len(l)); b[l==-1]=0
    return b
fig,axs=plt.subplots(1,2,figsize=(8.4,3.5),sharey=True)
for ax,slope,title,col in [(axs[0],0.0,"Pretendencias planas",G),(axs[1],0.18,"Pretendencias con tendencia",R)]:
    b=es(slope); se=0.25
    ax.errorbar(l,b,yerr=1.96*se*np.ones_like(b),fmt="o",color=B,ecolor=L,capsize=3)
    ax.axhline(0,color=K,lw=1); ax.axvline(-0.5,color=L,ls=":")
    ax.set_title(title,color=col,fontsize=10.5,loc="left"); ax.set_xlabel("Tiempo relativo al tratamiento")
axs[0].set_ylabel("Coeficiente")
fig.suptitle("Event study (datos ilustrativos): la tendencia previa contamina lo que viene después",fontsize=10.5,x=0.01,ha="left")
fig.tight_layout(rect=(0,0,1,0.94)); fig.savefig(f"fig_eventstudy{SUF}.png"); plt.close(fig)

# 5. HonestDiD
fig,ax=plt.subplots(figsize=(6.2,3.7))
M=np.linspace(0,5,100); est=1.0; w=0.45+0.38*M
ax.fill_between(M,est-w,est+w,color=B,alpha=0.18,label="IC 95% robusto")
ax.plot(M,est-w,color=B,lw=1.5); ax.plot(M,est+w,color=B,lw=1.5); ax.axhline(0,color=K,lw=1)
Mstar=(est-0.45)/0.38
ax.axvline(Mstar,color=R,ls="--"); ax.text(Mstar+0.08,-0.8,f"M* ≈ {Mstar:.1f}\n(el IC incluye 0)",color=R,fontsize=9)
ax.set_xlabel("M: la tendencia diferencial post puede ser hasta M veces la pre"); ax.set_ylabel("Efecto")
ax.legend(frameon=False,loc="upper left"); ax.set_title("Sensibilidad de Rambachan–Roth (ilustrativo)",fontsize=11,loc="left")
fig.tight_layout(); fig.savefig(f"fig_honestdid{SUF}.png"); plt.close(fig)

# 6. Control sintético vs DiD
fig,ax=plt.subplots(figsize=(6.6,3.8))
yrs=np.arange(1970,1996); T0=1988
rng=np.random.default_rng(3)
base=120-1.6*(yrs-1970)
treated=base+rng.normal(0,0.8,len(yrs))+np.where(yrs>T0,-9-0.4*(yrs-T0),0)
synth=base+rng.normal(0,0.8,len(yrs))
ctrl=95-1.0*(yrs-1970)+rng.normal(0,0.8,len(yrs))
did_cf=treated.copy()
# contrafactual DiD: nivel previo del tratado con la pendiente del promedio de controles
pre=yrs<=T0
shift=np.mean(treated[pre]-ctrl[pre])
did=ctrl+shift
ax.plot(yrs,treated,color=B,lw=2.5,label="Tratado (observado)")
ax.plot(yrs,synth,color=G,lw=2,ls="--",label="Control sintético")
ax.plot(yrs,did,color=O,lw=2,ls=":",label="Promedio de controles + nivel (DiD)")
ax.axvline(T0+0.5,color=L,ls=":"); ax.text(T0+0.7,119,"tratamiento",fontsize=9,color=MUTED)
ax.set_xlabel("Año"); ax.set_ylabel("Resultado"); ax.legend(frameon=False,fontsize=8.5,loc="lower left")
ax.set_title("Control sintético vs. DiD: el sintético replica la trayectoria previa (ilustrativo)",fontsize=10,loc="left")
fig.tight_layout(); fig.savefig(f"fig_sintetico{SUF}.png"); plt.close(fig)
print("ok",SUF)

# 7. Línea de tiempo del event study
from matplotlib.patches import FancyBboxPatch
fig,(ax,ax2)=plt.subplots(2,1,figsize=(8.2,5.6),gridspec_kw={"height_ratios":[1.25,1]})
# --- panel superior: tiempo relativo
ax.set_xlim(-6.7,6.7); ax.set_ylim(-1.2,2.5); ax.axis("off")
ax.plot([-6.4,6.4],[0,0],color=K,lw=2)
for l in range(-5,6):
    ax.plot([l,l],[-0.12,0.12],color=K,lw=1.5)
    ax.text(l,-0.38,str(l),ha="center",fontsize=10)
ax.text(0,-0.85,"Tiempo relativo al tratamiento (ℓ = t − fecha de adopción)",ha="center",fontsize=9.5,color=MUTED)
# zonas
ax.add_patch(Rectangle((-5.4,0.2),3.8,0.85,facecolor=REDBG,edgecolor=R,lw=1.2)); ax.text(-3.5,0.62,"Pretendencias (placebos)\nSi PT y NA valen, ≈ 0",ha="center",va="center",fontsize=9,color=R)
ax.add_patch(Rectangle((-1.45,0.2),0.9,0.85,facecolor=CELL,edgecolor=L,lw=1.2)); ax.text(-1,0.62,"base\n(ℓ = −1)",ha="center",va="center",fontsize=7.5,color=MUTED)
ax.add_patch(Rectangle((-0.4,0.2),5.8,0.85,facecolor=GREENBG,edgecolor=G,lw=1.2)); ax.text(2.5,0.62,"Efectos dinámicos\nATT por duración de exposición",ha="center",va="center",fontsize=9,color=G)
ax.annotate("",xy=(-0.5,1.7),xytext=(-0.5,1.15),arrowprops=dict(arrowstyle="->",color=B,lw=2))
ax.text(-0.35,1.95,"primer período tratado (ℓ = 0)",fontsize=9.5,color=B,fontweight="bold")
ax.text(-6.4,1.35,"ℓ ≤ −K\n(se agrupa)",fontsize=8,color=MUTED,ha="left")
ax.text(6.4,1.35,"ℓ ≥ L\n(se agrupa)",fontsize=8,color=MUTED,ha="right")
ax.set_title("Anatomía de un event study",fontsize=11,loc="left")
# --- panel inferior: dos cohortes en calendario
ax2.set_xlim(0.4,10.6); ax2.set_ylim(-0.3,3.0); ax2.axis("off")
cohs=[("Cohorte A (adopta en t=3)",3,2),("Cohorte B (adopta en t=6)",6,1),("Nunca tratado",99,0)]
for name,E,y in cohs:
    for t in range(1,11):
        tr=t>=E
        ax2.add_patch(Rectangle((t-0.5,y+0.05),1,0.8,facecolor=(B if tr else CELL),edgecolor=EDGE,lw=1.5))
        if E<99: ax2.text(t,y+0.45,str(t-E),ha="center",va="center",fontsize=8.5,color=(ONB if tr else MUTED))
    ax2.text(0.3,y+0.45,name,ha="right",va="center",fontsize=8.5)
for t in range(1,11): ax2.text(t,2.98,str(t),ha="center",fontsize=8.5,color=MUTED)
ax2.text(5.5,3.35,"Calendario (t); el número dentro de cada celda es el tiempo relativo ℓ",ha="center",fontsize=9,color=MUTED)
ax2.text(5.5,-0.28,"Cada cohorte alinea sus propios períodos en ℓ; el event study promedia las celdas con el mismo ℓ",ha="center",fontsize=9,color=K)
fig.tight_layout(); fig.savefig(f"fig_timeline{SUF}.png",bbox_inches="tight"); plt.close(fig)
print("ok2")

# 8. RD: distribución del running variable sin manipulación (reemplaza la figura original)
if True:
    rng=np.random.default_rng(11)
    x=np.concatenate([rng.normal(-0.005,0.045,850),rng.normal(-0.03,0.06,150)])
    fig,ax=plt.subplots(figsize=(7.2,4.2))
    ax.hist(x,bins=40,density=True,color=(B if DARK else "#c3e3f4"),alpha=(0.45 if DARK else 1.0),edgecolor=(L if DARK else K),linewidth=0.8)
    xs=np.linspace(x.min(),x.max(),400); h=1.06*x.std()*len(x)**(-1/5)
    kde=np.exp(-0.5*((xs[:,None]-x[None,:])/h)**2).sum(1)/(len(x)*h*np.sqrt(2*np.pi))
    ax.plot(xs,kde,color=B,lw=2.2,label="Densidad estimada (kernel)")
    ax.axvline(0,color=R,lw=2,ls="--",label="Umbral RD (MVF = 0)")
    ax.set_xlabel("MVF (margen de victoria de la mujer)"); ax.set_ylabel("Densidad")
    ax.legend(frameon=False,loc="upper right",fontsize=9)
    ax.set_title("Distribución simulada del running variable (sin manipulación)",fontsize=11,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_nomanip{SUF}.png"); plt.close(fig)
    print("ok3",SUF)

# 9. RD: distribución con manipulación (contraste con la figura anterior)
if True:
    rng=np.random.default_rng(11)
    x=np.concatenate([rng.normal(-0.005,0.045,850),rng.normal(-0.03,0.06,150)])
    rng2=np.random.default_rng(5)
    xm=x.copy()
    near=(xm<0)&(xm>-0.014)
    move=near&(rng2.random(len(xm))<0.75)
    xm[move]=rng2.uniform(0.0005,0.014,move.sum())
    fig,ax=plt.subplots(figsize=(7.2,4.2))
    bins=np.linspace(x.min(),x.max(),41)
    ax.hist(xm,bins=bins,density=True,color=(O if DARK else "#f6dcb4"),alpha=(0.5 if DARK else 1.0),edgecolor=(L if DARK else K),linewidth=0.8)
    ax.axvline(0,color=R,lw=2,ls="--",label="Umbral RD (MVF = 0)")
    left=((xm>=-0.02)&(xm<0)).sum()/0.02; right=((xm>=0)&(xm<0.02)).sum()/0.02
    ax.annotate("salto de la densidad\nen el umbral",xy=(0.0,ax.get_ylim()[1]*0.72),xytext=(0.06,ax.get_ylim()[1]*0.85),
                arrowprops=dict(arrowstyle="->",color=R,lw=1.6),color=R,fontsize=9.5,ha="left")
    ax.set_xlabel("MVF (margen de victoria de la mujer)"); ax.set_ylabel("Densidad")
    ax.legend(frameon=False,loc="upper left",fontsize=9)
    ax.set_title("Distribución simulada del running variable (con manipulación)",fontsize=11,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_manip{SUF}.png"); plt.close(fig)
    print("ok4",SUF, round(right/left,2))

# 10. RD: sin vs con manipulación, lado a lado
if True:
    rng=np.random.default_rng(11)
    x=np.concatenate([rng.normal(-0.005,0.045,850),rng.normal(-0.03,0.06,150)])
    rng2=np.random.default_rng(5)
    xm=x.copy(); near=(xm<0)&(xm>-0.014); move=near&(rng2.random(len(xm))<0.75)
    xm[move]=rng2.uniform(0.0005,0.014,move.sum())
    bins=np.linspace(x.min(),x.max(),41)
    fig,axs=plt.subplots(1,2,figsize=(7.8,3.7),sharey=True)
    xs=np.linspace(x.min(),x.max(),400); h=1.06*x.std()*len(x)**(-1/5)
    for ax,data,col,fc,title,tc in [(axs[0],x,B,("#c3e3f4" if not DARK else B),"Sin manipulación",G),(axs[1],xm,O,("#f6dcb4" if not DARK else O),"Con manipulación",R)]:
        ax.hist(data,bins=bins,density=True,color=fc,alpha=(0.45 if DARK else 1.0),edgecolor=(L if DARK else K),linewidth=0.7)
        ax.axvline(0,color=R,lw=2,ls="--")
        ax.set_xlabel("MVF (margen de victoria)",fontsize=10)
        ax.set_title(title,fontsize=11,loc="left",color=tc,fontweight="bold")
    kde=np.exp(-0.5*((xs[:,None]-x[None,:])/h)**2).sum(1)/(len(x)*h*np.sqrt(2*np.pi))
    axs[0].plot(xs,kde,color=B,lw=2.2)
    axs[0].text(0.045,axs[0].get_ylim()[1]*0.9,"densidad\ncontinua",color=G,fontsize=9.5,ha="left",va="top")
    axs[1].annotate("salto de la\ndensidad",xy=(0.0,axs[1].get_ylim()[1]*0.72),xytext=(0.05,axs[1].get_ylim()[1]*0.9),
                arrowprops=dict(arrowstyle="->",color=R,lw=1.6),color=R,fontsize=9.5,ha="left",va="top")
    axs[0].set_ylabel("Densidad")
    fig.suptitle("La manipulación se ve como un salto de la densidad (línea roja = umbral RD)",fontsize=10.5,x=0.01,ha="left")
    fig.tight_layout(rect=(0,0,1,0.93)); fig.savefig(f"fig_manipcmp{SUF}.png"); plt.close(fig)
    print("ok5",SUF)

# 11. RD: salto en el umbral y trade-off sesgo-varianza del ancho de banda (datos simulados; verdad tau = 2)
if True:
    rng=np.random.default_rng(7); n=2000
    x=rng.uniform(-1,1,n); tau=2.0
    y=3+2*x+4*np.sign(x)*x**2+tau*(x>=0)+rng.normal(0,1,n)
    def ll(h):
        out=[]
        for side in (x<0,x>=0):
            k=side&(np.abs(x)<=h); xs=x[k]; ys=y[k]; w=1-np.abs(xs)/h
            X=np.vander(xs,2,increasing=True); XtW=X.T*w; A=np.linalg.inv(XtW@X); b=A@(XtW@ys); res=ys-X@b
            V=A@((XtW*res**2)@XtW.T)@A; out.append((b,V[0,0]))
        return out
    fig,axs=plt.subplots(1,2,figsize=(9.6,3.9))
    ax=axs[0]
    edges=np.linspace(-1,1,41); mid=(edges[:-1]+edges[1:])/2
    bm=[y[(x>=a)&(x<b)].mean() for a,b in zip(edges[:-1],edges[1:])]
    ax.scatter(mid,bm,s=22,color=B,zorder=3,label="Promedios por bin")
    h=0.3; (bl,_),(br,_)=ll(h)
    xl=np.linspace(-h,0,20); xr=np.linspace(0,h,20)
    ax.plot(xl,bl[0]+bl[1]*xl,color=O,lw=2.6,label=f"Lineal local (h = {h})")
    ax.plot(xr,br[0]+br[1]*xr,color=O,lw=2.6)
    ax.axvline(0,color=R,lw=1.8,ls="--")
    ax.annotate("",xy=(0.02,br[0]),xytext=(0.02,bl[0]),arrowprops=dict(arrowstyle="<->",color=G,lw=2))
    ax.text(0.06,(bl[0]+br[0])/2,"salto = efecto\nen el umbral",color=G,fontsize=9.5,va="center")
    ax.set_xlabel("variable de asignación X (umbral c = 0)"); ax.set_ylabel("resultado Y")
    ax.legend(frameon=False,fontsize=9,loc="upper left")
    ax.set_title("(a) El tratamiento salta en c",fontsize=10.5,loc="left")
    ax=axs[1]
    hs=np.array([0.1,0.15,0.2,0.3,0.4,0.5,0.65,0.8,1.0]); est=[];se=[]
    for hh in hs:
        (b0,v0),(b1,v1)=ll(hh); est.append(b1[0]-b0[0]); se.append(np.sqrt(v0+v1))
    est=np.array(est); se=np.array(se)
    ax.fill_between(hs,est-1.96*se,est+1.96*se,color=B,alpha=0.25,label="IC 95 % (convencional)")
    ax.plot(hs,est,color=B,lw=2.4,marker="o",label="Estimación")
    ax.axhline(tau,color=G,lw=2,ls="--",label="Efecto verdadero (2,0)")
    ax.set_xlabel("ancho de banda h"); ax.set_ylabel("efecto estimado")
    ax.legend(frameon=False,fontsize=9,loc="lower left")
    ax.set_title("(b) h chico: más varianza; h grande: más sesgo",fontsize=10.5,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_rd_salto{SUF}.png"); plt.close(fig)
    print("ok6",SUF)

# 12. IV: los cuatro tipos y el cociente de Wald (ejemplo numérico del texto)
if True:
    fig,axs=plt.subplots(1,2,figsize=(9.6,3.9))
    ax=axs[0]
    tipos=[("Always-takers",0.2,"#7c3aed" if not DARK else "#a78bfa"),("Compliers",0.5,B),("Never-takers",0.3,L)]
    for j,(zlab,d_for) in enumerate([("Z = 0 (sin instrumento)",{"Always-takers":1,"Compliers":0,"Never-takers":0}),("Z = 1 (con instrumento)",{"Always-takers":1,"Compliers":1,"Never-takers":0})]):
        bottom=0
        for nom,sh,colr in tipos:
            ax.bar(j,sh,bottom=bottom,color=colr,edgecolor=(O if d_for[nom]==1 else BG),linewidth=(4 if d_for[nom]==1 else 1.5),alpha=0.95)
            ax.text(j,bottom+sh/2,f"{nom}\n{int(sh*100)} %"+(" · trata" if d_for[nom] else " · no trata"),ha="center",va="center",fontsize=8.5,color="white" if nom!="Never-takers" or not DARK else "white")
            bottom+=sh
    ax.set_xticks([0,1]); ax.set_xticklabels(["Z = 0","Z = 1"]); ax.set_ylim(0,1); ax.set_ylabel("proporción de la población")
    ax.set_title("(a) Solo los compliers cambian (borde naranja = trata)",fontsize=10,loc="left")
    ax=axs[1]
    ax.bar([0,1],[11.0,13.0],color=[L,B],width=0.55)
    ax.set_xticks([0,1]); ax.set_xticklabels(["E[Y | Z = 0]","E[Y | Z = 1]"]); ax.set_ylim(0,16); ax.set_ylabel("resultado promedio")
    for xx,v in [(0,11.0),(1,13.0)]: ax.text(xx,v+0.3,f"{v:.1f}",ha="center",fontsize=10)
    ax.annotate("",xy=(1,13.0),xytext=(1,11.0),arrowprops=dict(arrowstyle="<->",color=R,lw=2))
    ax.text(1.32,12.0,"ITT = 2",color=R,fontsize=10,va="center")
    ax.text(0.5,15.0,"primera etapa = 0,5  →  LATE = 2 / 0,5 = 4",ha="center",fontsize=10.5,color=G,fontweight="bold")
    ax.set_title("(b) Wald: ITT reescalado por la primera etapa",fontsize=10,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_iv_wald{SUF}.png"); plt.close(fig)
    print("ok7",SUF)

# 13. Cap. 2: distribución de aleatorización (Fisher) con 6 unidades
if True:
    from itertools import combinations
    yy=np.array([12,15,9,6,8,5.]); ds=[]
    for c in combinations(range(6),3):
        m=np.zeros(6,bool); m[list(c)]=True; ds.append(yy[m].mean()-yy[~m].mean())
    ds=np.array(ds); obs=5.6667
    fig,ax=plt.subplots(figsize=(7.2,3.6))
    vals,cnt=np.unique(ds.round(2),return_counts=True)
    cols=[R if abs(v)>=obs-0.01 else L for v in vals]
    ax.bar(vals,cnt,width=0.5,color=cols)
    ax.axvline(obs,color=O,lw=2,ls="--"); ax.axvline(-obs,color=O,lw=2,ls="--")
    ax.text(obs-0.15,2.2,"observado\n5,67",color=O,ha="right",fontsize=9.5)
    ax.set_xlabel("diferencia de medias bajo cada una de las 20 asignaciones posibles"); ax.set_ylabel("n.º de asignaciones")
    ax.set_title("2 de 20 asignaciones son tan extremas: p = 0,10",fontsize=10.5,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_permutacion{SUF}.png"); plt.close(fig); print("ok8",SUF)

# 14. Cap. 3: sesgo de selección y comparación dentro de celdas
if True:
    fig,axs=plt.subplots(1,2,figsize=(9.6,3.9))
    ax=axs[0]
    for j,(lab,p) in enumerate([("Habilidad baja",0.2),("Habilidad alta",0.8)]):
        ax.bar(j,p,color=B,width=0.55,label="% que se trata" if j==0 else None); ax.text(j,p+0.02,f"{int(p*100)} %",ha="center",fontsize=10)
    ax.set_xticks([0,1]); ax.set_xticklabels(["Habilidad baja","Habilidad alta"]); ax.set_ylim(0,1); ax.set_ylabel("proporción tratada")
    ax.set_title("(a) Quién se trata depende de X (confusión)",fontsize=10.5,loc="left")
    ax=axs[1]
    ax.bar([0,1,2],[5.6,2.0,2.0],color=[R,G,G],width=0.55)
    for xx,v in zip([0,1,2],[5.6,2.0,2.0]): ax.text(xx,v+0.12,f"{v:.1f}",ha="center",fontsize=10)
    ax.axhline(2.0,color=G,lw=1.6,ls="--")
    ax.set_xticks([0,1,2]); ax.set_xticklabels(["Ingenua\n(todos juntos)","Dentro de\nhabilidad baja","Dentro de\nhabilidad alta"]); ax.set_ylim(0,6.6); ax.set_ylabel("efecto estimado (verdad = 2)")
    ax.set_title("(b) Comparar dentro de cada celda recupera el 2",fontsize=10.5,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_confusion{SUF}.png"); plt.close(fig); print("ok9",SUF)

# 15. Cap. 1: tabla de resultados potenciales (4 unidades)
if True:
    fig,ax=plt.subplots(figsize=(7.6,3.6))
    un=["A","B","C","D"]; y0=[10,12,4,6]; y1=[16,16,6,10]; dd=[1,1,0,0]
    for i,(u,a,b,d) in enumerate(zip(un,y0,y1,dd)):
        ax.plot([i,i],[a,b],color=L,lw=2,zorder=1)
        ax.scatter(i,a,s=110,facecolor=BG,edgecolor=B,lw=2.2,zorder=2,label="Y(0)" if i==0 else None)
        ax.scatter(i,b,s=110,color=O,zorder=2,label="Y(1)" if i==0 else None)
        ax.scatter(i,b if d else a,s=420,facecolor="none",edgecolor=R,lw=2.4,zorder=3,label="lo que se observa" if i==0 else None)
        ax.text(i+0.1,(a+b)/2,f"efecto {b-a}",fontsize=9.5,va="center",color=G)
    ax.set_xticks(range(4)); ax.set_xticklabels(["A (tratada)","B (tratada)","C (control)","D (control)"]); ax.set_ylabel("resultado"); ax.set_ylim(2,18)
    ax.legend(frameon=False,fontsize=9,loc="upper right")
    ax.set_title("De cada unidad solo vemos uno de los dos puntos (círculo rojo)",fontsize=10.5,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_potenciales{SUF}.png"); plt.close(fig); print("ok10",SUF)

# 16. Cap. 7: poder vs tamaño muestral y n.º de rechazos por método
if True:
    from math import erf,sqrt
    Phi=lambda z:0.5*(1+erf(z/sqrt(2)))
    fig,axs=plt.subplots(1,2,figsize=(9.6,3.9))
    ax=axs[0]; ns=np.arange(10,321,5)
    for tau,col in [(0.2,L),(0.3,B),(0.5,G)]:
        pw=[Phi(tau/np.sqrt(2/n)-1.96) for n in ns]; ax.plot(ns,pw,color=col,lw=2.4,label=f"efecto = {tau}")
    ax.axhline(0.8,color=R,ls="--",lw=1.6); ax.text(322,0.81,"80 %",color=R,ha="right",fontsize=9)
    ax.set_xlabel("observaciones por brazo (σ = 1)"); ax.set_ylabel("poder"); ax.legend(frameon=False,fontsize=9,loc="lower right")
    ax.set_title("(a) El poder crece con N y con el efecto",fontsize=10.5,loc="left")
    ax=axs[1]
    ax.bar([0,1,2,3],[4,1,2,3],color=[L,R,B,G],width=0.6)
    ax.set_xticks(range(4)); ax.set_xticklabels(["Sin\ncorregir","Bonferroni","Holm","Benjamini–\nHochberg"])
    for xx,v in enumerate([4,1,2,3]): ax.text(xx,v+0.1,str(v),ha="center",fontsize=10)
    ax.set_ylim(0,5); ax.set_ylabel("hipótesis rechazadas (de 5)")
    ax.set_title("(b) Mismos 5 p-valores, distinta exigencia",fontsize=10.5,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_poder{SUF}.png"); plt.close(fig); print("ok11",SUF)

# 17. Cap. 8: efecto promedio vs efectos cuantílicos
if True:
    q=np.linspace(0.05,0.95,19); qte=7*q**2; ate=7/3
    fig,ax=plt.subplots(figsize=(7.2,3.6))
    ax.plot(q,qte,color=B,lw=2.6,marker="o",label="Efecto en el cuantil q")
    ax.axhline(ate,color=O,lw=2,ls="--",label=f"Efecto promedio ≈ {ate:.1f}")
    ax.set_xlabel("cuantil q de la distribución del resultado"); ax.set_ylabel("efecto"); ax.legend(frameon=False,fontsize=9,loc="upper left")
    ax.set_title("El promedio esconde que los cuantiles bajos casi no ganan",fontsize=10.5,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_cuantil{SUF}.png"); plt.close(fig); print("ok12",SUF)

# 18. Cap. 9: sobreajuste
if True:
    rg=np.random.default_rng(5)
    def gen(n):
        x=rg.uniform(-1,1,n); return x,np.sin(3.5*x)+rg.normal(0,0.4,n)
    xt,yt=gen(30); xv,yv=gen(3000); ds=[1,2,3,4,5,7,9,12,14]; tr=[];te=[]
    for d in ds:
        c=np.polyfit(xt,yt,d); tr.append(np.mean((np.polyval(c,xt)-yt)**2)); te.append(np.mean((np.polyval(c,xv)-yv)**2))
    fig,ax=plt.subplots(figsize=(7.2,3.6))
    ax.plot(ds,tr,color=B,lw=2.4,marker="o",label="Error en la muestra de entrenamiento")
    ax.plot(ds,np.minimum(te,1.0),color=R,lw=2.4,marker="o",label="Error en datos nuevos (truncado en 1,0)")
    ax.set_xlabel("flexibilidad del modelo (grado del polinomio)"); ax.set_ylabel("error cuadrático medio"); ax.legend(frameon=False,fontsize=9,loc="upper center")
    ax.set_title("Más flexibilidad ajusta mejor lo visto y predice peor lo nuevo",fontsize=10.5,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_sobreajuste{SUF}.png"); plt.close(fig); print("ok13",SUF)

# 19. Cap. 4: DiD 2x2 numérico y TWFE escalonado con comparación prohibida
if True:
    fig,axs=plt.subplots(1,2,figsize=(9.6,3.9))
    ax=axs[0]; t=[1,2]
    ax.plot(t,[10,16],color=B,lw=2.6,marker="o",label="Tratado (observado)")
    ax.plot(t,[10,13],color=O,lw=2.2,ls="--",marker="o",label="Tratado sin tratamiento (contrafactual)")
    ax.plot(t,[14,17],color=L,lw=2.6,marker="o",label="Control")
    ax.annotate("",xy=(2.04,16),xytext=(2.04,13),arrowprops=dict(arrowstyle="<->",color=G,lw=2)); ax.text(2.08,14.5,"efecto = 3",color=G,fontsize=10)
    ax.set_xticks(t); ax.set_xticklabels(["antes","después"]); ax.set_xlim(0.8,2.5); ax.set_ylabel("resultado"); ax.legend(frameon=False,fontsize=8.5,loc="upper left")
    ax.set_title("(a) DiD: (16−10) − (17−14) = 3",fontsize=10.5,loc="left")
    ax=axs[1]; t=[1,2,3]
    yE=[11,13,18]; yL=[15,16,18]
    ax.plot(t,[11,13,18],color=B,lw=2.6,marker="o",label="E: tratado desde t = 2")
    ax.plot(t,[15,16,18+0],color=L,lw=2.6,marker="o",label="L: tratado desde t = 3")
    ax.set_ylim(9,20)
    ax.set_xticks(t); ax.set_xticklabels(["t = 1","t = 2","t = 3"]); ax.set_ylabel("resultado")
    ax.legend(frameon=False,fontsize=8.5,loc="upper left")
    ax.text(1.25,9.6,"Todos los efectos son positivos (1, 5 y 1)\npero el TWFE da −1: compara a L (recién tratado)\ncon E (ya tratado, cuyo efecto sigue creciendo).",fontsize=8.5)
    ax.set_title("(b) Adopción escalonada: TWFE = −1",fontsize=10.5,loc="left")
    fig.tight_layout(); fig.savefig(f"fig_did_numerico{SUF}.png"); plt.close(fig); print("ok14",SUF)

if not DARK and os.environ.get("FIGDARK") is None:
    env=dict(os.environ,FIGDARK="1")
    subprocess.run([sys.executable,__file__],env=env,check=True)
