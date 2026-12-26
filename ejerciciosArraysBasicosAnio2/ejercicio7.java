package ejerciciosArraysBasicosAnio2;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio7 {
	/*
	 * Programa Java que guarde en un array 10 números enteros que se leen por
	 * teclado. A continuación, se recorre el array y calcula cuántos números son
	 * positivos, cuántos negativos y cuántos ceros.
	 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		
		int[] num = new int[10];
		int contPos = 0;
		int contNeg = 0;
		int contCeros = 0;
		
		System.out.println("Introduce 10 números: ");
		for (int i = 0; i < num.length; i++) {
			System.out.printf("Introduce el número %d: ", i+1);
			
			num[i] = input.nextInt();
			if(num[i] > 0) {
				contPos++;
			} else if(num[i] < 0) {
				contNeg++;
			} else {
				contCeros++;
			}
		}
		
		System.out.println(Arrays.toString(num));
		System.out.println("El número de Positivos es: " + contPos);
		System.out.println("El número de Negativos es: " + contNeg);
		System.out.println("El número de Ceros es: " + contCeros);
		
		input.close();
	}

}
