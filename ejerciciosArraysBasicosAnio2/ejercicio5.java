package ejerciciosArraysBasicosAnio2;

import java.util.Scanner;

public class ejercicio5 {
	/*
	 * Programa que lee por teclado la nota de los alumnos de una clase y calcula la
	 * nota media del grupo. También muestra los alumnos con notas superiores a la
	 * media. El número de alumnos se lee por teclado. Este programa utiliza un
	 * array de elementos de tipo double que contendrá las notas de los alumnos. El
	 * tamaño del array será el número de alumnos de la clase, por lo tanto, primero
	 * se pedirá por teclado el número de alumnos y a continuación se creará el
	 * array.
	 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);

		System.out.println("Introduce el número de alumnos: ");
		int numAlum = input.nextInt();

		if (numAlum <= 0) {
			System.out.println("No puede haber un número de alumnos 0 o negativo");
		} else {
			double[] nota = new double[numAlum];
			double sumaNotas = 0;

			for (int i = 0; i < nota.length; i++) {
				System.out.printf("Introduce la notas de los alumnos %d: ", i + 1);
				nota[i] = input.nextDouble();
				sumaNotas += nota[i];
			}

			double mediaNotas = sumaNotas / numAlum;

			System.out.printf("La media de las notas es %.2f\n: ", mediaNotas);

			for (int i = 0; i < nota.length; i++) {
				if (nota[i] > mediaNotas) {
					System.out.printf("Los alumnos %d con notas superiores a la media %.2f\n", i+1, nota[i]);
				}
			}
		}
	}
}
