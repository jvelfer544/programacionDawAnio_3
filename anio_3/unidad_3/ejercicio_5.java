package anio_3.unidad_3;

import java.util.Random;
import java.util.Scanner;

public class ejercicio_5 {
	/*
	 * Escribe un programa que genere un array de 10 caracteres conteniendo letras
	 * minúsculas aleatorias y las muestre por pantalla separadas por espacios. A
	 * continuación, el programa solicitará por teclado dos letras separadas por un
	 * espacio; el programa reemplazará todas las ocurrencias de la primera letra
	 * por la segunda en la secuencia. Las letras modificadas deberán mostrarse
	 * transformadas en mayúscula. Ejemplo de ejecución: Secuencia original: a b c r
	 * q p s r t e Escribe dos letras separadas por espacio: r m Secuencia
	 * resultante: a b c M q p s M t e
	 */
	public static void main(String[] args) {
		Scanner input = new Scanner(System.in);
		char[] caracteres = new char[10];
		Random random = new Random();

		for (int i = 0; i < caracteres.length; i++) {
			caracteres[i] = (char) ('a' + random.nextInt(26));

			System.out.print(caracteres[i] + " ");
		}
			
		System.out.println();
		System.out.println("Introduce dos letras separadas por un espacio");
		String letra = input.nextLine();
		
		char letraBuscar = letra.charAt(0);
		char letraNueva = letra.charAt(2);
		
			for(int i=0; i < caracteres.length; i++) {
				if(letraBuscar == caracteres[i]) {
					caracteres[i] = Character.toUpperCase(letraNueva);
				}
				
				System.out.print(caracteres[i] + " ");
			}

	}

}
