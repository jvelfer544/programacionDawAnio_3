package anio_3.unidad_4;

import java.time.LocalDate;
import java.time.Period;
import java.time.Year;

public class Persona {

	// ATRIBUTO
	private LocalDate fechaNacimiento;

	// CONSTRUCTOR
	public Persona(LocalDate fechaNacimiento) {
		this.fechaNacimiento = fechaNacimiento;
	}

	// MÉTODO
	public int calcularEdad() {
		LocalDate fechaHoy = LocalDate.now();
		Period edad = Period.between(fechaNacimiento, fechaHoy);
		int anio = edad.getYears();
		return anio; 
	}
	
	public boolean esBisiesto() {
		int anio = fechaNacimiento.getYear();
		boolean bisiesto = Year.isLeap(anio);
		return bisiesto;
	}
	
	
	
}