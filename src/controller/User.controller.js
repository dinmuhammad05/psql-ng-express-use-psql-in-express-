import { pool } from "../db/index.js";
import { AppError } from "../error/AppError.js";
import { successRes } from "../utils/succes-res.js";

class userController {
    async create(req, res, next) {
        try {
            const { name } = req.body;
            const data = await pool.query(
                `insert into users (name) values ($1) returning *`,
                [name]
            );

            if (data.rows.length === 0)
                throw new AppError("name is required", 400);

            return successRes(res, data.rows, 201);
        } catch (error) {
            next(error);
        }
    }

    async getAll(_, res, next) {
        try {
            const data = await pool.query(
                `SELECT 
                    u.id AS userId,
                    u.name AS userName,
                    p.id AS phoneId,
                    p.phonenumber AS phoneNumber,
                    a.id AS addressId,
                    a.address AS userAddress
                FROM users u
                JOIN phonenumbers p ON u.id = p.userId
                JOIN address a ON a.userId = u.id`
            );

            return successRes(res, data.rows);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const id = Number(req.params.id);

            if (isNaN(id) || id < 0)
                throw new AppError(`Invalid ID: ${id}`, 409);

            const data = await pool.query(
                `select 
                u.id,
                u.name, 
                p.phonenumber, 
                a.address
             from users u
              join phonenumbers p ON u.id = p.userid
              join address a ON u.id = a.userid
             where u.id = $1`,
                [id]
            );

            if (data.rows.length === 0) {
                throw new AppError("User not found", 404);
            }

            return successRes(res, data.rows[0]);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const id = Number(req.params.id);
            const { name } = req.body;

            if (isNaN(id) || id < 0 || !name?.trim())
                throw new AppError(`Invalid ID or name`, 409);

            const updated = await pool.query(
                `update users set name = $1 where id = $2 returning *`,
                [name, id]
            );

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
                `delete from users where id = $1 returning *`,
                [id]
            );

            if (deleted.rows.length === 0) {
                throw new AppError(`User not found`, 404);
            }

            return successRes(res, {});
        } catch (error) {
            next(error);
        }
    }
}

export default new userController();
