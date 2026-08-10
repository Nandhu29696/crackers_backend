import db from "../models/index.js";

const { User } = db;

class AuthRepository {
    async findByEmail(email) {
        return await User.findOne({ email }).exec();
    }

    async findById(id) {
        return await User.findById(id).exec();
    }

    async create(userData) {
        return await User.create(userData);
    }

    async update(id, data) {
        return await User.findByIdAndUpdate(id, data, { new: true }).exec();
    }
}

export default new AuthRepository();