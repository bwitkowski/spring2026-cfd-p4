import React, { useEffect, useState } from 'react';

const apiUrl = 'https://25v889esnl.execute-api.us-east-2.amazonaws.com/cfd';
const apiHeaders = {
    'Content-Type': 'application/json',
    'x-api-key': 'VOVnySX7S7EyR9kxvVE17rDLoa5fSFw4Oj5bAqva'
};

const StatTable = () => {
    const [data, setData] = useState([]);
    const [teamId, setTeamId] = useState('');
    const [sk, setSk] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const fetchStats = async () => {
        setIsLoading(true);
        setErrorMessage('');

        try {
            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: apiHeaders
            });

            if (!response.ok) {
                throw new Error('Unable to load baseball stats.');
            }

            const responseData = await response.json();
            setData(Array.isArray(responseData) ? responseData : []);
        } catch (error) {
            console.error('Error fetching data:', error);
            setErrorMessage('Unable to load baseball stats right now.');
            setData([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const trimmedTeamId = teamId.trim();
        const trimmedSk = sk.trim();

        if (!trimmedTeamId || !trimmedSk) {
            setSuccessMessage('');
            setErrorMessage('TeamID and SK are required.');
            return;
        }

        setIsSubmitting(true);
        setErrorMessage('');
        setSuccessMessage('');

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: apiHeaders,
                body: JSON.stringify({
                    TeamID: trimmedTeamId,
                    SK: trimmedSk
                })
            });

            if (!response.ok) {
                throw new Error('Unable to add baseball stat.');
            }

            setTeamId('');
            setSk('');
            setSuccessMessage('Baseball stat added successfully.');
            await fetchStats();
        } catch (error) {
            console.error('Error posting data:', error);
            setErrorMessage('Unable to add baseball stat right now.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="stat-card">
            <div className="stat-card__header">
                <p className="eyebrow">Baseball Stats API</p>
                <h2>Baseball Stat Manager</h2>
                <p>Add a new BaseballStat with TeamID and SK, then review the current table below.</p>
            </div>

            <form className="stat-form" onSubmit={handleSubmit}>
                <label className="stat-form__field" htmlFor="teamId">
                    <span>TeamID</span>
                    <input
                        id="teamId"
                        name="teamId"
                        type="text"
                        value={teamId}
                        onChange={(event) => setTeamId(event.target.value)}
                        placeholder="Enter TeamID"
                    />
                </label>

                <label className="stat-form__field" htmlFor="sk">
                    <span>SK</span>
                    <input
                        id="sk"
                        name="sk"
                        type="text"
                        value={sk}
                        onChange={(event) => setSk(event.target.value)}
                        placeholder="Enter SK"
                    />
                </label>

                <button className="stat-form__submit" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Adding...' : 'Add BaseballStat'}
                </button>
            </form>

            {errorMessage ? <p className="status-message status-message--error">{errorMessage}</p> : null}
            {successMessage ? <p className="status-message status-message--success">{successMessage}</p> : null}

            {isLoading ? (
                <p className="loading-state">Loading...</p>
            ) : (
                <div className="table-shell">
                    <table>
                        <thead>
                            <tr>
                                <th>Team ID</th>
                                <th>SK</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.length > 0 ? (
                                data.map((item, index) => (
                                    <tr key={`${item.TeamID}-${item.SK}-${index}`}>
                                        <td>{item.TeamID}</td>
                                        <td>{item.SK}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="2">No baseball stats found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
};

export default StatTable;