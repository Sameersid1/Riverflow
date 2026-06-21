import {questionAttachmentBucket} from "../name"
import {storage} from "./config"
import { Permission,Role , IndexType } from "node-appwrite"

export default async function getOrCreateStorage(){
    try {
        await storage.getBucket(questionAttachmentBucket);
        console.log("Storage Connected")
    } catch (error) {
        try {
            await storage.createBucket(
                questionAttachmentBucket,
                questionAttachmentBucket,
                [
                    Permission.create(Role.users()),
                    Permission.read(Role.any()),
                    Permission.read(Role.users()),
                    Permission.update(Role.users()),
                    Permission.delete(Role.users())
                ],
                false,
                undefined,
                undefined,
                ["jpg","png","gif","webp","heic"]
            )
            console.log("Storage created")
            console.log("Storage Connected")
        } catch (error) {
            console.log("Error creating storage: ",error)
        }
    }
}