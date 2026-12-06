package anio_3.unidad_3;

import java.util.Scanner;

import org.apache.commons.lang3.StringUtils;

import java.util.Locale;

public class ValidadorFinanciero {
// Descartar entradas nulas o en blanco y verificar formato
// --- APARTADO C: Normalizar el importe solo en caso de ser válido ---
// Convertir a numérico y redondear a 2 decimales usando Math.round
// Formatear asegurando el punto decimal y 2 cifras. Usar el formato %.2f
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
			String patronImporte = "^(\\d+([.,]\\d{1,6})?)$";

			System.out.print("Introduce el importe monetario: ");
			String importeEntrada = scanner.nextLine().trim();
			// este replace() va sin el matches y sin el if porque matches("\\s+"); te
			// obliga a que a cadena que compruebas tiene que seguir el patrón, en este caso
			// solo espacios, si tiene otro carácter te devuelve false.
			importeEntrada = importeEntrada.replace(" ", "");
			
			if (importeEntrada.isBlank()) {
				System.out.println("El importe no es correcto");
			} else {
				if (importeEntrada.matches(patronImporte)) {

					nuevaCadenaImporte = importeEntrada.replace(",", ".");
					
					dosDecimales = Float.parseFloat(nuevaCadenaImporte);
					dosDecimales *= 100;
					dosDecimales = Math.round(dosDecimales);
					dosDecimales /= 100f;
					
					System.out.printf(Locale.US, "%.2f", dosDecimales);

				} else {
					System.out.println("El importe no es correcto");
					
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
