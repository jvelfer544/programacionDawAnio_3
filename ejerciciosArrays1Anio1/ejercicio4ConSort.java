package ejerciciosArrays1Anio1;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio4ConSort {
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);

		int[] numeros = new int[10];

		System.out.println("Introduce 10 números por teclado: ");
		for (int i = 0; i < numeros.length; i++) {
			numeros[i] = input.nextInt();
		}
			Arrays.sort(numeros);
			System.out.println(Arrays.toString(numeros));

	
	}
}
