package anio_3.unidad_4;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;



public class TestFechas {

	public static void main(String[] args) throws ParseException {
		Date hoy = new Date();
		hoy.setTime(-1l-3l*(1000l*60*60*24));
		SimpleDateFormat sdf_dmy = new SimpleDateFormat("HH:mm dd/MM/yyyy");
		System.out.println(sdf_dmy.format(hoy));
		
		SimpleDateFormat sdf_yyyy = new SimpleDateFormat("yyyy");
		int anio = Integer.parseInt(sdf_yyyy.format(hoy));
		//operaciones para saber si es un entero
		if (anio % 4 == 0) {			
			System.out.println("Es bisiesto");
		} else {
			System.out.println("No es bisiesto");
		}
	}

}