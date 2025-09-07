/* Se dictan 2 cursos distintos (1, 2), de los cuales se conoce su nombre, precio y cantidad de 
 estudiantes a admitir. Por cada aspirante se conoce su nombre, condición (i. normal, ii. becado 
 y curso a elegir. Los becados tendrán 50% dcto. Se desean procesar las inscripciones y reportar
 por cada aspirante a) el monto a pagar, y por la academia: b) total inscritos en cada curso, y
 c) monto total recibido.
 La academia suministra el siguiente formato de salida, sabiendo que los cursos son
 1: Matemáticas ($10 y 5 cupos) y Química ($15 y 4 cupos), y suponiendo que se procesaron a
 Juan, Carlos, Ana y Raúl como aspirantes, quienes pedían los cursos 2, 1, 1, 1 respectivamente,
y que sólo Carlos y Raul eran becados:
 Juan debe pagar $15
 Carlos debe pagar $10
 Ana debe pagar $10
 Raúl debe pagar $10
 Se inscribieron 3 estudiantes en matemáticas
 Se inscribieron 1 estudiantes en química
 La academia recibe un total de $45*/

import Cl_curso from "./Cl_curso.js";
import Cl_academia from "./Cl_academia.js";

let aspirante1 = new Cl_curso("juan","i",2);
let aspirante2 = new Cl_curso("carlos","ii",1);
let aspirante3 = new Cl_curso("ana","i",1);
let aspirante4 = new Cl_curso("raul","ii",1);
let academia = new Cl_academia();

academia.procesarcurso(aspirante1);
academia.procesarcurso(aspirante2);
academia.procesarcurso(aspirante3);
academia.procesarcurso(aspirante4);

alert(`el aspirante: ${aspirante1.nombre}: debe pagar: $${aspirante1.montoApagar()}
       el aspirante: ${aspirante2.nombre}: debe pagar: $${aspirante2.montoApagar()}
       el aspirante: ${aspirante3.nombre}: debe pagar: $${aspirante3.montoApagar()}
       el aspirante: ${aspirante4.nombre}: debe pagar: $${aspirante4.montoApagar()}`);
alert(`se inscribieron: 
 ${academia.cntCursoM} en matematicas
 ${academia.cntCursoQ} en quimica
 `);
alert(`monto total recibido: ${academia.montoTotalrecibido()}`);
