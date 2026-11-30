import axios from "axios"
import { useEffect } from 'react'
import { serverUrl } from "../config"
import { useDispatch } from "react-redux"
import { setUserData } from "../redux/userSlice"

const useGetCurrentUser = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/me`, { withCredentials: true })
        const data = result.data
        if (data && typeof data === "object" && !Array.isArray(data) && data._id) {
          dispatch(setUserData(data))
        } else {
          dispatch(setUserData(null))
        }
      } catch (error) {
        console.log(error)
      }
    }
    getCurrentUser()
  }, [dispatch])
}

export default useGetCurrentUser