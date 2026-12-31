import axios from "axios"
import React from 'react'
import { useEffect } from 'react'
import { serverUrl } from "../App"
import { useDispatch } from "react-redux"
import { setUserData, setUserLoading } from "../redux/userSlice"
import { clearHeroIdentityCache, saveHeroIdentityCache } from "../utils/heroIdentityCache"

const useGetCurrentUser = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    const getCurrentUser = async () => {
        try {
            const result = await axios.get(`${serverUrl}/api/user/me`, {withCredentials: true})
            dispatch(setUserData(result.data))
            saveHeroIdentityCache(result.data)
        } catch (error) {
            clearHeroIdentityCache()
            console.log(error)
        } finally {
            dispatch(setUserLoading(false))
        }
    }
    getCurrentUser()
  }, [])
}

export default useGetCurrentUser
