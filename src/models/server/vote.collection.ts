
import {db,voteCollection} from "../name"
import {databases} from "./config"
import { Permission,Role , IndexType } from "node-appwrite"

export default async function createVoteCollection(){
    await databases.createCollection(db,voteCollection,voteCollection,[
        Permission.read(Role.any()),
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),   //to make only author can update
        Permission.delete(Role.users())
    ])
    console.log("Vote collection is created")

    await Promise.all([
            databases.createEnumAttribute(db,voteCollection,"type",["question","answer"],true),
            databases.createStringAttribute(db,voteCollection,"typeId",50,true),
            databases.createEnumAttribute(db,voteCollection,"voteStatus",["upvoted","downvoted"],true),
            databases.createStringAttribute(db,voteCollection,"votedBy",50,true),
        ])
        console.log("Vote Attributes created")
    await Promise.all([
        databases.createIndex(
            db,
            voteCollection,
            "votedBy",
            IndexType.Key,
            ["votedBy"],
            ),
        databases.createIndex(
            db,
            voteCollection,
            "typeId",
            IndexType.Key,
            ["typeId"],
        ),
        databases.createIndex(
         db,
            voteCollection,
            "voteStatus",
            IndexType.Key,
            ["voteStatus"],
        ),
        databases.createIndex(
            db,
            voteCollection,
            "type",
            IndexType.Key,
            ["type"],
         ),
    ])    
}