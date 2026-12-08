package anio_3.unidad_4;

import java.time.LocalDate;

public class calcularAnioNacimientoYsiEsBisiesto {

	public static void main(String[] args) {

		Persona persona1 = new Persona(LocalDate.of(1978, 3, 9));
		
		System.out.println(persona1.calcularEdad());
		
		if(persona1.esBisiesto()) {
			System.out.println("El año es bisiesto");
		} else {
			System.out.println("El año no es bisiesto");
		}
	}

}
