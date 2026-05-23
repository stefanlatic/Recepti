import React from 'react'
import { useOutletContext } from 'react-router-dom'
import styles from "./HomePage.module.css"
import { Link } from 'react-router-dom';
import { MdAvTimer } from "react-icons/md";

function HomePage() {
 
    const { recepti } = useOutletContext();

    return (
        <div>
            {recepti.map(r => (
                <Link to={`/profile/${r.id}`}>
                    <div key={r.id} className={styles.card}>
                        <h2>{r.title}</h2>
                        <MdAvTimer /> {r.prepTime}
                    </div>
                </Link>
            ))}
        </div>
    )
}

export default HomePage