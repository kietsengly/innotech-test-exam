-- Query 1:  top 5 customers who have spent the most in the last 6 months. 
SELECT 
    c.id,
    c.name,
    c.email,
    SUM(o.total_amount) as total_spent
FROM customers c
JOIN orders o ON c.id = o.customer_id
WHERE o.created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
GROUP BY c.id, c.name, c.email
ORDER BY total_spent DESC
LIMIT 5;

-- Query 1 Orders with items
SELECT 
    o.id as order_id,
    o.customer_id,
    o.total_amount,
    o.created_at,
    oi.id as item_id,
    oi.product_id,
    oi.quantity,
    oi.price
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
ORDER BY o.id;