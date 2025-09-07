export default class Cl_academia{
  
 constructor(){
 this.cntCursoM = 0;
 this.cntCursoQ = 0;
 this.acMontototal = 0;
  }
   procesarcurso(c){
    this.acMontototal += c.montoApagar();
    if (c.inscrito == 1){
        this.cntCursoM++;
    } else if (c.inscrito == 2){
        this.cntCursoQ++;
    }else{
        return "curso no valido";
    }
  }
    montoTotalrecibido(){
        return this.acMontototal;
    }    
}

