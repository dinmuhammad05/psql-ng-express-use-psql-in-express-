import { pool } from "../db/index.js";
import { AppError } from "../error/AppError.js";
import { successRes } from "../utils/succes-res.js";

class PhoneNumberController {
    async create(req, res, next) {
        try {
            const { phonenumber: phone, userid } = req.body;

            if (!phone && !userid)
                throw new AppError("phonenumber or userid required");

            const data = await pool.query(
                `insert into phonenumbers (phonenumber, userid) values ($1, $2) returning *`,
                [phone, userid]
            );

            if (data.rows.length === 0)
                throw new AppError("phonenumber is required", 400);

            return successRes(res, data.rows, 201);
        } catch (error) {
            next(error);
        }
    }

    async getAll(_, res, next) {
    try {
        const data = await pool.query(
            `SELECT 
                p.id AS phoneId,
                p.phonenumber,
                u.id AS userid,
                u.name,
                a.address
             FROM phonenumbers p
             JOIN users u ON p.userid = u.id
             LEFT JOIN address a ON a.userid = u.id`
        );

        return successRes(res, data.rows);
    } catch (error) {
        next(error);
    }
}


    async getByPhoneNumber(req, res, next) {
        try {
            const { phonenumber: phone } = req.params;

            if (!phone?.trim()) {
                throw new AppError("phonenumber is required", 400);
            }

            const data = await pool.query(
                `SELECT 
					p.phonenumber,
					p.id AS phoneid,
					u.name,
					u.id AS userid,
					a.address
				FROM phonenumbers p
				JOIN users u ON p.userid = u.id
				LEFT JOIN address a ON a.userid = u.id
				WHERE p.phonenumber ILIKE '%' || $1 || '%'`,
                [phone]
            );

            if (data.rows.length === 0) {
                throw new AppError("Not user found for this phonenumber", 404);
            }

            return successRes(res, data.rows);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = Number(req.params.id);
            const { phonenumber: phone, userid } = req.body;

            if (isNaN(id) || id < 0) {
                throw new AppError("Invalid phone ID", 409);
            }

            const updated = await pool.query(
                `UPDATE phonenumbers
             SET 
                phonenumber = COALESCE($1, phonenumber),
                userid = COALESCE($2, userid)
             WHERE id = $3
             RETURNING *`,
                [phone, userid, id]
            );

            if (updated.rows.length === 0) {
                throw new AppError("phonenumber not found", 404);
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
                `delete from phonenumbers where id = $1 returning *`,
                [id]
            );

            if (deleted.rows.length === 0) {
                throw new AppError(`phonenumber not found`, 404);
            }

            return successRes(res, {});
        } catch (error) {
            next(error);
        }
    }
}

export default new PhoneNumberController();
