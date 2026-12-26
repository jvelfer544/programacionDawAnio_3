package ejerciciosArrays1Anio1;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio4 {
	/*
	 * Escribe un programa que pida 10 números por teclado y que luego muestre los
	 * números introducidos junto con las palabras “máximo” y “mínimo” al lado del
	 * máximo y del mínimo respectivamente.
	 */
	
	// AQUI NO LOS ESTOY ORDENANDO
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		int[] numeros = new int[10];
		int numMax = -1;
		int numMin = 999;
		System.out.println("Introduce 10 números: ");

		for (int i = 0; i < numeros.length; i++) {
			numeros[i] = input.nextInt();
			if (numeros[i] < numMin) {
				numMin = numeros[i];
			}
			if (numeros[i] > numMax) {
				numMax = numeros[i];
			}
		}

		for (int i = 0; i < numeros.length; i++) {
			if (numeros[i] != numMin && numeros[i] != numMax) {
				System.out.println(numeros[i]);

			} else if (numeros[i] == numMin) {
				System.out.println(numMin + " es el minimo");

			} else {
				System.out.println(numMax + " es el máximo");
			}
		}
	}
}
