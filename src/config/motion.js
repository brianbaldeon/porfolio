// Configuración global de las animaciones al hacer scroll.
// Cambiá estos valores y se aplican en todo el sitio.

// false → reveal bidireccional: los elementos se ocultan al salir de pantalla y se
//         vuelven a animar cada vez que entran (bajando o subiendo).
// true  → aparecen una sola vez y se quedan visibles.
export const REVEAL_ONCE = false

// Duración de cada aparición (ms). Rango recomendado: 600–800.
export const DURATION = 750

// Retraso entre elementos de una lista (ms). Rango recomendado: 80–150.
export const STAGGER = 110

// Cuánto se desplaza un elemento antes de aparecer (px). Rango recomendado: 40–60.
export const DISTANCE = 48

// Curva: arranca rápido y frena suave, repartiendo el movimiento en toda la duración
// (ease-out "cubic"). Para algo más enérgico: 'cubic-bezier(0.22, 1, 0.36, 1)' (expo).
export const EASING = 'cubic-bezier(0.33, 1, 0.68, 1)'
