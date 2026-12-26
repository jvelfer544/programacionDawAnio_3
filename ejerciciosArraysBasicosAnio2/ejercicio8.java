package ejerciciosArraysBasicosAnio2;

import java.util.Scanner;

public class ejercicio8 {
	/*
	 * Programa Java que llene un array con 10 números enteros que se leen por
	 * teclado. A continuación, calcula y muestra la media de los valores positivos
	 * y la de los valores negativos del array.
	 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		int[] num = new int[10];
		int contNumPos = 0;
		int contNumNeg = 0;
		float sumaPos = 0;
		float sumaNeg = 0;
		float mediaPos = 0;
		float mediaNeg = 0;
		
		System.out.println("Introduce 10 números enteros: ");
		
		for (int i = 0; i < num.length; i++) {
			System.out.printf("Introduce el número %d: ", i+1);
			num[i] = input.nextInt();
			if(num[i] > 0) {
				sumaPos += num[i];
				contNumPos++;
			} else if(num[i] < 0) {
				sumaNeg += 	num[i];
				contNumNeg++;
			}
		}
		
		if(contNumPos == 0) {
			System.out.println("No has introducido ningún número positivo");
		} else {
			mediaPos = sumaPos / contNumPos;
			System.out.printf("La media de los números Positivos es: %.2f\n", mediaPos);
		}
		if(contNumNeg == 0) {
			System.out.println("No has introducido ningún número Negativo");
		} else {
			mediaNeg = sumaNeg / contNumNeg;
			System.out.printf("La media de los números Negativos es: %.2f\n", mediaNeg);
		}
		
		input.close();
	}

}
