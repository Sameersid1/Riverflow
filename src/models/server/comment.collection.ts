import {db,commentCollection} from "../name"
import {databases} from "./config"
import { Permission,Role , IndexType } from "node-appwrite"

export default async function createCommentCollection(){
    await databases.createCollection(db,commentCollection,commentCollection,[
        Permission.read(Role.any()),
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),   //to make only author can update
        Permission.delete(Role.users())
    ])
    console.log("Answer collection is created")

    await Promise.all([
                databases.createStringAttribute(db,commentCollection,"content",10000,true),
                databases.createStringAttribute(db,commentCollection,"authorId",50,true),
                databases.createEnumAttribute(db,commentCollection,"type",["answer","question"],true),
                databases.createStringAttribute(db,commentCollection,"typeId",50,true),
            ])
            console.log("Comment Attributes created")
    await Promise.all([
            databases.createIndex(
                db,
                commentCollection,
                "type",
                IndexType.Key,
                ["type"],
                ),
            databases.createIndex(
                db,
                commentCollection,
                "typeId",
                IndexType.Key,
                ["typeId"],
                ),
            databases.createIndex(
             db,
                commentCollection,
                "authorId",
                IndexType.Key,
                ["authorId"],
            ),
            databases.createIndex(
                db,
                commentCollection,
                "content",
                IndexType.Fulltext,
                ["content"],
                ['asc']
            ),
        ])        
}