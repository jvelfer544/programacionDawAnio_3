package anio_3.unidad_3;

import java.util.Scanner;

import org.apache.commons.lang3.StringUtils;

public class nocheVieja {

	public static void main(String[] args) {

		Scanner input = new Scanner(System.in);
		System.out.println("Introduce las horas: ");
		String horasMinutos = input.nextLine();

		String[] horasArray = horasMinutos.split(":");

		int horasTotalesMinutos = 24 * 60;
		int mediaNoche1 = 0;
		int mediaNoche2 = 0;
		int mediaNoche3 = 0;
		int mediaNoche4 = 0;
			if(horasMinutos.equals("00:00")) {
				horasMinutos += "";
			} else {
				int hora1 = Integer.parseInt(horasArray[0]);
				int minutos1 = Integer.parseInt(horasArray[1]);
				
				int horaMinuto1 = hora1 * 60;
				int minutosTotales1 = minutos1 + horaMinuto1;
				mediaNoche1 = horasTotalesMinutos - minutosTotales1;
				System.out.println(mediaNoche1);
			}
		}



}
