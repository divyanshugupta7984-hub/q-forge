export class Quantum {
  constructor(n){ this.n=n; this.re=new Float64Array(1<<n); this.im=new Float64Array(1<<n); this.re[0]=1; }
  gate(U,t){
    const bit=1<<t, mul=(u,r,i)=>[u[0]*r-u[1]*i, u[0]*i+u[1]*r];
    for(let i=0;i<this.re.length;i++){
      if(i&bit) continue; const j=i|bit;
      const a=mul(U[0],this.re[i],this.im[i]), b=mul(U[1],this.re[j],this.im[j]);
      const c=mul(U[2],this.re[i],this.im[i]), d=mul(U[3],this.re[j],this.im[j]);
      this.re[i]=a[0]+b[0]; this.im[i]=a[1]+b[1];
      this.re[j]=c[0]+d[0]; this.im[j]=c[1]+d[1];
    }
  }
  H(t){ const s=Math.SQRT1_2; this.gate([[s,0],[s,0],[s,0],[-s,0]],t); }
  X(t){ this.gate([[0,0],[1,0],[1,0],[0,0]],t); }
  Z(t){ this.gate([[1,0],[0,0],[0,0],[-1,0]],t); }
  CNOT(c,t){
    for(let i=0;i<this.re.length;i++){
      if((i>>c&1) && !(i>>t&1)){ const j=i|(1<<t);
        [this.re[i],this.re[j]]=[this.re[j],this.re[i]];
        [this.im[i],this.im[j]]=[this.im[j],this.im[i]]; }
    }
  }
  prob(i){ return this.re[i]**2+this.im[i]**2; }
}
