package ejerciciosArrays1Anio2;

public class ejercicio1 {
	/*
	 * Create an integer array with 10 positions. Initialize it with the numbers from twenty
	 * to 30 consecutively. Once you have initialized the array, print it.
	 */
	public static void main(String[] args) {
		
		int[] numeros = new int[11];
		
		for(int i=0; i < numeros.length; i++) {
			numeros[i] = 20 + i;
			System.out.print(numeros[i] + " ");
		}
	}

}
