import env from "@/src/app/env";
import {Avatars,Client,Databases,Storage,Users} from "node-appwrite"

let client = new Client();

client
    .setEndpoint(env.appwrite.endpoint) // Your API Endpoint
    .setProject(env.appwrite.projectId) // Your project ID
    .setKey(env.appwrite.apikey) // Your secret API key 
;
//SDK CLASSES
const databases=new Databases(client)
const users=new Users(client)
const avatar=new Avatars(client)
const storage=new Storage(client)

export {client,databases,users,avatar,storage}