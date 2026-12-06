package anio_3.unidad_4.areaEnLaNube;

public class UsoCoche {

	public static void main(String[] args) {

		// PRIMERA INSTANCIA O OBJETO:
		Coche renault = new Coche();
		
		renault.ancho = 1523.3;
		
		renault.arrancar();
		
		Coche mazda = new Coche();
		
		mazda.color = "azul";
		
		mazda.girar();
	}

}
