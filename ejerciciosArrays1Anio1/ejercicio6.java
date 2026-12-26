package ejerciciosArrays1Anio1;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio6 {
/*
 * Escribe un programa que genere 100 números aleatorios del 0 al 20 y que los
   muestre por pantalla separados por espacios. El programa pedirá entonces por
   teclado dos valores y a continuación cambiará todas las ocurrencias del primer
   valor por el segundo en la lista generada anteriormente. Los números que se
   han cambiado deben aparecer entrecomillados.
 */
	
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		
		int[] numeros = new int[100];
		int[] arrayAux = new int[numeros.length];
		
		for (int i = 0; i < numeros.length; i++) {
			numeros[i] = (int) (Math.random()*21);
			arrayAux[i] = numeros[i];
			System.out.print(numeros[i] + " ");
		}
		
		System.out.println();
		System.out.println("Introduce el primer valor de dos: ");
		int num1 = input.nextInt();
		System.out.println("Introduce el Segundo valor de dos :");
		int num2 = input.nextInt();
		
		for (int i = 0; i < arrayAux.length; i++) {
			if(arrayAux[i] == num1) {
				arrayAux[i] = num2;
			} 
		}
		
		for (int i = 0; i < arrayAux.length; i++) {
			if(arrayAux[i] != numeros[i]) {
				System.out.print("\"" + arrayAux[i] + "\"" + " ");
			
			} else {
				System.out.print(arrayAux[i] + " ");
			
			}
		}
		input.close();
	}
}
