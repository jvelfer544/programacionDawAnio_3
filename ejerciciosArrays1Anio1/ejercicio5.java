package ejerciciosArrays1Anio1;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio5 {
	/*
	 * Escribe un programa que lea 15 números por teclado y que los almacene en un
	   array. Rota los elementos de ese array una posición a la derecha, es decir, el
	   elemento de la posición 0 debe pasar a la posición 1, el de la 1 a la 2, etc. El
	   número que se encuentra en la última posición debe pasar a la posición 0.
	   Finalmente, muestra el contenido del array.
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
		
		///System.out.println(Arrays.toString(numeros));
		
		for (int i = 0; i < numeros.length; i++) {
			System.out.print(numeros[i] + " ");
		}
		input.close();
	}
}
