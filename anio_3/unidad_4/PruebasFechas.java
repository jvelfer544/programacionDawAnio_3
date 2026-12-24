package anio_3.unidad_4;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;

import anio_3.unidad_4.areaEnLaNube.Fecha;

public class PruebasFechas {

	public static void main(String[] args) {
		Date hoy = new Date();
		Date hoyOtraVez = (Date) hoy.clone();
		hoy.setTime(hoy.getTime() + 24l*60*60*1000);
		System.out.println(hoy.getTime());
		System.out.println(hoyOtraVez.getTime());
		// d M Y H m
		SimpleDateFormat sdf = new SimpleDateFormat("EEEE");
		//SimpleDateFormat sdf = new SimpleDateFormat("D");
		//hoy.setTime(0);
		//hoy.setTime(hoy.getTime() + 10*(1000l*60*60*24*365));
		System.out.println(hoy);
		System.out.println(sdf.format(hoy));
		System.out.println(sdf.format(hoyOtraVez));


//		Calendar fecha = UtilidadesFechas.returnCalendar(2026, 11, 10);
//		UtilidadesFechas.modificarFecha(fecha, "dia", -5);
		SimpleDateFormat sfg = new SimpleDateFormat("dd/MM/yyyy");
		//System.out.println(sfg.format(Fecha.getTime()));
		
	}
}
