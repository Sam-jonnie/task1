import axios from 'axios'
import { useState, useEffect } from "react"

function useApi(url) { 
    const [userData, setUserData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(
        () => {
            const fetchData = async () => { 
                try { 
                    const response = await axios.get(url);
                    setUserData(response.data);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setLoading(false);
                }
            }
            fetchData();
         }, [])
    return { userData, loading, error }
}

export default useApi;