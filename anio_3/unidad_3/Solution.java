package anio_3.unidad_3;
//Esquema de la entrada: caso de prueba que marca el final
import java.util.Scanner;

public class Solution {

static Scanner in;

public static boolean casoDePrueba() {

 // LEER CASO DE PRUEBA
 String horaMin=in.nextLine();

 if (horaMin.equals("00:00")) {
	return false;
 } else {
   // CÓDIGO PRINCIPAL AQUÍ
   // Procesa un único caso leyendo con
   // in.next*()
	 String[] horasyminutos=horaMin.split(":"); // dividir horas y minutos
	 int Medianoche=1440; // 24h en minutos
	 int horas=Integer.parseInt(horasyminutos[0]);
	 int minutos=Integer.parseInt(horasyminutos[1]); //separar datos
	 System.out.println(Medianoche-(minutos+(horas*60))); //resultado final

   return true;
 }

} // casoDePrueba

public static void main(String[] args) {

 in = new java.util.Scanner(System.in);

 while(casoDePrueba()) {

 }

} // main

} // class Solution

