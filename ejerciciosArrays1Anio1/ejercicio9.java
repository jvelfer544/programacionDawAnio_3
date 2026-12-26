package ejerciciosArrays1Anio1;

public class ejercicio9 {
	/*
	 * Escribe un programa que genere 20 números enteros aleatorios entre 0 y 100 y
	 * que los almacene en un array. El programa debe ser capaz de pasar todos los
	 * números pares a las primeras posiciones del array (del 0 en adelante) y todos
	 * los números impares a las celdas restantes. Utiliza arrays auxiliares si es
	 * necesario.
	 */
	public static void main(String[] args) {

		int[] numero = new int[20];

		int contPar = 0;
		int contImpar = 0;
		
		for (int i = 0; i < numero.length; i++) {
			numero[i] = (int) (Math.random() * 101);
			if (numero[i] % 2 == 0) {
				contPar++;
			} else {
				contImpar++;
			}
		}

		int[] auxPar = new int[contPar];
		int[] auxImpar = new int[contImpar];
		
			contPar = 0;
			contImpar = 0;

		for (int i = 0; i < numero.length; i++) {
			if (numero[i] % 2 == 0) {
				auxPar[contPar] = numero[i];
				contPar++;
			} else {
				auxImpar[contImpar] = numero[i];
				contImpar++;
			}
		}
		
		for (int i = 0; i < auxPar.length; i++) {
			numero[i] = auxPar[i];
		}
		for (int i = 0; i < auxImpar.length; i++) {
			numero[auxPar.length + i] = auxImpar[i];
		}
		
		for (int j = 0; j < numero.length; j++) {
			System.out.print(numero[j] + " ");
			
		}
		
		
	}

}
