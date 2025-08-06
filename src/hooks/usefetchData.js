import axios from "axios";
import { useEffect, useState } from "react";

export const fetchData = (url) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const responce = await axios(url);
        if (responce) {
          setData(responce.data);
        }
        setLoading(false);
        setError(null);
      } catch (error) {
        setError(error.message);
      } finally{
        setLoading(false)
      }
    };

    fetchData();
  }, [url]);
  console.log(data);
  

  return { loading, error, data };
};
