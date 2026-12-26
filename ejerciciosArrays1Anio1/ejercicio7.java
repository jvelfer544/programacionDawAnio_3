package ejerciciosArrays1Anio1;

import java.util.Scanner;

public class ejercicio7 {
/*
 * Realiza un programa que pida la temperatura media que ha hecho en cada mes
   de un determinado año y que muestre a continuación un diagrama de barras
   horizontales con esos datos. Las barras del diagrama se pueden dibujar a base
   de asteriscos o cualquier otro carácter.
 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		String[] mes = {
						  "Enero","Febrero","Marzo",
						  "Abril","Mayo","Junio",
						  "Julio","Agosto","Septiembre",
						  "Octubre","Noviembre","Diciembre"
						  };
		
		int[] temp = new int[12];
		for (int i = 0; i < mes.length; i++) {
			System.out.printf("Introduce la temperatura del mes %s: ", mes[i]);
			temp[i] = input.nextInt();
		}
		
		for (int i = 0; i < mes.length; i++) {
			// %-10s (alineado a la izquierda): el signo - mueve el texto a la izquierda
			// y rellena con espacios a la derecha.
			System.out.printf("mes %-10s ",mes[i]);
			for (int j = 0; j < temp[i]; j++) {
				System.out.print("*");
			}
			System.out.println();
		}
		
		input.close();
	}

}
