package ejerciciosArrays1Anio1;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio2 {
/*
 *  Escribe un programa que lea 10 números por teclado y que luego los muestre
	en orden inverso, es decir, el primero que se introduce es el último en
	mostrarse y viceversa.a 
 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		int[] numeros = new int[10];
		
		for(int i=0; i <= numeros.length-1; i++) {
			System.out.printf("Introduce el %d número por teclado: ", i);
			numeros[i] = input.nextInt();
		}
//			System.out.println(Arrays.toString(numeros));
		
		for(int i=numeros.length-1; i >= 0; i--) {
			System.out.println("numeros en la posición " + i + " : " + numeros[i]);
		}
	}
}
