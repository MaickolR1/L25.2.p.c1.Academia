export default class Cl_curso{
  constructor(nombre, condicion, inscrito){
    this.nombre = nombre;
    this.condicion = condicion;
    this.inscrito = inscrito;
  }

  set Nombre(n){
    this.nombre = n;
  }
  get Nombre(){
    return this.nombre;
  }

  set Condicion(c){
    this.condicion = c;
  }

  get Condicion(){
    return this.condicion;
  }

  set Inscrito(i){
    this.inscrito = +i;
  }

  get Inscrito(){
    return this.inscrito;
  }
  valorcurso(){
    if (this.inscrito == 1){
        return 10;
    } else
        return 15;
    
  }
  descuentoBecado(){
    if (this.condicion == "ii"){
        return this.valorcurso() * 0.5;
    } else 
        return 0;
    }
  montoApagar(){
    return this.valorcurso() - this.descuentoBecado();
  }
}