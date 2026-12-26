package ejerciciosArraysBasicosAnio2;

import java.util.Iterator;

public class ejercicio1 {
/*
 * Crea un array de enteros de 10 posiciones. Inicialízalo con los números del 20 al 30 
 * consecutivamente. Una vez hayas inicializado el array, imprímelo. 
 */
	public static void main(String[] args) {
		
		int[] num = new int[11];
		
		for (int i = 0; i < num.length; i++) {
			num[i] = 20 + i;
			System.out.print(num[i] + " ");
		}
	}
}
