const pool = require("../config/database");

// Convert PostgreSQL NUMERIC and BIGINT values
// into API-friendly JavaScript numbers.
const mapOrder = (order, items) => ({
    ...order,
    id: Number(order.id),
    totalAmount: Number(order.total_amount),
    createdAt: order.created_at,
    updatedAt: order.updated_at,
    items: items.map(item => ({
        id: Number(item.id),
        productId: Number(item.product_id),
        productName: item.product_name,
        quantity: item.quantity,
        unitPrice: Number(item.unit_price),
        subtotal: Number(item.subtotal)
    }))
});

// Create order using database transaction
const createOrder = async (orderData) => {

    const client = await pool.connect();

    try {

        // Start transaction
        await client.query("BEGIN");

        // Insert order
        const orderQuery = `
            INSERT INTO public.orders
                (total_amount, status)
            VALUES
                ($1, $2)
            RETURNING *
        `;

        const orderResult = await client.query(
            orderQuery,
            [orderData.totalAmount, "PENDING"]
        );

        const order = orderResult.rows[0];

        // Insert order items
        const items = [];

        for (const item of orderData.items) {

            const itemQuery = `
                INSERT INTO public.order_items
                (
                    order_id,
                    product_id,
                    product_name,
                    quantity,
                    unit_price,
                    subtotal
                )
                VALUES ($1, $2, $3, $4, $5, $6)
                RETURNING *
            `;

            const itemResult = await client.query(
                itemQuery,
                [
                    order.id,
                    item.productId,
                    item.productName,
                    item.quantity,
                    item.unitPrice,
                    item.subtotal
                ]
            );

            items.push(itemResult.rows[0]);
        }

        // Commit transaction
        await client.query("COMMIT");

        return mapOrder(order, items);

    } catch (error) {

        // Rollback if anything fails
        await client.query("ROLLBACK");

        throw error;

    } finally {

        // Always release connection
        client.release();
    }
};

// Get all orders
const getAllOrders = async () => {

    const orderQuery = `
        SELECT *
        FROM public.orders
        ORDER BY created_at DESC, id DESC
    `;

    const orderResult = await pool.query(orderQuery);

    if (orderResult.rows.length === 0) {
        return [];
    }

    const orderIds = orderResult.rows.map(order => order.id);

    const itemsQuery = `
        SELECT *
        FROM public.order_items
        WHERE order_id = ANY($1::bigint[])
        ORDER BY id ASC
    `;

    const itemsResult = await pool.query(itemsQuery, [orderIds]);

    return orderResult.rows.map(order => {

        const items = itemsResult.rows.filter(
            item => item.order_id === order.id
        );

        return mapOrder(order, items);
    });
};

// Get order by ID
const getOrderById = async (id) => {

    const orderQuery = `
        SELECT *
        FROM public.orders
        WHERE id = $1
    `;

    const orderResult = await pool.query(orderQuery, [id]);

    if (orderResult.rows.length === 0) {
        return null;
    }

    const order = orderResult.rows[0];

    const itemsQuery = `
        SELECT *
        FROM public.order_items
        WHERE order_id = $1
        ORDER BY id ASC
    `;

    const itemsResult = await pool.query(itemsQuery, [id]);

    return mapOrder(order, itemsResult.rows);
};

// Update order status
const updateOrderStatus = async (id, status) => {

    const query = `
        UPDATE public.orders
        SET
            status = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETURNING *
    `;

    const result = await pool.query(query, [status, id]);

    if (result.rows.length === 0) {
        return null;
    }

    return await getOrderById(id);
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrderById,
    updateOrderStatus
};