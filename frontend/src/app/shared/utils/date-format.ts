export function formatSpanFechaHora(fecha: string, hora: string): string {
    const [year, month, day] = fecha.split('-').map(Number);
    const dt = new Date(year, month - 1, day);
    const fechaStr = dt.toLocaleDateString('es-AR', { day: '2-digit', month: 'long', year: 'numeric' });
    return `${fechaStr} · ${hora}`;
}