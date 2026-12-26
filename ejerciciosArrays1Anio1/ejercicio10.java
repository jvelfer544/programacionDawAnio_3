package ejerciciosArrays1Anio1;

public class ejercicio10 {
	/*
	 * Declara un array llamado "num" con dimensiones de 3 filas por 6 columnas, el
	 * cual contendrá números enteros. Asigna los valores de acuerdo con la
	 * siguiente tabla y presenta el contenido de todos los elementos del array en
	 * forma tabular, tal como se ilustra en la figura.
	 */
	public static void main(String[] args) {

		int[][] num = new int[3][6];

		num[0][0] = 0;
		num[0][1] = 30;
		num[0][2] = 2;
		num[0][5] = 5;
		num[1][0] = 75;
		num[1][4] = 0;
		num[2][2] = -2;
		num[2][3] = 9;
		num[2][5] = 11;

		System.out.print("Array num    columna0    columna1    columna2    columna3    columna4    columna5\n");
		for (int i = 0; i < num.length; i++) {
			System.out.printf("  Fila %-8d",i);
			// num[i] es i la longitud de la fila que esa longitud son las columnas.
			// dicho de otra manera, seria: ¿Cuántos elementos(columnas) tiene la fila i?
		/*
		* En resumen:
		  Bucle externo (i): recorre las filas → usa num.length (3).		
		  Bucle interno (j): se mete dentro de la fila i para recorrer sus columnas → usa num[i].length (6).
		*/
			for (int j = 0; j < num[i].length; j++) {
				System.out.printf("%-12d", num[i][j]);
			}
			
			System.out.println();
		}
	}
}
