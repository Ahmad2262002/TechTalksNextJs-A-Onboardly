import NextAuth from "next-auth";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/proxy";
import GitHub from "next-auth/providers/github";
import Nodemailer from "next-auth/providers/nodemailer";
import { authConfig } from "./auth.config";

import dbConnect from "@/lib/db";
import Company from "@/models/Company";
import User from "@/models/User";

const { callbacks, ...restConfig } = authConfig;

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...restConfig,
    adapter: MongoDBAdapter(clientPromise),
    session: { strategy: "jwt" },
    providers: [
        GitHub({
            clientId: process.env.AUTH_GITHUB_ID,
            clientSecret: process.env.AUTH_GITHUB_SECRET,
            allowDangerousEmailAccountLinking: true,
        }),
        Nodemailer({
            server: process.env.EMAIL_SERVER,
            from: process.env.EMAIL_FROM,
        }),
    ],
    callbacks: {
        ...callbacks,
        async jwt(params) {
            let token = params.token;
            if (callbacks?.jwt) {
                token = await callbacks.jwt(params);
            }

            // Domain matching logic for missing companyId
            if (params.user && params.user.email && !token.companyId) {
                const email = params.user.email;
                const domain = email.split('@')[1]?.toLowerCase();
                const publicDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com'];

                if (domain && !publicDomains.includes(domain)) {
                    await dbConnect();
                    let company = await Company.findOne({ domain });
                    if (!company) {
                        company = await Company.create({ name: domain, domain });
                    }
                    token.companyId = company._id.toString();
                    await User.findOneAndUpdate({ email }, { companyId: company._id });
                }
            }
            return token;
        }
    }
});
