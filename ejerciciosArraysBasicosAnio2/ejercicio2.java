package ejerciciosArraysBasicosAnio2;

import java.util.Scanner;

public class ejercicio2 {
	/*
	 * Haz lo mismo que en el ejercicio anterior pero esta vez inicializa el array
	 * pidiendo los números por teclado.
	 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		
		int[] num = new int[11];
		
		System.out.println("Introduce los números del 20 al 30: ");
		for (int i = 0; i < num.length; i++) {
			System.out.printf("introduce el número %d: ", (i+1));
			num[i] = input.nextInt();
		}
		
		for (int i = 0; i < num.length; i++) {
			if(num[i] != num[num.length-1]) {
				System.out.print(num[i] + " ");
			} else {
				System.out.print(num[i]);
				
			}
		}
		
	}

}
