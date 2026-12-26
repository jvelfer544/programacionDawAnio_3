package ejerciciosArraysBasicosAnio2;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio3 {
	/*
	 * Calcular la media de una serie de números que se leen por teclado. Programa
	 * Java que lea por teclado 10 números enteros y los guarde en un array. A
	 * continuación, calcula y muestra por separado la media de los valores
	 * positivos y la de los valores negativos.
	 */
	public static void main(String[] args) {

		Scanner input = new Scanner(System.in);
		
		int[] num = new int[10];
		
		System.out.println("Introduce 10 números: ");
		for (int i = 0; i < num.length; i++) {
			System.out.printf("Introduce el número %d: ", (i+1));
			num[i] = input.nextInt();
		}
		
		
		int contNumPos = 0;
		int contNumNeg = 0;
		int sumaPos = 0;
		int sumaNeg = 0;
		float mediaPos = 0;
		float mediaNeg = 0;
		
		for (int i = 0; i < num.length; i++) {
			if(num[i] > 0) {
				contNumPos++;
				sumaPos += num[i];
			} else if(num[i] < 0){
				contNumNeg++;
				sumaNeg += num[i];
			}
		}
		
		if(contNumPos == 0) {
			System.out.println("No se han introducido ningún número positivo");
		} else {
			mediaPos = (float) sumaPos / contNumPos;
			System.out.printf("La media de números positivos es %.2f: ", mediaPos);
			System.out.println();
		}
		
		if(contNumNeg == 0) {
			System.out.println("No se han introducido ningún número Negativo");
		} else {
			mediaNeg = (float) sumaNeg / contNumNeg;
			System.out.printf("La media de números negativos es %.2f: ", mediaNeg);
			System.out.println();
		}

		input.close();
	}
}
