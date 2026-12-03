# Constitucion de Biblioteca de Prestamos

1. **Stack simple**: Solo HTML, CSS y JS. Sin servidor, sin dependencias, abre con doble clic.
2. **Spec antes de codigo**: Toda funcionalidad se documenta en specs/NNN-nombre/ (spec, plan, tareas) antes de implementarse. AGENTS.md guia a los agentes.
3. **Logica e interfaz separadas**: Las funciones de calculo puro no tocan el DOM; solo exponen datos. El renderizado es responsabilidad de una capa separada.
4. **Tests sin dependencias**: Funciones puras se testean con node --test. La interfaz se verifica manualmente en navegador. No se instalan paquetes.
5. **Datos del usuario protegidos**: localStorage con clave unica por dominio (biblioteca-prestamos); nunca borrar ni sobrescribir sin confirmacion explicita.
6. **Idioma**: Codigo, variables y textos en espanol. Traduccion opcional, nunca obligatoria.
