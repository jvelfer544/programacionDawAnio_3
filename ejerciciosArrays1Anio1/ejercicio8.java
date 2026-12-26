package ejerciciosArrays1Anio1;

import java.util.Scanner;

public class ejercicio8 {
	/*
	 * Realiza un programa que pida 8 números enteros y que luego muestre esos
	 * números junto con la palabra “par” o “impar” según proceda.
	 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);

		int[] numero = new int[8];
		System.out.println("Introduce 8 números enteros: ");
		for (int i = 0; i < numero.length; i++) {
			System.out.printf("Introduce el número %d: ", i+1);
			numero[i] = input.nextInt();
		}

		for (int i = 0; i < numero.length; i++) {
			if (numero[i] % 2 == 0) {
				System.out.println(numero[i] + " par");
			} else {
				System.out.println(numero[i] + " impar");
			}
		}
		
		input.close();
	}
}
