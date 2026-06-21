import {db,answerCollection} from "../name"
import {databases} from "./config"
import { Permission,Role , IndexType } from "node-appwrite"

export default async function createAnswerCollection(){
    await databases.createCollection(db,answerCollection,answerCollection,[
        Permission.read(Role.any()),
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),   //to make only author can update
        Permission.delete(Role.users())
    ])
    console.log("Answer collection is created")

    //Creating Attributes

    await Promise.all([
            databases.createStringAttribute(db,answerCollection,"content",10000,true),
            databases.createStringAttribute(db,answerCollection,"authorId",50,true),
            databases.createStringAttribute(db,answerCollection,"questionId",50,true),
            
        ])
        console.log("Answer Attributes created")

    await Promise.all([
        databases.createIndex(
            db,
            answerCollection,
            "questionId",
            IndexType.Key,
            ["questionId"],
            ),
            databases.createIndex(
            db,
            answerCollection,
            "content",
            IndexType.Fulltext,
            ["content"],
            ['asc']
            ),
        databases.createIndex(
         db,
            answerCollection,
            "authorId",
            IndexType.Key,
            ["authorId"],
        ),
    ])   
}