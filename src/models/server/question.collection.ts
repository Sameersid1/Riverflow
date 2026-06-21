
import {db,questionCollection} from "../name"
import {databases} from "./config"
import { Permission,Role , IndexType } from "node-appwrite"

export default async function createQuestionCollection(){
    await databases.createCollection(db,questionCollection,questionCollection,[
        Permission.read(Role.any()),
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),   //to make only author can update
        Permission.delete(Role.users())
    ])
    console.log("Question collection is created")

    //Creating Attributes
    await Promise.all([
        databases.createStringAttribute(db,questionCollection,"title",100,true),
        databases.createStringAttribute(db,questionCollection,"content",10000,true),
        databases.createStringAttribute(db,questionCollection,"authorId",50,true),
        databases.createStringAttribute(db,questionCollection,"tags",50,true,undefined,true),
        databases.createStringAttribute(db,questionCollection,"attachmentId",50,false),
    ])
    console.log("Question Attributes created")

 //creating attributes and Indexes

    await Promise.all([
        databases.createIndex(
            db,
            questionCollection,
            "title",
            IndexType.Fulltext,
            ["title"],
            ['asc']
        ),
        databases.createIndex(
            db,
            questionCollection,
            "content",
            IndexType.Fulltext,
            ["content"],
            ['asc']
        ),
        // databases.createIndex(
        //     db,
        //     questionCollection,
        //     "authorId",
        //     IndexType.Fulltext,
        //     ["authorId"],
        //     ['asc']
        // ),
        // databases.createIndex(
        //     db,
        //     questionCollection,
        //     "tags",
        //     IndexType.Fulltext,
        //     ["tags"],
        //     ['asc']
        // ),
        // databases.createIndex(
        //     db,
        //     questionCollection,
        //     "attachmentId",
        //     IndexType.Fulltext,
        //     ["attachmentId"],
        //     ['asc']
        // )
    ])
}