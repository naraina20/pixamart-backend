import { Module } from "@nestjs/common";
import { MongoDbProvider } from "./mongodb.provider";

@Module({
    imports : [MongoDbProvider],
})
export class DatabaseModule {}