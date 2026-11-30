package anio_3.unidad_3;

import java.util.Locale;
import java.util.Scanner;

public class prueba {

	public static void main(String[] args) {
		Scanner scanner = new Scanner(System.in);

		// --- APARTADO A: Validar el código de la factura ---
		System.out.print("Introduce el código de factura: ");
		String codigoFactura = scanner.nextLine().trim();
		
		String patron = "^([A-Z]{3}-2[0-9]{3}-[0-9]{6})$";
		
		String nuevoImporteEntrada = "";
		
		if(codigoFactura.matches(patron)) {
			System.out.println("factura Correcta");
			// Verificar formato, en caso positivo seguir, si no terminar programa
			
			// --- APARTADO B: Validar importe monetario ---
			System.out.print("Introduce el importe monetario: ");
			String importeEntrada = scanner.nextLine();
			String patronNumero = "^(\\d+([.,]\\d{1,6})?)$";
			
				nuevoImporteEntrada = importeEntrada.replaceAll("\\s+", "");
			
			if(nuevoImporteEntrada.isBlank()) {
				System.out.println("El importe  No es correcto ");
				
			} else {
				if(nuevoImporteEntrada.matches(patronNumero)) {
					String cadenaFinal = nuevoImporteEntrada.replaceAll(",", ".");
					
					float numeroFinal = Float.parseFloat(cadenaFinal);
					numeroFinal *= 100f;
					numeroFinal = Math.round(numeroFinal);
					numeroFinal /= 100f;
					System.out.printf(Locale.US, "%.2f",numeroFinal);

				} else {
					System.out.println("El importe es incorrecto ");
					
				}
			}
			
			scanner.close();
			
		} else {
			System.out.println("factura Incorrecta");
			
		}
		
		// Descartar entradas nulas o en blanco  y verificar formato
		// --- APARTADO C: Normalizar el importe solo en caso de ser válido ---
		// Convertir a numérico y redondear a 2 decimales usando Math.round
		// Formatear asegurando el punto decimal y 2 cifras. Usar el formato %.2f
	}

}
