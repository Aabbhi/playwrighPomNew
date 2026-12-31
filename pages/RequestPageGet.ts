import { APIRequestContext } from "@playwright/test";
import { dataForPost } from "../utils/postData";
import { userPayload } from "../utils/payloadInterfaces";

export class getRequest
{

    request:APIRequestContext;

    constructor(request:any)
    {
        this.request=request;
    }

    async getTheResult(id:number|String):Promise<any>
    {
         
        const result= await this.request.get(`https://reqres.in/api/users/${id}`);
        const bresult=await result.json();
        console.log(bresult);

        return bresult;
    }

    async postData(payload:userPayload):Promise<void>
    {
         
        
        const result= await this.request.post(`https://reqres.in/api/users`,
{
            data:payload
}

        );
        const bresult=await result.json();
        const sta=await result.status();
        console.log(bresult);
    }


}