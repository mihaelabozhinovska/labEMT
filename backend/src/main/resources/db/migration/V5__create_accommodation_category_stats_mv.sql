CREATE MATERIALIZED VIEW accommodation_category_stats_mv AS
SELECT
    a.category AS category,
    COUNT(*) AS total_accommodations,
    COALESCE(SUM(a.num_rooms), 0) AS total_rooms,
    COALESCE(AVG(a.num_rooms)::float, 0) AS average_rooms
FROM accommodations a
GROUP BY a.category;