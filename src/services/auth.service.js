import bcrypt from "bcryptjs";

import authRepository from "../repositories/auth.repository.js";

import { generateToken } from "../config/jwt.js";

class AuthService {

    async login(email, password) {

        const user = await authRepository.findByEmail(email);

        if (!user)
            throw new Error("Invalid Email or Password");

        if (!user.status)
            throw new Error("Account Disabled");

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch)
            throw new Error("Invalid Email or Password");

        const token = generateToken({
            id: user.id,
            role: user.role,
        });

        return {

            token,

            user: {

                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,

            },

        };

    }

    async me(id) {
        const user = await authRepository.findById(id);
        if (!user) throw new Error("User not found");
        return { id: user.id, name: user.name, email: user.email, role: user.role };
    }

}

export default new AuthService();