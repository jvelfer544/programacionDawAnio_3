package ejerciciosArraysBasicosAnio2;

public class ejercicio6 {
	/*
	 * Programa que crea un array de 20 elementos llamado ‘pares’ y guarde los 20
	 * primeros números pares. Mostrar por pantalla el contenido del array creado.
	 */
	public static void main(String[] args) {

		int[] pares = new int[20];
		int j = 0;
		for (int i = 2; i < 50; i++) {
			if(i %2 == 0 && j < pares.length) {
				pares[j] = i;
				j++;
			}
		}
			for (int i = 0; i < pares.length; i++) {
				System.out.print(pares[i] + " ");
			}
	}

}
