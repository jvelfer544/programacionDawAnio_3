package ejerciciosArraysBasicosAnio2;

import java.util.Scanner;

public class ejercicio4 {
	/*
	 * Programa Java que lea 10 números enteros por teclado y los guarde en un
	 * array. Calcula y muestra la media de los números que estén en las posiciones
	 * pares del array. Considera la primera posición del array (posición 0) como
	 * par.
	 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);

		int[] num = new int[10];
		int contNumPar = 0;

		System.out.println("Introduce 10 numeros");
		for (int i = 0; i < num.length; i++) {
			System.out.println("Introduce el numero 1: ");
			num[i] = input.nextInt();
		}
		
		input.close();
		int sumaPares = 0;

		for (int i = 0; i < num.length; i++) {
			if (i % 2 == 0) {
				contNumPar++;
				sumaPares += num[i];
			}
		}

		float mediaPares = (float) sumaPares / contNumPar;
		System.out.printf("La media de las posiciones Pares es %.2f: ", mediaPares);

	}
}
