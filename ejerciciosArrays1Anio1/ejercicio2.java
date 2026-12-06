package ejerciciosArrays1Anio1;

import java.util.Arrays;
import java.util.Scanner;

public class ejercicio2 {
/*
 * Write a program that reads 10 numbers form the keyboard and then displays them in reverse
 *  order, in other words, the first one to be inserted is the last one to be displayed,
 *  and vice versa 
 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		int[] numeros = new int[10];
		
		for(int i=0; i <= numeros.length-1; i++) {
			System.out.printf("\nIntroduce el %d número por teclado: ", i);
			numeros[i] = input.nextInt();
		}
//			System.out.println(Arrays.toString(numeros));
		
		for(int i=0; i < numeros.length; i++) {
			System.out.println("numeros en la posición " + i + " : " + numeros[i]);
		}
	}
}
