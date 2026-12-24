package anio_3.unidad_4.areaEnLaNube;

public class FechaMain {

	public static void main(String[] args) {

		Fecha objFecha1 = new Fecha(enumMes.JULIO);
		objFecha1.setDia(15);
		objFecha1.setAnio(2021);
		
		System.out.println("La fecha es: " + objFecha1.toString());
		
		String esVerano = objFecha1.isSummer() ? "Es Verano" : "No es verano";
		System.out.println(esVerano);
		
		
		Fecha objFecha2 = new Fecha(15, enumMes.DICIEMBRE, 2015);
		objFecha2.getAnio();
		System.out.println("La fecha es: " + objFecha2.toString());
		
		String esVerano2 = objFecha2.isSummer() ? "Es Verano" : "No es verano";
		System.out.println(esVerano2);
		
	}

}
