import { useEffect, useState } from "react";

const BASE_URL = "https://api.aviationstack.com/v1/flights?";
const apiKey = import.meta.env.VITE_MY_API_KEY;

function useFetch() {
  const [data, setData] = useState();
  const [error, setError] = useState();
  const [isLoading, setIsLoading] = useState();

  useEffect(function () {
    async function fetchFlight() {
      try {
        const res = await fetch(`${BASE_URL}api_key=${apiKey}`);

        if (!res.ok) {
          throw new Error("something went wrong");
        }

        const data = await res.json();
        console.log(data);
      } catch (err) {
        console.error(err.message);
      }
    }

    fetchFlight();
  }, []);

  return { data, error, isLoading };
}

export default useFetch;
