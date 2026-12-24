package anio_3.unidad_4;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;

public class UtilidadesFechas {
	public static boolean esFechaPasada(Date fecha) {
		Date hoy = new Date();
		boolean esPasada = fecha.getTime() > hoy.getTime();
		return esPasada;   
	}
	
	//Obtener día de la semana --> lunes, martes ...
		public static String getDiaDeLaSemana(Date fecha) {
			String diaSemana = "";
			SimpleDateFormat sdf = new SimpleDateFormat("u");
			switch (sdf.format(fecha)) {
			case "1":
				diaSemana = "lunes";
				break;
			case "2":
				diaSemana = "martes";
				break;
			case "3":
				diaSemana = "miércoles";
				break;
			case "4":
				diaSemana = "jueves";
				break;
			case "5":
				diaSemana = "viernes";
				break;
			case "6":
				diaSemana = "sábado";
				break;
			case "7":
				diaSemana = "domingo";
				break;
			default:
				break;
			}
			return diaSemana;
		}


		public static String formateaFecha(Date hoyNow, String string) {
			// TODO Auto-generated method stub
			return null;
		}

		/* retrunCalendar()
		 *  Crear un Calendar con la fecha y hora actuales.
		 *	Cambiarle el año, mes y día con set(...).
		 *	Devolver el objeto Calendar.
		 */
		public static Calendar returnCalendar(int anio, int mes, int dia) {
			Calendar calendario = Calendar.getInstance();
			calendario.set(anio, mes, dia);
			return calendario;
		}
		
		public static void modificarFecha(Calendar fecha, String campo, int num) {
			
			switch (campo) {
			case "dia":
				fecha.add(Calendar.DAY_OF_MONTH, num);
				break;
			case "mes":
				fecha.add(Calendar.MONTH, num);
				
				break;
			case "anio":
				fecha.add(Calendar.YEAR, num);
				
				break;
				
			}
		}		

}
