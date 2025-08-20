import { redirect } from "next/navigation"
import clientPromise from "@/lib/mongodb"
export default async function Page({ params }) {

  const shorturl = params.url;
   const  client = await clientPromise;
    const db = client.db("Eatlinks")
     const  collection =  db.collection("url")      
      const doc = await collection .findOne({ shorturl })

     console.log(doc)
      if(doc && doc.url){
          redirect(doc.url)
      }else{    
        redirect(`${process.env.NEXT_PUBLIC_HOST}`)
      }
      
      return null;
}