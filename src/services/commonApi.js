import axios from "axios"



export const commonApi = async (httpRequest,url,reqbody)=>{
    const reqconfig = {
        method:httpRequest,
        url,
        data:reqbody
    }

    return await axios(reqconfig).then((res)=>{
        return res
    }).catch((err)=>{
       return err
    })
}