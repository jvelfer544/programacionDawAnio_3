package anio_3.unidad_3;

import java.util.Scanner;

import org.apache.commons.lang3.StringUtils;

public class ValidadorFinanciero {
	public static void main(String[] args) {
		Scanner scanner = new Scanner(System.in);

		// --- APARTADO A: Validar el código de la factura ---
		System.out.print("Introduce el código de factura: ");
		String codigoFactura = scanner.nextLine().trim();
		System.out.println();
		boolean validoFactura = false;
		// Verificar formato, en caso positivo seguir, si no terminar programa
		String patron = "^[A-Z]{3}-([0-9]{4}-\\d{1,6})$";

		if (codigoFactura.matches("^[A-Z]{3}-(2[0-9]{3}-\\d{1,6})$")) {
			validoFactura = true;

		} else {
			System.out.println("La factura es incorrecta");
			validoFactura = false;
		}

		// --- APARTADO B: Validar importe monetario ---
		String nuevaCadenaImporte = "";
		float dosDecimales = 0;
		if (validoFactura) {
			String patronImporte = "\\d+(\\.|\\,)?(\\d)*";

			System.out.print("Introduce el importe monetario: ");
			String importeEntrada = scanner.nextLine().trim();

//			if(importeEntrada.matches("\\s+")){
//				importeEntrada = importeEntrada.replace("\\s+", "");
//			}
			String cadenaNormal = "";
			for (int i = 0; i < importeEntrada.length(); i++) {
				char car = importeEntrada.charAt(i);
				
				if (car == ' ') {
					
				} else {
					cadenaNormal += car;
				}
			}
			
			
			if (cadenaNormal.isEmpty()) {
				System.out.println("El importe no es correcto");
			} else {
				
				if (cadenaNormal.matches(patronImporte)) {

//					
					nuevaCadenaImporte = cadenaNormal.replace(",", ".");
					//nuevaCadenaImporte = importeEntrada.replace(" ", "");
					
					
					dosDecimales = Float.parseFloat(nuevaCadenaImporte);
					dosDecimales = Math.round(dosDecimales);

					System.out.printf("%.2f", dosDecimales);

				} else {
					System.out.println("El número no es correcto");
				}

			}
		}

		scanner.close();

		// Descartar entradas nulas o en blanco y verificar formato

		// --- APARTADO C: Normalizar el importe solo en caso de ser válido ---

		// Convertir a numérico y redondear a 2 decimales usando Math.round

		// Formatear asegurando el punto decimal y 2 cifras. Usar el formato %.2f

	}

}
