import { pool } from "../db/index.js";
import { AppError } from "../error/AppError.js";
import { successRes } from "../utils/succes-res.js";

class AddressController {
    async create(req, res, next) {
        try {
            const { address, userid } = req.body;

            if (!address && !userid)
                throw new AppError("address or userid required");

            const data = await pool.query(
                `insert into address (address, userid) values ($1, $2) returning *`,
                [address, userid]
            );

            if (data.rows.length === 0)
                throw new AppError("address is required", 400);

            return successRes(res, data.rows, 201);
        } catch (error) {
            next(error);
        }
    }

    async getAll(_, res, next) {
        try {
            const data = await pool.query(
                `SELECT 
                a.address,
                u.id AS userid,
                u.name,
                p.id AS phoneid,
                p.phonenumber
            FROM address a
            JOIN users u ON a.userid = u.id
            LEFT JOIN phonenumbers p ON p.userid = u.id`
            );

            return successRes(res, data.rows);
        } catch (error) {
            next(error);
        }
    }

    async getByAdress(req, res, next) {
        try {
            const { address } = req.body;
            
            
            if (!address?.trim()) {
                throw new AppError("Address is required", 400);
            }

            const data = await pool.query(
                `SELECT 
					a.address,
					u.id AS userid,
					u.name,
					p.id AS phoneid,
					p.phonenumber
				FROM address a
				JOIN users u ON a.userid = u.id
				LEFT JOIN phonenumbers p ON p.userid = u.id
				WHERE a.address ILIKE '%' || $1 || '%'`,
                [address]
            );
            console.log(address);
            if (data.rows.length === 0) {
                throw new AppError("No user found for this address", 404);
            }

            return successRes(res, data.rows);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
    try {
        const id = Number(req.params.id);
        const { address, userid } = req.body;

        if (isNaN(id) || id < 0) {
            throw new AppError("Invalid address ID", 409);
        }

        const updated = await pool.query(
            `UPDATE address
             SET 
                address = COALESCE($1, address),
                userid = COALESCE($2, userid)
             WHERE id = $3
             RETURNING *`,
            [address, userid, id]
        );

        if (updated.rows.length === 0) {
            throw new AppError("Address not found", 404);
        }

        return successRes(res, updated.rows[0]);
    } catch (error) {
        next(error);
    }
}


    async delete(req, res, next) {
        try {
            const id = Number(req.params.id);

            if (isNaN(id) || id < 0)
                throw new AppError(`Invalid ID: ${id}`, 409);

            const deleted = await pool.query(
                `delete from address where id = $1 returning *`,
                [id]
            );

            if (deleted.rows.length === 0) {
                throw new AppError(`Address not found`, 404);
            }

            return successRes(res, {});
        } catch (error) {
            next(error);
        }
    }
}

export default new AddressController();
