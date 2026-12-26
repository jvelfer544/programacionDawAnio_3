package ejerciciosArrays1Anio1;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio4ConSort {
/*
 * Escribe un programa que pida 10 números por teclado y que luego muestre los
   números introducidos junto con las palabras “máximo” y “mínimo” al lado del
   máximo y del mínimo respectivamente.	
 */
	
	// AQUÍ LOS ESTOY ORDENANDO CON SORT
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);

		int[] numeros = new int[10];

		System.out.println("Introduce 10 números por teclado: ");
		for (int i = 0; i < numeros.length; i++) {
			numeros[i] = input.nextInt();
		}
			Arrays.sort(numeros);
			//System.out.println(Arrays.toString(numeros));
			
			int mayor = -1;
			int menor = 999;
			
			for (int i = 0; i < numeros.length; i++) {
				if(numeros[i] > mayor) {
					mayor = numeros[i];
				} 
				if(numeros[i] < menor) {
					menor = numeros[i];
				}
				System.out.print(numeros[i] + " ");
				System.out.println();
			}
			
			for (int i = 0; i < numeros.length; i++) {
				if(numeros[i] != menor && numeros[i] != mayor) {
					System.out.println(numeros[i]);
					
				} else if(numeros[i] == menor){
					System.out.println(numeros[i] + " es el menor ");
					
				} else {
					System.out.println(numeros[i] + " es el mayor");
				}
			}
	}
}
