WITH RECURSIVE turnos AS (
    -- Turnos iniciales según la fecha
    SELECT 
        hc.id_club,
        c.id_cancha,
        DATE('2025-10-17') AS fecha,
        hc.dia_semana,
        hc.hora_inicio,
        ADDTIME(hc.hora_inicio, SEC_TO_TIME(hc.duracion_turno * 60)) AS hora_fin,
        hc.duracion_turno,
        'Disponible' AS estado
    FROM Horario_Club hc
    JOIN Cancha c ON c.id_club = hc.id_club
    WHERE hc.id_club = 1
      AND hc.dia_semana = CASE DAYOFWEEK('2025-10-17')
                            WHEN 1 THEN 'Domingo'
                            WHEN 2 THEN 'Lunes'
                            WHEN 3 THEN 'Martes'
                            WHEN 4 THEN 'Miércoles'
                            WHEN 5 THEN 'Jueves'
                            WHEN 6 THEN 'Viernes'
                            WHEN 7 THEN 'Sábado'
                          END

    UNION ALL

    -- Turnos siguientes usando duracion_turno
    SELECT
        t.id_club,
        t.id_cancha,
        t.fecha,
        t.dia_semana,
        t.hora_fin AS hora_inicio,
        ADDTIME(t.hora_fin, SEC_TO_TIME(t.duracion_turno * 60)) AS hora_fin,
        t.duracion_turno,
        t.estado
    FROM turnos t
    WHERE ADDTIME(t.hora_fin, SEC_TO_TIME(t.duracion_turno * 60)) <= (
        SELECT hc.hora_fin
        FROM Horario_Club hc
        WHERE hc.id_club = t.id_club
          AND hc.dia_semana = t.dia_semana
    )
),

disponibles AS (
    SELECT id_club, id_cancha, fecha, hora_inicio, hora_fin, estado
    FROM turnos td
    WHERE NOT EXISTS ( -- Excluir turnos ya reservados
        SELECT 1
        FROM Turno t
        INNER JOIN Cancha c ON t.id_cancha = c.id_cancha
        WHERE c.id_club = td.id_club
          AND t.id_cancha = td.id_cancha
          AND t.fecha = td.fecha
          AND t.hora_inicio = td.hora_inicio
          AND t.hora_fin = td.hora_fin
    )
),

reservados AS (
    SELECT 
        c.id_club,
        t.id_cancha,
        t.fecha,
        t.hora_inicio,
        t.hora_fin,
        'Reservado' AS estado
    FROM Turno t
    INNER JOIN Cancha c ON t.id_cancha = c.id_cancha
    WHERE c.id_club = 1
      AND t.fecha = DATE('2025-10-17')
)

SELECT *
FROM disponibles
UNION ALL
SELECT *
FROM reservados
ORDER BY id_cancha, hora_inicio;