
import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"


//add video

export const addVideoApi = async(reqBody)=>{
    return await commonApi('POST',`${serverUrl}/video`,reqBody)
}

//api to get video
export const getVideoApi = async()=>{
    return await commonApi('GET',`${serverUrl}/video`)
}

//api to delete a video
export const deleteVideoApi = async(id)=>{
    return await commonApi('DELETE',`${serverUrl}/video/${id}`)
}

//api to add video history
export const addVideoHistoryApi = async(reqBody)=>{
     return await commonApi('POST',`${serverUrl}/history`,reqBody)
}

//api to get all video history
export const getVideoHistoryApi = async()=>{
   return await commonApi('GET',`${serverUrl}/history`)
}

//api to delete a videohistory
export const deleteVideoHistoryApi = async(id)=>{
   return await commonApi('DELETE',`${serverUrl}/history/${id}`)
}

//api to add category
export const addCategoryApi = async(reqBody)=>{
    return await commonApi('POSt',`${serverUrl}/category`,reqBody)
}

//api to get category
export const getCategoryApi = async()=>{
    return await commonApi('GET',`${serverUrl}/category`)
}

//api to delete a category
export const deleteCategoryApi = async(id)=>{
    return await commonApi('DELETE',`${serverUrl}/category/${id}`)
}

//api to add a video to a category
export const addVideoCategoryApi = async(id,reqBody)=>{
    return await commonApi('PUT',`${serverUrl}/category/${id}`,reqBody)
}
