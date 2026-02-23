import { useState } from "react"

export const useGithubProfile = () =>{
    const [userName, setUserName] = useState("");
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchProfile = async() =>{
        if(!userName) return;
        setLoading(true);
        setError(null)
        setProfile({})

        try {
        const response = await fetch(`https://api.github.com/users/${userName}`);
        if(!response.ok){
            setError("user not found");
            setLoading(false);
            return;
        }
        const data = await response.json();
        setProfile(data)
        } catch (error) {
            setError("API call failed");
        }

        setLoading(false)
    }

    const handleKeyDown = (e) =>{
        if(e.key === "Enter") fetchProfile();
    }

    return {
        userName,setUserName,profile,loading,error,fetchProfile,handleKeyDown
    }
}


