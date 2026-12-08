package ejerciciosArrays1Anio1;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio5 {
	/*
	 * write a program that reads 15 numbers from the keyboard and stores them in a
	 * array. Rotate the elements of the array one position to the right, that is,
	 * the element at position 0 should move to position 1, the element at position
	 * 1 to position 2, and so on. The number currently at the last position should
	 * move to position 0. Finally, display the contents of the array.
	 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);

		int[] numeros = new int[5];

		System.out.println("Introduce 5 números: ");

		for (int i = 0; i < numeros.length; i++) {
			numeros[i] = input.nextInt();
		}

		System.out.println(Arrays.toString(numeros));
		
		int aux = numeros[numeros.length - 1];
		
		for (int i = numeros.length - 1; i >= 1; i--) {
		//  numeros[4] = numeros[3]; 
		//  numeros[3] = numeros[2]; 
		//  numeros[2] = numeros[1]; 
		//  numeros[1] = aux = 9; 	
			numeros[i] = numeros[i-1];
		}
		
		numeros[0] = aux;
		
		System.out.println(Arrays.toString(numeros));
		input.close();
	}
}
