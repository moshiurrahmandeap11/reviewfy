import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URI as string);
const db = client.db("reviewfy");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {},
  database: mongodbAdapter(db, {
    client,
  }),
});
