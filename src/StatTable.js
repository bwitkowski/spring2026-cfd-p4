import React, { useEffect, useState } from 'react'

const StatTable = () => {

    const [data, setData] = useState(null);

    useEffect(() => {
        const apiUrl = "https://25v889esnl.execute-api.us-east-2.amazonaws.com/cfd";

        fetch(apiUrl, {
            method: 'GET',
             headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'VOVnySX7S7EyR9kxvVE17rDLoa5fSFw4Oj5bAqva' 
             }
        })
            .then(response => response.json())
            .then(data => {
                console.log('API response:', data);
                //setData(data);
                setData(data); // store api data response in StatTable.data 
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            }); 
        console.log('StatTable mounted');
    }, [])


  return (
    <div>
        <h2>Stat Table</h2>
        {data ? (
            <table>
                <thead>
                    <tr>
                        <th>Team ID</th>
                        <th>SK</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            <td>{item.TeamID}</td>
                            <td>{item.SK}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        ) : (
            <p>Loading...</p>
        )}

    </div>
  )
}

export default StatTable