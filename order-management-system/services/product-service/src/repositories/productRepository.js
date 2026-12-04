const pool = require("../config/database");

// Convert PostgreSQL data into API-friendly values
const mapProduct = (row) => ({
    ...row,
    id: Number(row.id),
    price: Number(row.price)
});

// Get all products
const getAll = async () => {

    const query = `
        SELECT *
        FROM public.products
        ORDER BY id ASC
    `;

    const result = await pool.query(query);

    return result.rows.map(mapProduct);
};

// Get product by ID
const getById = async (id) => {

    const query = `
        SELECT *
        FROM public.products
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows.length > 0
        ? mapProduct(result.rows[0])
        : null;
};

// Create product
const create = async (productData) => {

    const { name, description, price, stock } = productData;

    const query = `
        INSERT INTO public.products
            (name, description, price, stock)
        VALUES
            ($1, $2, $3, $4)
        RETURNING *
    `;

    const values = [
        name,
        description || null,
        price,
        stock
    ];

    const result = await pool.query(query, values);

    return mapProduct(result.rows[0]);
};

// Update product
const update = async (id, productData) => {

    const allowedFields = [
        "name",
        "description",
        "price",
        "stock"
    ];

    const fields = Object.keys(productData)
        .filter(key => allowedFields.includes(key));

    if (fields.length === 0) {
        return getById(id);
    }

    const values = fields.map(field => productData[field]);

    const setClauses = fields.map((field, index) => {
        return `${field} = $${index + 1}`;
    });

    setClauses.push("updated_at = CURRENT_TIMESTAMP");

    values.push(id);

    const query = `
        UPDATE public.products
        SET ${setClauses.join(", ")}
        WHERE id = $${values.length}
        RETURNING *
    `;

    const result = await pool.query(query, values);

    return result.rows.length > 0
        ? mapProduct(result.rows[0])
        : null;
};

// Delete product
const remove = async (id) => {

    const query = `
        DELETE FROM public.products
        WHERE id = $1
        RETURNING id
    `;

    const result = await pool.query(query, [id]);

    return result.rowCount > 0;
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};